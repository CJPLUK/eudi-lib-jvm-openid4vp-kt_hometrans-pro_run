# Final build fallback report

- Build Status: SUCCESS
- Command: `devecocli build` (project root)
- Process exit code: 0
- Build result: `BUILD SUCCESSFUL in 154 ms`; incremental/up-to-date compilation.
- Build Type: Unsigned HAP (`bench-default-unsigned.hap`).
- Mode detected: unsigned — `app.signingConfigs` is empty; product `default` has an unmatched `signingConfig: default` reference. No signed assertion was passed.
- `build-profile.json5`: untouched.
- Iterations: 1.
- Total Errors Fixed: 0.
- Source changes: none; no commit required.
- Remaining compilation errors: none observed.
- Signing warning: CLI skipped signing because no signingConfigs profile is configured.
- Module: `bench`, actual entry source directory `products/bench/src` registered in root build profile.
- DevEco home: `/Applications/DevEco-Studio.app/Contents`; existing `local.properties` already points to its SDK.
- Full build log: `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate/final-build/build_attempt_1.log`.
- Actual output HAP: `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/products/bench/build/default/outputs/default/bench-default-unsigned.hap`.
- Copied output HAP: `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate/final-build/bench-default-unsigned.hap` (122024 bytes).
- Copied HAP SHA256: `b3597851d129cf7b1b9021ed729175f6daae2bd1e975fb4c8a68d22a4ca6e8a0`.

This result establishes compilation of the current scaffold only. It does not establish migrated feature completeness or business acceptance; upstream migration failures remain the caller's responsibility to report.
