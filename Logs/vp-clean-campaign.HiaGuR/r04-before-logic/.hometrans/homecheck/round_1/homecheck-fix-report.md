# 静态缺陷闸门记录

本次原生 homecheck_scan.ts 实际 exit 0，findings.json 的 scan.outcome 为 success。原始日志与配置原样保留，未更改规则、检查范围、源码、依赖或配置。

- errors：0；迁移规则 warnings：0，无需修复或豁免。
- 原生配置为全项目 checkProject=true，三个完整规则域，fix=false；HomeCheck.log 显示 43 个适用文件单元被调度，外部迁移规则集已装载，457 个规则登记；findings 的 filesChecked=4 是原生报告统计，不推断为只有4个源码被检查。
- totals.warn=4 属于其他固定规则域，按本版闸门要求不审查、不修复、不列为迁移规则遗留项。
- 原始 HomeCheck.log 存有4条 ReasonsForUserGrantCheck Invalid requestPermissions 文本；原生扫描仍返回 success，errors[] 为空，无 INCOMPLETE 或回调中止记录。保留这些原始诊断，不改写成发现项或隐藏。
- 本轮无代码修改；本次扫描就是关闭验证，不重复扫描未变更工程。按原文跳过本闸门额外构建，build=SKIPPED；主工程最近的 B3 真实构建结果由宿主独立保存。
- G1 编码两次内容失败且未合并，产品当前仍为 DeferredApiExecutor。这里的 pass 仅为当前主工程原生静态缺陷检查，不证明1210公开调用实现、协议、密码执行、取消主链或设备交互验收通过。
