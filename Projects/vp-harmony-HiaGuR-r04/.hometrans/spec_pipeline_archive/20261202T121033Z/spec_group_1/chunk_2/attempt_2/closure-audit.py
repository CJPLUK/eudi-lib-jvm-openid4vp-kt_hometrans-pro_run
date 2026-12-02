from pathlib import Path
import json,re,sys
w=Path('/Volumes/AndroidDev/Projects/wt/vp-harmony-HiaGuR-r04/g1r0');a=Path('/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/src/main/kotlin');allids=[]
for p in a.glob('BenchBindings*.kt'):allids += [int(x) for x in re.findall(r'^ApiCall\("openid4vp_(\d+)"',p.read_text(),re.M)]
implemented=set()
for p in (w/'features/apiconsole/src/main/ets/invocation').glob('*Bindings.ets'):implemented.update(map(int,re.findall(r'case (\d+):',p.read_text())))
missing=sorted(set(allids)-implemented)
route=(w/'products/apitest/src/main/ets/pages/ApiPage.ets').read_text();call=(w/'features/apiconsole/src/main/ets/model/ApiCall.ets').read_text();
result={'check':'full spec chain closure, supplementary semantic self-check','source_public_calls':len(allids),'static_binding_cases_present':len(implemented),'binding_cases_unimplemented':len(missing),'missing_ids':missing,'product_still_injects_deferred_executor':'new DeferredApiExecutor()' in route,'deferred_executor_still_rejects':'deferred:logic' in call,'real_jwe_pipeline_present':bool(list((w/'common/platform/src/main/ets/security').glob('*Jwe*.ets'))),'real_request_resolver_present':bool(list((w/'features/presentation/src/main/ets/request').glob('*.ets'))),'real_response_dispatcher_present':bool(list((w/'features/presentation/src/main/ets/response').glob('*.ets'))),'scope':'Presence is only a necessary condition; no build or application/runtime acceptance follows from this check.'}
print(json.dumps(result,ensure_ascii=False,indent=2));sys.exit(1 if missing or result['product_still_injects_deferred_executor'] or not result['real_jwe_pipeline_present'] or not result['real_request_resolver_present'] or not result['real_response_dispatcher_present'] else 0)
