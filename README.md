# OpenID4VP · HomeTransPro 迁移记录

[English](README.en.md) · [英文文档索引](DOCUMENTS.en.md) · [英文版校验清单](SHA256SUMS.en)

最近一轮于 2026 年 12 月 2 日结束，状态为 **completed_with_failures**。鸿蒙主工程编译与模拟器冷启动通过。协议任务最后一轮有 22/67 个场景未通过，业务组合入 0/1。最终应用按钮验收 0 项通过、4 项失败、5 项阻塞。

## 验收与问题定位

- [第六轮故障与验收记录](Logs/vp-clean-campaign.HiaGuR/logic-06/VP业务重跑记录.md) · [67 个场景逐轮核对](Logs/vp-clean-campaign.HiaGuR/logic-06/场景逐轮核对.csv) · [22 项缺口](Logs/vp-clean-campaign.HiaGuR/logic-06/evidence/attempt_2/issues.md)
- [模拟器结果与截图](Logs/vp-clean-campaign.HiaGuR/logic-06/device-results) · [工作区文件变化](Logs/vp-clean-campaign.HiaGuR/logic-06/timeline.jsonl) · [未合入的协议源码](Logs/vp-clean-campaign.HiaGuR/logic-06/protocol-before-final-review.zip)
- [前四轮验收记录](Logs/vp-clean-campaign.HiaGuR/VP迁移验收记录.md) · [第四轮原始阶段记录](Logs/vp-clean-campaign.HiaGuR/r04-before-logic/.hometrans) · [第五轮宿主错误](Logs/vp-clean-campaign.HiaGuR/logic-05/host-incident.json)
- [未合入的目录改动 · 第四轮](Logs/vp-clean-campaign.HiaGuR/attempt-04/catalog-af54788.diff) · [第六轮](Logs/vp-clean-campaign.HiaGuR/logic-06/catalog-3504bfd.diff)

## 六轮工作流

|轮次|结果|记录|Token 总量（含缓存）|
|---|---|---|---:|
|1|架构偏好键检查失败|[终端](Logs/vp-clean-campaign.HiaGuR/attempt-01/live.log) · [事件](Logs/vp-clean-campaign.HiaGuR/attempt-01/workflow.jsonl) · [计量](Logs/vp-clean-campaign.HiaGuR/attempt-01/token-usage.json)|7,946,407|
|2|协议组失败，权限检查停在入口定位|[终端](Logs/vp-clean-campaign.HiaGuR/attempt-02/live.log) · [事件](Logs/vp-clean-campaign.HiaGuR/attempt-02/workflow.jsonl) · [计量](Logs/vp-clean-campaign.HiaGuR/attempt-02/token-usage.json)|159,471,116|
|3|服务就绪检查与采集启动顺序错误|[终端](Logs/vp-clean-campaign.HiaGuR/attempt-03/live.log) · [事件](Logs/vp-clean-campaign.HiaGuR/attempt-03/workflow.jsonl) · [计量](Logs/vp-clean-campaign.HiaGuR/attempt-03/token-usage.json)|29,050,901|
|4|协议组自检失败|[终端](Logs/vp-clean-campaign.HiaGuR/attempt-04/live.log) · [事件](Logs/vp-clean-campaign.HiaGuR/attempt-04/workflow.jsonl) · [计量](Logs/vp-clean-campaign.HiaGuR/attempt-04/token-usage.json)|230,704,759|
|5|派发初始化误归档进度|[终端](Logs/vp-clean-campaign.HiaGuR/logic-05/live.log) · [事件](Logs/vp-clean-campaign.HiaGuR/logic-05/workflow.jsonl) · [计量](Logs/vp-clean-campaign.HiaGuR/logic-05/token-usage.json)|2,448,884|
|6|协议组自检失败|[终端](Logs/vp-clean-campaign.HiaGuR/logic-06/live.log) · [事件](Logs/vp-clean-campaign.HiaGuR/logic-06/workflow.jsonl) · [计量](Logs/vp-clean-campaign.HiaGuR/logic-06/token-usage.json)|81,679,843|

六轮累计 **511,301,910 tokens**。各轮按工作流主会话与子会话去重统计。早期运行单独保留。

## 早期迁移与回归

- [早期协议验收](Logs/vp26-verification-20261126) · [首次重转](Logs/eudi-hometrans-reconversion.tg1EVL) · [常驻宿主续跑](Logs/eudi-vp-resident.QUlWPY)
- [G4 跳转证据验证](Logs/hometrans-g4-navigation.X28mj5/validation.md) · [G4 重跑](Logs/eudi-hometrans-g4-rerun.tQBEei)
- [Android 快照修复](Logs/vp-android-snapshot-fix.J6dYH6/snapshot-repair.md) · [快照恢复回归](Logs/vp-snapshot-recovery.AEmbyC/campaign/report.md)
- [Android 接口审计](Logs/eudi-api-assertion-audit.OPsSpB) · [签名请求修复前后对照](Logs/vp-clean-campaign.HiaGuR/source-diagnosis)
- [全部日志](Logs) · [各工程的阶段记录](Projects)

## 公开归档范围

收录 VP 工作流、Android 回归、规格、设计、页面采集、自检、失败代码与设备验收记录。共同报告保留 VP 与 VCI 的对照信息。各工程的阶段产物主要位于隐藏目录 .hometrans。第五轮沿用了第四轮工程路径，第四轮结束时的记录位于 r04-before-logic。

公开副本隐去了本机身份、ADB 公钥等信息，部分 Markdown 链接改为仓库内的相对路径。原日志中的绝对路径和原始哈希用于追溯当时的环境。快照数据盘、应用数据包、私钥、签名文件、Git 历史包、可再生成的构建缓存、安装包和纯 VCI 运行未收录。失败提交以代码差异保存。测试向量中的公钥和签名请求供复核使用。

[SHA-256 清单](SHA256SUMS)覆盖公开副本的 7,378 个记录文件。可在仓库根目录运行 `shasum -a 256 -c SHA256SUMS` 校验。
