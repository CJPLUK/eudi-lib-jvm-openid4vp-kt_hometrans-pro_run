# Build Fix Report

Build Status: SUCCESS
Build Type: Unsigned HAP — unsigned mode detected: app.signingConfigs is empty.
Signing: not configured; no --signed assertion.
build-profile.json5: untouched; SHA-256 byte-identity verified before and after build.
Iterations: 1
Total Errors Fixed: 0
Summary of Changes: no source files modified, no commit.
Build command: devecocli build from project root, foreground, 300-second bound. Exit 0; BUILD SUCCESSFUL in 177 ms.
Output HAP: products/apitest/build/default/outputs/default/apitest-default-unsigned.hap
Copied HAP: .hometrans/app-migrate/finalize-build/apitest-default-unsigned.hap (existence and size verified).
Original output: build_attempt_1.log (full output retained).
Original warnings: no signingConfigs profile, unsigned HAP; CLI/docs update notices retained without modifying tooling.
Remaining Errors: none in this build.
Scope: native logic.finalize 1b fallback validates the existing clean main tree. Failed business group code was not landed and this build does not prove business migration completeness.
