# chunk:g1c2

type: validation_failure
unitId: chunk:g1c2

44 场景完整链自检未通过。设计输出验证通过，但没有形成可诚实提交的完整实现。没有新 commit，没有 commit-id，没有编译/设备/门禁成功声明。

## 具体未闭合项

- 真实 1210 个 API 的运行绑定与公开类型转换目录，当前 ApiExecutionBinding.execute 仍在 ApiViewModel.ets:29 抛“公开 API 执行器尚未接入”；不能以元数据分派或固定成功文本补齐。
- Runtime.kt 对象表、$ref/$type 兼容检查、深度上限、构造可选字段、集合/Map/Pair 与回调的完整转换；序列化工厂实例和进程对象身份未接入。
- Query/ClaimPath 已有本 attempt 的安全底层部分实现，但未由真实编号 633–655、947 等调用链触发。
- 交易数据 43/44/45/54/61，配置校验303/353，HTTP244/数字凭证245/工厂421，响应439–443/错误409–411，JWS信任、真实可解密JWE、元数据共同算法及登记证书策略尚未形成闭合实现。
- 详情缺少编号、错误 cause、普通取消和实际30秒取消行为未完成本次交互验收；所有44场景状态详见 self-check.md，不能跳过或记为通过。

## 安全部分

新增但未提交的两个文件位于本工作树 features/presentationprotocol/src/main/ets/queries/{ClaimPath,Dcql}.ets。已做三次自检修订（nullable/strict serializer、数组别名），静态 MVVM/单位 hook 通过；未编译或部署。没有修改工具、Android 源、Runner/dispatch 台账或 wiring 表面；未开新 run。

## HomeGraph evidence

- start | hmos | homegraph explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 'ApiViewModel ApiExecutionBinding ApiDetailView' → features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets:21、features/apiworkbench/src/main/ets/pages/ApiPage.ets:21；完整读 Partial locator 输出，使用工作树代码复核。
- 设计锚点给出源码文件及行号，直接读取 vpapp/src/main/kotlin/Runtime.kt:55、Activities.kt:109、openid4vp/.../dcql/ClaimPath.kt:40、DCQL.kt:28、internal/request/RequestObjectValidator.kt:31、internal/response/ResponseEncryption.kt:37。
- degraded: Android source-readonly reused current-run index；未 init/sync/index/unlock。
