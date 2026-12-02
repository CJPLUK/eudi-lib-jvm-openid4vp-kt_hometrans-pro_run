# B3 构建检查

- Build Status: SUCCESS
- Build Type: Unsigned HAP（实际文件名 apitest-default-unsigned.hap）。检测模式 unsigned：app.signingConfigs 为空；未传 --signed。
- build-profile.json5: untouched；前后 SHA-256 均为 f28980bb819f8ae9864962051ac9df56dee160a289d5ee19087881d738319403。
- Iterations: 1
- Total Errors Fixed: 0
- Summary of Changes: 无源码、资源、依赖或配置修改；无修复提交。
- Output HAP Path: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/products/apitest/build/default/outputs/default/apitest-default-unsigned.hap
- 已按工具要求复制并核验到：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/build/apitest-default-unsigned.hap
- 本次真实构建日志：build_attempt_1.log；原始退出码：build_attempt_1.exit.json。

当前项目由 build-profile.json5 实际注册 products/apitest（module.type 为 entry），未创建 entry 替代目录。使用已存在且正确的 local.properties，执行主工程 devecocli build，实际 exit 0；CLI 原生增量编译/打包显示 UP-TO-DATE，BUILD SUCCESSFUL in 149 ms。警告为没有 signingConfigs，保留在原始日志。

G1 内容失败且未合并，本结果只证明实际主工程当前编译成功；不证明失败工作树的局部实现可编译，也不证明公开API/协议、取消、JOSE或设备交互验收通过。未安装、运行或测试设备。
