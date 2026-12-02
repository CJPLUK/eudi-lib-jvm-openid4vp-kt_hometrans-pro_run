# Wiring report

本轮 Step 5.5 接线已完成。仅静态接线与规定检查结论；未执行编译、安装、设备交互或 G4/协议验收。

## Shell requests

| id | verdict |
|---|---|
| G001#1 | applied: 新建 products/apitest/src/main/ets/pages/ApiPage.ets 并追加 main_pages.json，保留 api_id 参数到 HAR ApiPage；MainPage 的既有 router.pushUrl 指向该真实路由。 |
| G001#2 | deferred:logic: 产品容器显式传入 ApiExecutor，当前实例仍是会抛 deferred:logic 的 DeferredApiExecutor；真实公开 API 实现、Values、参数解码与序列化往返由后续业务阶段提供，不以固定结果代替。 |
| G002#1 | applied: 产品详情容器仅承载 HAR ApiPage，HAR Index 已导出；缺失 api_id 保持 undefined，显式空串及未知 id 交由已实现的失败查找。 |
| G002#2 | deferred:logic: ApiPage 的 executor 参数已由产品容器显式接入，后续在该注入位置替换真实公开API执行器；1210项目录保持不变，真实网络和responses行为尚未实现，不宣称完成。 |
| G002#3 | deferred:logic: UI-visible半边已接通 ApiExecutor.cancel()，销毁及30秒超时会调用；DeferredApiExecutor在execute前即抛错，没有底层任务可取消，真实协议执行器仍须实现实际abort，不把token失效当作底层取消。 |

## B 档不适用

参考输入证据: N/A —— 本步没有新增采集或重绘页面；接线依据为本轮conversion_set、两组已验证报告与Activities.kt:58-59,78,81-83,115；原截图/树保留在ui_info，未把静态检查冒充设备证据。

文字对齐证据: N/A —— 接线只添加不绘制文字的内建容器，实际Text对齐由已验证的MainPage/ApiPage负责，没有新增label。
水平内缩证据: N/A —— 路由容器不加边距与padding，源padding仍由HAR页面维护；不重复换算。
主要区域证据: N/A —— 产品容器仅100%承载原HAR页面，没有新可见区域、图片或基于像素的尺寸。
颜色设置: N/A —— 本步没有新建Text/Image或改颜色，子组件的已验证颜色保持。
颜色冲突: N/A —— 没有新增可见绘制者或颜色；不改变子组件背景。
形状背景证据: N/A —— 产品路由容器不绘制新背景/形状，源界面由HAR组件负责。
形状错用: N/A —— 没有新增皮肤、图片或异形控件。
尺寸问题: N/A —— 仅符合Entry根要求的布局透明100%Column，不重设子页面尺寸。
资源引用错用: N/A —— 没有新增资源引用、元素JSON或图形素材；仅追加真实页面注册。
图标来源分级证据: N/A —— 本步无图标控件、图形素材或图源替换。
Lottie 集成: N/A —— 本步没有动画宿主或条目。

## Global state contract

无 AppStorageV2/PersistenceV2 跨模块key。路由api_id为每个产品详情页的@Local字段，executor为该路由实例的普通字段。

## runtime_risks

| item | status |
|---|---|
| Theme closure | done: shell_contract theme.mode=static，无模式写入、runtime_slots或暗色切换需要接线。 |
| Real protocol execution | deferred:logic: 真实执行器尚未实现，默认只显示实际抛出的deferred错误；不能视为协议验收。 |
| Real cancellation | deferred:logic: UI cancellation调用已接入，实际网络/密码操作abort须真实执行器提供。 |


## 实际变更文件

| 文件 | 改动 |
|---|---|
| features/apiconsole/Index.ets | 导出已生成的 ApiPage，供产品容器引用；原 MainPage、目录与模型导出保留。 |
| features/apiconsole/src/main/ets/model/ApiCall.ets | ApiExecutor 新增 cancel() 契约（:15-18），DeferredApiExecutor 对应无底层任务的 cancel（:25-28）；execute 仍实际抛 deferred 错误，未生成假结果。 |
| features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets | 30秒超时调用 executor.cancel（:68-72）；dispose 失效UI代次、清timer并在运行中调用cancel（:94-99）。 |
| products/apitest/src/main/ets/pages/Index.ets | 将已生成HAR MainPage放入内建满高满宽Column，修复Entry根组件契约，不改变其内容几何。 |
| products/apitest/src/main/ets/pages/ApiPage.ets | 新建真实@Entry路由容器，:16-17读取原始api_id，:27-31挂载HAR并显式传执行器与返回回调。 |
| products/apitest/src/main/resources/base/profile/main_pages.json | 幂等追加 pages/ApiPage；保留 pages/Index。 |

无文件删除，无重复实现合并，无依赖/模块注册/Ability loadContent更改，无元素JSON新增。所有工具与Android源/索引只读；未运行git或派子代理。

## 确认并修复的缺陷

