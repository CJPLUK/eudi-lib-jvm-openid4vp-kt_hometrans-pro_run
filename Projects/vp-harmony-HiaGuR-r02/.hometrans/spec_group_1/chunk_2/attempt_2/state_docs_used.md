# chunk:g1c2 attempt 2

state-docs: not-applicable

本次新增代码均是未装配的协议/运行基础，不新增或改变 UI 状态装饰器。为核对既有 V2 边界读取 v2-observedv2-trace 与 v2-param 概述；本次没有修改 ApiViewModel、ApiDetailView 的装饰器或渲染状态。

## Platform API lookups

api-docs: unavailable

部分 API 已取得语义证据，UTF8 编解码和 Base64 编码仅有 SDK 形状确认，不将整块声明为 available。

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| Base64Helper.decodeSync | harmonyos-references | js-apis-util（包装器 read-id 返回） | decodeSync 1/2 | 12 | Uint8Array 无布局单位 | 将输入参数解码后输出对应Uint8Array对象。使用 BASIC_URL_SAFE，不将普通 Base64 当成 URL 安全编码。 |
| HttpRequest.request | harmonyos-references | api-http/js-apis-http | request 全部三个重载完整读取 | 12，兼容24 | result: expectDataType STRING 已传；responseCode: server status code SDK JSDoc 已读 | 根据URL地址，发起HTTP网络请求，使用Promise方式作为异步方法。使用Promise重载、extraData（未用文档API26 body/queryParams）。 |
| HttpRequest.destroy | harmonyos-references | api-http/js-apis-http | destroy | 12 | - | 终止HTTP请求任务，同时释放系统资源。取消时销毁一次，finally不重复销毁已取消请求。 |
| Base64Helper.encodeToStringSync | SDK .d.ts | @ohos.util.d.ts:3291 | - | 12 | string | - |
| TextDecoder.create/decodeToString | SDK .d.ts | @ohos.util.d.ts:657、734 | - | 12 | UTF8 string | - |
| TextEncoder.encodeInto | SDK .d.ts | @ohos.util.d.ts:918 | - | 12 | Uint8Array | - |

api-docs unavailable 项：后三项未获得独立官方语义页；严格记录缺口，不声称查证完成。没有测量型API或返回数值参与布局计算。
