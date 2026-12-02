# UI 环境门禁失败

state_doc.mjs check --project /Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony

退出码 1，devecocli 1.3.12，resolved=26，cache="not written (check failed)"。

原始错误：
- mix-migration: unresolved: no harmonyos-guides document ends with /arkts-v1-v2-migration under 状态管理V1-V2迁移指导/ (the docs were reorganised or retitled; update DOCS in state_doc.mjs)
- mix-usage: unresolved: no harmonyos-guides document ends with /arkts-v1-v2-mixusage under 状态管理V1-V2迁移指导/ (the docs were reorganised or retitled; update DOCS in state_doc.mjs)
- mix-usage-pre19: unresolved: no harmonyos-guides document ends with /arkts-v1-v2-mixusage-before-api-version under 状态管理V1-V2迁移指导/ (the docs were reorganised or retitled; update DOCS in state_doc.mjs)

原输出候选目录均为：guides/harmonyos-guides/指南/应用框架/ArkUI_方舟UI框架/UI开发_ArkTS声明式开发范式/学习UI范式状态管理/状态管理V1/V2迁移指导/…；查找器要求的目录为 状态管理V1-V2迁移指导/，两者不匹配。

原叶子要求失败后由用户选择修复或明确接受无官方文档转换。当前 auto，没有安全默认，按父工作流 policy.leaf_questions 返回 ok:false，按 ui.batch soft_continue 继续；未修改 state_doc.mjs、工作流或门禁，未写 STATE_DOCS=unavailable 冒充授权。尚未生成页面、资源报告、batch_report 或 UI 构建验收结果。

其他实测：host_env check 为 unknown / background_ready=false；当前宿主实际提供原生后台代理并已完成一次性读图探测（image_read=true/code matched）；detect_paradigm 为 V2。该能力不消除官方文档解析门禁失败。
