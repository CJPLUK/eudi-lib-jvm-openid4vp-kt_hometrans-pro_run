# validation_failure

unitId: chunk:g1c2
spec: so-2
自检轮次: 3（原版上限，不追加）
状态: 未通过，未创建so-2提交。safe partial remains uncommitted in the owned worktree.

## 未完成场景

1、7–10、12–26、30–39、41、46–51、58–67，共47项；逐项判定见 self_check_round_3.md。

## 实质缺陷

- 未覆盖全部1210公开能力的原生绑定；仅19种DCQL/路径数据构造/编码器与一部分值操作已接通。
- 通用公开类型、接口回调、JWK/时钟/随机等基础转换未完整实现。
- HTTP/DC API请求解析、真实获取/模拟完整URL匹配、JOSE签名/加解密、证书/DID/证明客户端信任、来源/元数据/交易/登记证书策略尚缺。
- 表单/重定向/DC API响应组装和加密/错误映射派发链尚缺；不能以固定成功/无效结果代替。
- 底层真实任务没有全接通，因此取消和30秒超时链不能完整证明。

## 安全部分结果

features/apiconsole/src/main/ets/invocation 下的新原生值、类型、编码器、登记名与运行时；ApiCall.ets 将旧统一TODO拒绝器替换为该运行时；ApiViewModel.ets 增加普通取消静默和优先cause消息。未编辑wiring表面，未构建/安装/设备操作，未读取任何归档失败代码。

## 证据

self_check_round_1.md、self_check_round_2.md、self_check_round_3.md、progress.md、round_3_original_failure.txt、state_docs_used.md。
原生MVVM/px-vp hook通过不代表业务完整。此失败必须由宿主原生台账记录，不能直接合并或声称完成。
