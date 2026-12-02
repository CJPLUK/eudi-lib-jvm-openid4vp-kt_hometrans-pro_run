# Android to HarmonyOS Resource Conversion Report

## Resource Source
- APK: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- Decode result: Success
- Resource source: decoded APK (complete merged resource set)
- Resource source path: /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded/res
- Application module: vpapp
- Android final commit: de53cf7ea3c9333acf7da09b2c9c51472b7b3fbe
- Converter: scripts/a2h_resource_convert.ts (canonical implementation)

## Summary
- Values entries converted: 2
- Media files copied: 0 (nine-patch renamed: 0)
- XML drawables converted to SVG: 1
- Adaptive icons converted to layered-image JSON: 1
- Adaptive-icon layer SVGs (safe-zone crop / size match): 1; solid-color layers generated: 1
- Raw / font / profile files: 0 / 0 / 0
- Unmappable (no HarmonyOS equivalent): 0
- Directories skipped (unsupported qualifier): 0
- References resolved: 0 (system resources: 0)
- Fallback values applied: 0
- SVG paint colors that could not be resolved: 0
- HarmonyOS target collisions resolved: 0
- Failed: 0
- Code-defined icon references found (dex): 0
- Code-defined icons resolved / unresolved: 0 / 0
- Code-defined icon media files written: 0
- Code-defined icons screen-attributed / Unknown: 0 / 0
- Material Icons snapshot ref: 50f0603134ce7b70b2d71b686cc13e8b57ccb74c
- App icon: @drawable/ic_bench_launcher → $media:ic_bench_launcher_layered_image
- App name: @string/app_name → $string:app_name = "EUDI openid4vp Bench"
- App name locales written to AppScope: base
- App identity gate: PASS

## Conversion Details

### Converted Resources by Type
| Android Type | Mapping Kind | Count |
|---|---|---|
| values | merged into json | 2 |
| drawable | svg conversion | 1 |
| mipmap | layered-image conversion | 1 |
| mipmap | generated media | 1 |
| mipmap | svg conversion | 1 |

### Qualifier Mappings Applied
| Android Qualifier Dir | HarmonyOS Target Dir | Files |
|---|---|---|
| values | base/element | 2 |
| drawable | base/media | 2 |

### Resource Reference Resolution
References resolved to concrete values. HarmonyOS has no Android system resources, so `@android:` references must never survive into the output.

| Resource File | Name | Reference | Resolved Value | Chain | Kind |
|---|---|---|---|---|---|

### Unmappable Resources (by reason)
| Reason | Count |
|---|---|

### Vector Fidelity Issues
`scripts/svg_fidelity_check.ts` reported no findings.

### Code-Defined Vector Icons
Artwork source: `50f0603134ce7b70b2d71b686cc13e8b57ccb74c`

| Compose Reference | Material Name | Style | HarmonyOS Target | Host Screen(s) | Notes |
|---|---|---|---|---|---|

### Warnings
None.

### Verification Results
- All resources accounted for: Yes (4 inventory rows)
- Unresolved references remaining in output: 0 (fallbacks applied: 0, all recorded above)
- Name conflicts (last definition wins): 0
- Vector fidelity errors: 0 (warnings: 0)