| 问题 | 原因与证据 | 修复 |
|---|---|---|
| 目录跳转无真实注册目标 | MainPage.ets:10指向pages/ApiPage，而main_pages仅pages/Index；Activities.kt:58-59是可执行显式跳转 | 产品路由容器、注册和HAR导出闭环；缺失undefined与显式空串不混淆。 |
| Entry根不是内建容器 | 首轮原生entry-root-not-builtin指向products/apitest pages/Index.ets:7；自定义MainPage不能充当@Entry根 | 两个产品页面均使用内建Column作为根；子HAR仍满幅承载，安全区策略不变。 |
| 销毁/超时仅令牌失效，未提供调用取消口 | ApiExecutor原来只有execute；Activities.kt:78,115要求取消任务 | 将cancel契约和UI调用入口接通，真正协议abort仍deferred:logic，未声称底层已实现。 |

## 路由、窗口与状态闭环

- 源页面 MainActivity → Activities.kt:58-59 的按钮回调 → MainPage.ets:10 router.pushUrl(api_id) → main_pages.json pages/ApiPage → 产品 ApiRoutePage → HAR ApiPage.apiId；详情按本轮 Catalog 查找，并由原onClose回调router.back。
- 实际注册入口为 build-profile.json5 的 products/apitest，module.json5 的 type=entry、pages=$profile:main_pages；ApplicationAbility.ets:20加载pages/Index。shell_contract中的entry路径与本轮注册不符，使用真实注册路径，未创建替代entry目录。
- 无shell_hosts、fragment-transaction、view-swap或共享chrome，两个Android Activity对应两个产品可路由页，未添加额外层叠导航或动画。
- theme.mode=static，无runtime_slots。没有新AppStorageV2/PersistenceV2 key；没有改变源目录搜索的持久化行为。
- 没有UNWIRED标记或TODO导航；所有已转换目标都已注册。协议TODO只代表后续业务阶段工作，不作为已实现或已验收。

## 规定检查及原始记录

| 检查 | 实际范围/结果 | 日志（.hometrans/work/wiring_logs/） |
|---|---|---|
| 全工程静态第1次 | 24 ETS、4模块；exit1，GATE1 entry-root-not-builtin | static.round1.stdout.log / stderr.log / exit.json |
| 全工程静态修复后 | 24 ETS、4模块；exit0，GATE0，orphan-component无命中 | static.round2.stdout.log / stderr.log / exit.json |
| phase5本步全部5个ETS | exit0，blocking0；未解析资源0、缺失文件0、错误证据名称0、括号0、文件级静态GATE0 | phase5.round1.stdout.log / stderr.log / exit.json |

全工程静态命令使用原版四种布局的全部--ets与--resources、原Android源码及当前DevEco SDK，没有缩小范围。phase5原生内部按模块分别调用静态器，其输出另报“1 batch-level hit(s) (orphan/unreachable)”；原文保留。根据phase5_check.mjs的gateByModule实现，推断该提示与按模块分开扫描、没有全跨HAR/Entry导入面有关；独立全四模块静态命令的GATE为0，且实际路由/导出链已逐文件核对。未将该诊断删除或当作全工程检查通过的替代。

phase5列出11个B-tier uncovered名称，均因本步是容器/接线而没有新视觉绘制，在本报告逐名说明N/A；本步代码中的观测、路由、位置、裁切与交互标签保留真实来源。没有通过添加虚假像素测量关闭检查。

## CANDIDATES 逐项处置

| 原生候选 | 判定 |
|---|---|
| features/apiconsole/components/MainPage.ets:14 container-align-unset | 保留：这是未由产品路由加载的原始HAR scaffold，实际导出/实例化的是pages/MainPage；本步未改其布局，不以候选提示当缺陷。 |
| features/presentation/components/MainPage.ets:14 container-align-unset | 保留：原始未实例化HAR scaffold，没有对应本次Android页面；本步不制造UI责任或改变未来协议模块。 |
| common/platform/components/MainPage.ets:14 container-align-unset | 保留：原始未实例化HAR scaffold，没有出现在产品路由中；不改无关模板样式。 |

## 待业务阶段处理

- G001#2、G002#2：在产品详情页的executor注入处接入真实公开API执行器，覆盖本轮1210项、对象引用、解码/默认参数、serializer往返和真实网络/显式responses；当前默认执行器抛出明确deferred错误。
- G002#3：真实执行器实现cancel()的实际任务中断。当前UI生命周期和超时已调用该接口；DeferredApiExecutor没有启动底层任务，空cancel不代表真实网络/密码工作可取消。
- 编译与实际目标设备交互由原生Step6继续。本报告不宣布G4、完整UI像素一致性或协议逻辑通过。


Shell request verify 已实际执行：exit0，`5 requests, 0 deleted .ets, 0 problems`，原始记录为wiring_logs/shell-requests.round1.stdout.log、stderr.log与exit.json。worker使用公开--deleted空列表（本worker没有删除文件，以遵守不运行git的约束）；父级仍须按原规程通过自身git status独立核对全部改动和删除，不能仅采用本报告文件表。
