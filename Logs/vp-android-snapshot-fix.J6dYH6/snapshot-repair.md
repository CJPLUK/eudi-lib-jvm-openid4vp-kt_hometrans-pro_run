# VP 首次启动快照核验

2026-11-30 在隔离的 Android API 35 模拟器上执行了 VP 应用回归和快照单项验证。未启动迁移工作流。

## 原因与应用改动

两轮失败运行使用相同 APK，SHA-256 为 `776f06dea46e5cac47b886cb6f7a64f3fb1d578dd5eb3f62a8857f41841f5dfe`。两轮采集均已确认 2 个页面和 1 条跳转。生成 fresh 快照时，工具重新执行清除数据、启动首页、等待、强制停止，然后过滤缓存等目录并检查归档内容。原应用从内存生成目录，首次启动后没有可归档条目，触发 `has no app data`。

修复落在原工程 `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench`。首页用 Android 私有 SharedPreferences 保存并读取目录搜索词。首次运行同步保存默认空串，输入后保留实际搜索词，下次启动应用时用它筛选相同目录。API 参数、返回值和协议对象不写入这项偏好。新 APK 和测试 APK 的 SHA-256 见 [apk.sha256](apk.sha256)。

## 独立验证

| 检查 | 实际结果 |
|---|---|
| 全量 VP 公开 API | 1,210/1,210 通过，未测试项 0。[构建与测试日志](gradle-regression.log) |
| Android 设备测试 | 5/5 通过，含目录按钮、实际调用、复杂 JSON、错误提示及搜索持久化。[设备测试日志](campaign/instrumentation.log) |
| 两轮出错版本的原生 fresh 快照 | 新建 2,560 字节 tar，包含应用实际读取的 shared_prefs/catalog.xml。空串和已筛选值均已在对应归档中核对。[快照结果](campaign/fresh.log) · [设备记录](device-results.jsonl) |
| 同版本原生恢复 | 清除现有数据之前报告 tar did not finish the unpack。归档生成问题已修复，旧版本的 ADB 解包问题仍可复现。[恢复日志](campaign/tool.restore.fresh.log) |
| 已有独立恢复修正版 | 使用相同归档。清除应用数据后确认偏好文件消失，恢复后在应用启动前读回 openid4vp_1210。实际启动显示 1 个匹配项，恢复 fresh 后显示全部 1,210 项。[清除与恢复记录](device-cleared-restore.log) |

## 后续 VP 迁移

收到重启指令后，对修正后的原工程建立包含已验证改动的干净源码副本，清除构建产物并重编 APK；记录源码、APK 和工具版本。使用新的模拟器状态、新鸿蒙目标、独立的 DAG、台账、快照和日志目录，从头运行。保留旧运行作对照。常驻宿主与 Runner 显式继承原环境，包括 `DEVECO_HOME=/Applications/DevEco-Studio.app/Contents`。持续输出日志和统计本轮 token。

每轮失败先用日志定位原因。可归因于原测试应用的问题，在原应用修复、回归验证，再按上述条件开始新一轮。工具缺陷需标明实际使用版本；本次已区分旧版与已有恢复修正版。成功以实际界面和业务场景完成转译及通过原生验收为准。
