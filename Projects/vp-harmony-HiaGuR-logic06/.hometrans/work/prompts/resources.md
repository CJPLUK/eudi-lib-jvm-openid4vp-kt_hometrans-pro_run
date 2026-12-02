使用本仓恢复版 skill /Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC/skills/a2h-resource-convert/SKILL.md，完整读取并执行全量资源转换，读取该阶段需要的 references、步骤、门禁、失败处理和记录要求。

android_project_dir=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04
harmony_project_dir=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04
apk_path=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/build/outputs/apk/debug/vpapp-debug.apk
resource_mapping_path=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/resource_mapping.md
app_module=:vpapp
image_read=true（本轮 UI 探测 code matched）

你负责该 skill 的资源产物与映射及 resources.report.md。你不是独自在代码库，不能撤销其他人的改动。工具目录和 Android 源码副本只读，不修改它们，不 init/index/sync Android。只使用本轮真实 APK 的资源，不复制其他轮次产物，不虚报门禁。禁止派发任何子代理，禁止 git。遵循 skill 的公开调用链，真实运行转换、资源 fidelity 检查并记录退出码；失败如实写入报告。

报告写到 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/work/resources.report.md，列出 ui_module 与 app_module、全部真实步骤和门禁结果、变更文件、待处理项。完成回复 DONE resources。
