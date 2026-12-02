[Chinese original](resources.md) · [English document index](../../../../../../DOCUMENTS.en.md)

Use the restored skill /Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC/skills/a2h-resource-convert/SKILL.md in this repository, read it in full, and perform the complete resource conversion. Read the references, steps, gates, failure handling, and recording requirements needed for this stage.

android_project_dir=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04
harmony_project_dir=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04
apk_path=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/build/outputs/apk/debug/vpapp-debug.apk
resource_mapping_path=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/resource_mapping.md
app_module=:vpapp
image_read=true (this round's UI probing is code matched)

You are responsible for this skill's resource artifacts, mappings, and resources.report.md. You are not alone in the codebase; do not revert others' changes. The tools directory and Android source copy are read-only; do not modify them or run init/index/sync on Android. Use only resources from this round's actual APK; do not copy artifacts from other rounds or falsely report gate results. Do not dispatch any sub-agents or use git. Follow the skill's public API call chain, actually run the conversion and resource fidelity checks, and record exit codes; accurately record failures in the report.

Write the report to /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/work/resources.report.md, listing ui_module and app_module, all actual steps and gate results, changed files, and pending items. On completion, reply DONE resources.
