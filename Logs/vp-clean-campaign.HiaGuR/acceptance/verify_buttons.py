#!/usr/bin/env python3
"""Replay the Android button contracts on the currently foreground HarmonyOS VP app."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time

from workflow_boundary import permit

ROOT = Path(__file__).resolve().parent
V = json.loads((ROOT / "vectors.json").read_text())
HISTORY = Path("/Volumes/AndroidDev/Logs/vp26-verification-20261126/evidence")
CLI = shutil.which("devecocli") or "/Volumes/AndroidDev/Tooling/global/bin/devecocli"
HDC = os.environ.get("HDC_PATH", "/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc")
CASES = ("dcql-valid", "dcql-reference", "dcql-syntax", "registered-client", "client-prefix", "wallet-config", "wallet", "signed-valid", "signed-invalid")

def need(value, message):
    if not value:
        raise ValueError(message)
    return value

def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n")

def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

def decoded(text):
    # devecocli may add an update advertisement after the JSON.
    return json.JSONDecoder().raw_decode(text.lstrip())[0]

def nodes(layout):
    for n in (layout if isinstance(layout, list) else [layout]):
        yield n
        yield from nodes(n.get("children", []))

def one(values, label):
    found = list(values)
    need(len(found) == 1, f"expected one {label}, found {len(found)}")
    return found[0]

def input_field(layout, api):
    candidates = [n for n in nodes(layout) if n.get("type") in ("TextArea", "TextInput", "SearchField", "Search")]
    for t in (("TextArea", "TextInput") if api else ("TextInput", "SearchField", "Search")):
        fields = [n for n in candidates if n["type"] == t]
        if fields:
            return one(fields, t)
    raise ValueError("editable field absent")

def ntext(n):
    return str(n.get("text") or "")

def button(layout, label, detail):
    def matches(n):
        t = ntext(n).strip()
        return t.startswith("运行") and label in t if detail else label in t.splitlines() or t == label
    actual = [n for n in nodes(layout) if n.get("type") == "Button" and any(matches(d) for d in nodes(n))]
    if actual:
        return one(actual, "button")
    # Some ArkUI wrappers expose the clickable row as Text.
    return one((n for n in nodes(layout) if n.get("clickable") and matches(n)), "accessible action")

def result_text(layout):
    values = [ntext(n) for n in nodes(layout) if n.get("type") in ("Text", "Span")
              and ntext(n).startswith(("调用完成", "调用失败"))]
    return one(values, "result") if values else ""

def object_ref(actual):
    m = re.match(r"^调用完成\s*\n(@\d+)\s*[:：]", actual)
    need(m, "a completed result with the displayed object reference was required")
    return {"$ref": m.group(1)}

def field(out, name, value):
    # Both JVM data-class output (key=value) and JSON object output are visible device values.
    pattern = r'(?<![\w])"?' + re.escape(name) + r'"?\s*[=:：]\s*"?' + re.escape(value) + r'(?=["\s,)\]}]|$)'
    return re.search(pattern, out) is not None

def visible_jwks(out, expected):
    start = re.search(r'(?<!\w)"?jarConfig"?\s*[=:：]', out)
    need(start, "jarConfig absent from result")
    jar = out[start.end():].lstrip()
    need(re.match(r'[\[(]\s*"?ES256"?\s*[,，]', jar), "jarConfig algorithm is not ES256")
    second = re.split(r'[,，]', jar, maxsplit=1)[1].lstrip()
    if second.startswith("{"):
        keys = decoded(second).get("keys")
        need(isinstance(keys, list) and len(keys) == 1, "a single public key must survive")
        for k, value in expected.items():
            need(keys[0].get(k) == value, "registered public key differs: " + k)
        need("d" not in keys[0], "output included a private key")
        return
    nested = re.match(r'JWKSet\(\s*keys\s*=\s*\[\s*ECKey\(([^()]*)\)\s*\]\s*\)', second)
    need(nested, "expected the public key under jarConfig's JWKSet")
    for k, value in expected.items():
        need(field(nested.group(1), k, value), "registered public key differs: " + k)
    need(not re.search(r'(?<!\w)d\s*=',nested.group(1)), "output included a private key")

def check_registered(out, client, legal, key):
    need(re.search(r'(?<!\w)PreregisteredClient(?!\w)',out), "wrong registered client type")
    need(field(out,"clientId",client) and field(out,"legalName",legal), "client identity differs")
    visible_jwks(out, key)

def assert_result(name, out):
    if name == "dcql-valid":
        prefix, sep, body = out.partition("\n")
        need(prefix == "调用完成" and sep, "DCQL run did not complete")
        output = json.loads(body)
        need(isinstance(output, dict) and set(output) == {"encoded", "roundTrip"}, "missing/extra output fields")
        # Strict JSON equality: Python considers True == 1, while the Android JsonElement oracle does not.
        for k in ("encoded", "roundTrip"):
            equal = lambda v: json.dumps(v, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
            need(equal(output[k]) == equal(V["dcql"]), k + " differs from original JSON")
    elif name in ("dcql-reference", "dcql-syntax"):
        reason = {"dcql-reference":"Unknown credential query ids: [unknown-document]", "dcql-syntax":"Unexpected JSON token"}[name]
        need(out.startswith("调用失败：") and reason in out.partition("\n")[2], "missing expected error: " + reason)
    else:
        ref = object_ref(out)
        typed = out.split("\n")[1]
        if name == "registered-client":
            check_registered(out, V["client"], "Button verifier", V["jwks"]["keys"][0])
        elif name == "client-prefix":
            need(re.search(r'SupportedClientIdPrefix[.$]Preregistered\b',typed), "not a preregistered client prefix")
            need("clients" in out and field(out,"clientId",V["client"]), "registered client missing from prefix")
        elif name == "wallet-config":
            need(re.search(r'\bOpenId4VPConfig\b',typed), "not a VP configuration")
            need(field(out,"clientId",V["client"]) and V["clock"] in out, "wallet configuration lost client or fixed clock")
            need(re.search(r'"?supportedAlgorithms"?\s*[=:：]\s*\[\s*"?ES256"?\s*\]',out), "configured ES256-only policy is absent")
        elif name == "wallet":
            # Android returns an anonymous OverDcAPI implementation with an opaque toString().
            need(re.search(r'(?:OpenId4Vp[.$][^\s:]*(?:[.$])?overDcApi(?:[.$]\d+)?|OpenId4Vp[.$]OverDcAPI)\b',typed,re.I), "not an OverDcAPI factory result")
        markers = {
            "signed-valid": [r"Resolution$Success", "clientId="+V["client"], "nonce=button-nonce-617",
                             "responseMode=DCApi", "urn:example:identity"],
            "signed-invalid": [r"Resolution$Invalid", "Invalid signature Signed JWT rejected: Invalid signature"],
        }.get(name, [])
        for marker in markers:
            need(marker in out, "absent output value: " + marker)
        return ref

def case_input(name, refs):
    if name == "dcql-valid":
        return 947, {"json": V["dcql"]}
    if name == "dcql-reference":
        return 947, {"json": {**V["dcql"], "credential_sets": [{"options":[["unknown-document"]]}]}}
    if name == "dcql-syntax":
        return 947, '{"json":}'
    if name == "registered-client":
        return 246, {"clientId":V["client"], "legalName":"Button verifier", "jarConfig":["ES256", V["jwks"]]}
    if name == "client-prefix":
        return 256, {"clients":{V["client"]:refs["registered-client"]}}
    if name == "wallet-config":
        return 383, {"vpFormatsSupported":{"sdJwtVc":{}}, "supportedClientIdPrefixes":[refs["client-prefix"]],
                     "signedRequestConfiguration":{"supportedAlgorithms":["ES256"],"clockSkew":"PT0S"},
                     "responseEncryptionConfiguration":{"$type":"eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported"},
                     "clock":V["clock"], "errorDispatchPolicy":"OnlyAuthenticatedClients"}
    if name == "wallet":
        return 421, {"openId4VPConfig":refs["wallet-config"]}
    jwt = V["signed_current"] if name == "signed-valid" else V["signed_wrong_key"]
    return 245, {"_receiver":refs["wallet"],"origin":V["origin"],"protocol":"openid4vp-v1-signed","requestData":{"request":jwt}}

class Surface:
    def __init__(self, options):
        self.device = options.device
        self.bundle = options.bundle
        self.logdir = options.output.resolve()
        self.logdir.mkdir(exist_ok=False, parents=True)
        self.folder = self.logdir
        self.counter = 0
        self.window = None

    def command(self, argv):
        self.counter += 1
        with (self.logdir / "commands.jsonl").open("a") as log:
            try:
                proc = subprocess.run(argv, text=True, capture_output=True, timeout=65)
            except (OSError, subprocess.TimeoutExpired) as exc:
                log.write(compact({"step":self.counter,"argv":argv,"error":str(exc)})+"\n")
                raise
            filename = self.folder / f"{self.counter:05d}-stdout.txt"
            filename.write_text(proc.stdout)
            stderr = self.folder / f"{self.counter:05d}-stderr.txt"
            if proc.stderr:
                stderr.write_text(proc.stderr)
            log.write(compact({"step":self.counter,"epoch":time.time(),"argv":argv,"exit":proc.returncode,
                               "output":str(filename.relative_to(self.logdir)),"stderr":proc.stderr})+"\n")
        need(proc.returncode == 0, f"command failed: {argv[:3]}: {proc.stderr[-500:]}")
        return proc.stdout

    def ui(self, cmd, *args):
        return self.command([CLI, "ui", *cmd.split(), "--device", self.device, *map(str, args)])

    def windows(self):
        return decoded(self.ui("window list", "--all", "--format", "json"))

    def check_app(self):
        pids = set(self.command([HDC, "-t", self.device, "shell", "pidof", self.bundle]).strip().split())
        need(pids, f"{self.bundle} is not running on {self.device}")
        wins = self.windows()
        win = one((w for w in wins if str(w.get("pid")) in pids and w.get("focused") is True),
                  "focused window belonging to " + self.bundle)
        self.window = str(win["id"])

    def layout(self):
        return decoded(self.ui("layout", "--window", self.window, "--format", "json"))

    def hide_keyboard(self):
        # Do not issue Back unless the OS actually lists an input-method window.
        if any(re.search(r"(?:inputmethod|input_method|softkeyboard|imewindow|inputmethodwindow)",
                         str(w.get("name","")), re.I) for w in self.windows()):
            self.ui("press_key", "Back")
            time.sleep(.3)

    def tap(self, n):
        x1,y1,x2,y2 = n["bounds"]
        need(x2 > x1 and y2 > y1, "node has no tappable bounds")
        self.ui("click", (x1+x2)//2, (y1+y2)//2)

    def move(self, direction):
        layout = self.layout()
        root = next(nodes(layout))
        x1,y1,x2,y2 = root["bounds"]
        # Swipe along the side margin, outside the multiline text editor.
        x = x1 + max(2, int(.025*(x2-x1)))
        hi = y1 + int(.28*(y2-y1))
        lo = y1 + int(.75*(y2-y1))
        self.ui("swipe", x, lo if direction == "down" else hi, x, hi if direction == "down" else lo)
        time.sleep(.25)

    def locate(self, getter, scroll=None):
        last = ""
        for attempt in range(7):
            try:
                return getter(self.layout())
            except ValueError as exc:
                last = str(exc)
                if scroll and attempt >= 1:
                    self.move(scroll)
                else:
                    time.sleep(.4)
        raise ValueError(last)

    def edit(self, value, detail):
        get_input = lambda layout: input_field(layout, detail)
        field = self.locate(get_input, "up" if detail else None)
        self.tap(field)
        self.ui("cleartext")
        self.ui("text", value)
        # Read back the entire actual value before triggering the action.
        field = self.locate(lambda tree: need(ntext(get_input(tree)) == value,"input round-trip differs") and get_input(tree))
        (self.folder / ("arguments-readback.txt" if detail else "search-readback.txt")).write_text(ntext(field))
        self.hide_keyboard()

    def catalog(self):
        def is_catalog(layout):
            return any(re.fullmatch(r"公开可调用项[：:]\s*1210\s*[;；]\s*当前显示[：:]\s*\d+", ntext(n)) for n in nodes(layout))
        for _ in range(3):
            if is_catalog(self.layout()):
                return
            self.hide_keyboard()
            if is_catalog(self.layout()):
                return
            detail = self.layout()
            known_detail = any(n.get("type") == "TextArea" or ntext(n).startswith(("参数与类型","源码：","运行 ","调用完成","调用失败")) for n in nodes(detail))
            need(known_detail, "expected VP detail before navigating Back")
            self.ui("press_key", "Back")
            time.sleep(.5)
            self.check_app()
        raise ValueError("VP catalog count 1210 not visible")

    def execute(self, api, raw, name):
        self.check_app()
        self.catalog()
        ident = "openid4vp_" + str(api)
        self.edit(ident, False)
        def filtered(layout):
            counts = [ntext(n) for n in nodes(layout) if ntext(n).startswith("公开可调用项")]
            need(any(re.fullmatch(r"公开可调用项[：:]\s*1210\s*[;；]\s*当前显示[：:]\s*1", text) for text in counts),
                 "catalog did not report exactly one match")
            return button(layout, ident, False)
        target = self.locate(filtered)
        write_json(self.folder / "filtered-layout.json", self.layout())
        self.tap(target)
        self.locate(lambda layout: input_field(layout, True), "down")
        self.edit(raw, True)
        run = self.locate(lambda layout: button(layout, "", True), "down")
        original = result_text(self.layout())
        self.tap(run)
        deadline = time.monotonic() + 38
        scrolled = 0
        while time.monotonic() < deadline:
            layout = self.layout()
            out = result_text(layout)
            if out and out != original:
                write_json(self.folder / "result-layout.json", layout)
                (self.folder / "result.txt").write_text(out)
                return assert_result(name, out)
            if scrolled < 4:
                self.move("down")
                scrolled += 1
            time.sleep(.35)
        raise ValueError("no fresh terminal result visible after Run")

    def screenshot(self):
        filename = self.folder / "observed.png"
        self.ui("screenshot","--path",filename)
        need(filename.read_bytes().startswith(b"\x89PNG\r\n\x1a\n"), "screenshot missing or unreadable")

def run(options):
    surface = Surface(options)
    verdicts, refs = {}, {}
    write_json(surface.logdir / "scope.json", {"kind":"HarmonyOS foreground application UI evidence",
               "bundle":options.bundle,"device":options.device,"vectors_sha256":hashlib.sha256((ROOT/"vectors.json").read_bytes()).hexdigest(),
               "android_test":V["android_source"],"android_test_sha256":V["source_sha256"]})
    for name in CASES:
        permit(options.dag_state, options.closed_host, options.device)
        try:
            api, value = case_input(name, refs)
        except KeyError as exc:
            verdicts[name] = {"status":"BLOCKED","missing_predecessor":exc.args[0]}
            continue
        surface.folder = surface.logdir / name
        surface.folder.mkdir()
        raw = value if isinstance(value,str) else compact(value)
        (surface.folder/"input.txt").write_text(raw)
        try:
            ref = surface.execute(api, raw, name)
            surface.screenshot()
            if ref:
                refs[name] = ref
            role = "signed DC API construction step" if name in ("client-prefix","wallet-config","wallet") else "button behavior"
            verdicts[name] = {"status":"PASS","api":api,"role":role}
        except Exception as exc:
            verdicts[name] = {"status":"FAIL","api":api,"reason":str(exc)}
            try:
                surface.check_app()
                write_json(surface.folder/"failure-layout.json",surface.layout())
                surface.screenshot()
            except Exception as evidence:
                verdicts[name]["evidence_error"] = str(evidence)
        print(name, verdicts[name], flush=True)
        write_json(surface.logdir/"results.json",verdicts)
    write_json(surface.logdir/"results.json",verdicts)
    return int(any(r["status"] != "PASS" for r in verdicts.values()))

def offline():
    from cryptography.exceptions import InvalidSignature
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import ec, utils
    def b64(x):
        return base64.urlsafe_b64decode(x + "=" * (-len(x) % 4))
    def historical(name):
        return decoded((HISTORY/(name+".json")).read_text())
    cat = historical("search4-before")
    detail = historical("detail4")
    need(ntext(input_field(cat, False)) == "Client.Preregistered.legalName", "history search")
    need(button(cat, "openid4vp_3", False)["type"] == "Button", "history API button")
    need(input_field(detail, True)["id"] == "api-arguments", "history arguments")
    need(button(detail, "Client.Preregistered.legalName", True)["type"] == "Button", "history Run")
    need(object_ref(result_text(historical("uri-invalid-output"))) == {"$ref":"@2"}, "history result")
    android = Path(V["android_source"])
    need(hashlib.sha256(android.read_bytes()).hexdigest() == V["source_sha256"], "source changed since fixtures frozen")
    original = re.search(r'private val dcql\s*=\s*Json.parseToJsonElement\(\s*"""(.*?)"""',android.read_text(),re.S)
    need(original and json.loads(original.group(1)) == V["dcql"], "fixture differs from Android DCQL test")
    jwk = V["jwks"]["keys"][0]
    pk = ec.EllipticCurvePublicNumbers(int.from_bytes(b64(jwk["x"]), "big"),int.from_bytes(b64(jwk["y"]), "big"),ec.SECP256R1()).public_key()
    good = V["signed_current"].split(".")
    bad = V["signed_wrong_key"].split(".")
    need(good[:2] == bad[:2] and good[-1] != bad[-1], "signed vectors must share all claims and headers")
    head, claims = map(lambda x: json.loads(b64(x)), good[:2])
    need(head == {"alg":"ES256","kid":jwk["kid"],"typ":"oauth-authz-req+jwt"}, "unexpected protected header")
    need(claims["nonce"] == "button-nonce-617" and claims["client_id"] == V["client"]
         and claims["expected_origins"] == [V["origin"]], "unexpected claims")
    for accepted, fields in ((True,good),(False,bad)):
        signature = b64(fields[2])
        need(len(signature) == 64,"unexpected ES256 signature width")
        der = utils.encode_dss_signature(int.from_bytes(signature[:32],"big"),int.from_bytes(signature[32:],"big"))
        try:
            pk.verify(der,".".join(fields[:2]).encode(),ec.ECDSA(hashes.SHA256()))
            valid = True
        except InvalidSignature:
            valid = False
        need(valid == accepted, "incorrect signature fixture")
    assert_result("dcql-valid","调用完成\n"+compact({"encoded":V["dcql"],"roundTrip":V["dcql"]}))
    wrong = json.loads(compact(V["dcql"]))
    wrong["credentials"][0]["claims"][0]["values"][1] = 1
    rejected = 0
    for name, out in (("dcql-valid","调用完成\n"+compact({"encoded":wrong,"roundTrip":wrong})),
                      ("dcql-reference","调用完成\n{}"), ("dcql-syntax","调用失败：Parse\nwrong reason"),
                      ("signed-valid","调用完成\n@1 : Resolution$Success"), ("signed-invalid","调用完成\n@1 : Resolution$Success")):
        try: assert_result(name,out)
        except (ValueError,TypeError): rejected += 1
    need(rejected == 5, "expected five negative oracle controls")
    # Positive oracles use the real corrected Android button output plus its submitted input.
    diag = ROOT.parent / "source-diagnosis" / "after"
    real_args = json.loads((diag / "input.json").read_text())
    real_out = (diag / "result.txt").read_text()
    real_key = real_args["jarConfig"][1]["keys"][0]
    check_registered(real_out, real_args["clientId"], real_args["legalName"], real_key)
    old_ark = result_text(historical("reused-vectors/signing-text-output"))
    old_args = historical("reused-vectors/signing-input-text")
    old_key = json.loads(old_args["jarConfig"][1])["keys"][0]
    check_registered(old_ark,old_args["clientId"],old_args["legalName"],{k:str(v) for k,v in old_key.items()})
    assert_result("wallet","调用完成\n@23 ： eu.europa.ec.eudi.openid4vp.OpenId4Vp$Companion$overDcApi$1\nopaque")
    assert_result("wallet",result_text(historical("reused-vectors/dc-factory-output")))
    assert_result("client-prefix","调用完成\n@1 : SupportedClientIdPrefix$Preregistered\nPreregistered(clients={button-verifier=PreregisteredClient(clientId=button-verifier)})")
    assert_result("wallet-config","调用完成\n@2 : OpenId4VPConfig\nOpenId4VPConfig(supportedAlgorithms=[ES256],clock=FixedClock[2026-11-26T15:00:00Z,Z],clientId=button-verifier)")
    wrong_expected = {**real_key, "x":"different-coordinate"}
    controls = [
        lambda: check_registered(real_out, real_args["clientId"], real_args["legalName"], wrong_expected),
        lambda: check_registered(real_out.replace('"keys":[{','"other":[{'), real_args["clientId"], real_args["legalName"], real_key),
        lambda: check_registered(real_out.replace('jarConfig=(ES256','jarConfig=(RS256'), real_args["clientId"], real_args["legalName"], real_key),
        lambda: check_registered(old_ark.replace("ECKey(", "PrivateKey("),old_args["clientId"],old_args["legalName"],old_key),
    ] + [lambda n=n: assert_result(n,"调用完成\n@1 : java.lang.Object\ndemo") for n in ("client-prefix","wallet-config","wallet")]
    for control in controls:
        try: control()
        except ValueError: rejected += 1
    need(rejected == 5 + len(controls),"negative public key/chain controls were accepted")
    from workflow_boundary import closed_record, quiet
    parent = ROOT.parent / "attempt-02"
    dpath, cpath = parent / "vp-dag/dag-run-state.json", parent / "host-close.json"
    evidence = closed_record(dpath,cpath)
    state = json.loads(dpath.read_text())
    negative = [
        lambda: closed_record(dpath, ROOT.parent/"attempt-03"/"host-close.json"),
        lambda: quiet({evidence["host_pid"]:(1,"python","resident.py")}, evidence, parent, state,"serial-1"),
        lambda: quiet({40000001:(1,"node","devecocli ui click --device serial-1")}, evidence, parent, state,"serial-1"),
        lambda: quiet({40000002:(1,"node",f"node {state['vars']['HMOS']}/worker.js")}, evidence, parent, state,"serial-1"),
    ]
    for control in negative:
        try: control()
        except ValueError: rejected += 1
    need(rejected == 5 + len(controls) + len(negative), "unsound closed-host boundary accepted")
    print(f"OFFLINE PASS: source DCQL, real Android and recorded ArkUI public-key results, typed signed-chain references, ES256 vectors, historical closure, {rejected} negative controls. Device cases executed: 0.")

def main():
    p = argparse.ArgumentParser(description=__doc__)
    mode = p.add_mutually_exclusive_group(required=True)
    mode.add_argument("--self-test",action="store_true",help="offline only; zero device interactions")
    mode.add_argument("--run",action="store_true",help="run on the already-foreground VP app after the named workflow terminates")
    p.add_argument("--device")
    p.add_argument("--bundle")
    p.add_argument("--output",type=Path)
    p.add_argument("--dag-state",type=Path)
    p.add_argument("--hap",type=Path)
    p.add_argument("--closed-host", type=Path, help="matching verified host-close.json for a stranded waiting_external run; postmortem evidence only")
    options = p.parse_args()
    if options.self_test:
        offline()
        return 0
    if not all((options.device, options.bundle, options.output, options.dag_state, options.hap)):
        p.error("--run requires --device --bundle --output (new directory), --dag-state and --hap")
    if not re.fullmatch(r"[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+",options.bundle):
        p.error("invalid HarmonyOS bundle")
    state=json.loads(options.dag_state.read_text())
    boundary = permit(options.dag_state, options.closed_host, options.device)
    target=Path(state["vars"]["HMOS"]).resolve()
    need(target in options.hap.resolve().parents, "HAP outside this run's HarmonyOS output")
    import zipfile
    with zipfile.ZipFile(options.hap) as hap:
        manifest=json.loads(hap.read("module.json"))
        need(manifest["app"]["bundleName"] == options.bundle, "HAP bundle mismatch")
    outcome = run(options)
    proof = {"workflow_boundary":boundary,"workflow_run_id":state.get("run_id"),"status":state.get("status"),"dag":str(options.dag_state.resolve()),
             "hap":str(options.hap.resolve()),"sha256":hashlib.sha256(options.hap.read_bytes()).hexdigest(),
             "bundle":options.bundle,"note":"Foreground process matched by device PID and focused window. HAP path, manifest and hash are host-side provenance."}
    write_json(options.output/"provenance.json",proof)
    return outcome

if __name__ == "__main__":
    sys.exit(main())
