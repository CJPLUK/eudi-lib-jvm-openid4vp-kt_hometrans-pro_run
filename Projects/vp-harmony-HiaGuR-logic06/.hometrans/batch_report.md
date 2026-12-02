# 本轮界面转换报告

本轮范围仅 VP；新项目 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04，源 /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04，真实APK为 vpapp/build/outputs/apk/debug/vpapp-debug.apk，应用模块 :vpapp。

## 覆盖总表

静态2页面，2 captured、0 source-only、0 attached、0 skipped；2组均由原生队列验证并提交，没有pending/failed页。入口 activity:MainActivity，经本次APK源码与实际捕获核对。目标页面组件依架构放 features/apiconsole，真实Entry模块 products/apitest承载路由；features/presentation和common/platform无独立页面。组无warning或多余after链。

Android设备报告：页面2/2、静态跳转1/1确认；1任务、24原子动作、25观察。无attested页面、无外部explorer。run_cycle finished=true、round2；无failed_phases；原生策略列 skipped=[r2:A-D: later rounds run direct launch only]。dynamic-only0、foreign-tree0、missing_device_info0。deferred_human items为空。所有原始观察、截图与树保留在utg_explore/artifacts和ui_info。

采集质量：capture_verify exit0，两页rich且无rejected；capture_audit exit0 DEGRADED，无hard scroll gap、空白、缺失图/树或pages membership缺口。MainActivity真实20滚动帧为truncated，没有证明扫到底；未创建waiver，后续目录条目来自本轮真实1210项源码目录。ApiActivity无scroll container。所有44个Main intake文件与4个Api intake文件通过原生ack，父级按精确路径读取了每个声明文件。

## 每页结果

| page | tier | status | output | summary |
|---|---|---|---|---|
| page_0001_MainActivity | captured | done | features/apiconsole/src/main/ets/model/ApiCall.ets, features/apiconsole/src/main/ets/model/Catalog.ets, features/apiconsole/src/main/ets/model/Catalog0.ets, features/apiconsole/src/main/ets/model/Catalog1.ets, features/apiconsole/src/main/ets/model/Catalog10.ets, features/apiconsole/src/main/ets/model/Catalog11.ets, features/apiconsole/src/main/ets/model/Catalog2.ets, features/apiconsole/src/main/ets/model/Catalog3.ets, features/apiconsole/src/main/ets/model/Catalog4.ets, features/apiconsole/src/main/ets/model/Catalog5.ets, features/apiconsole/src/main/ets/model/Catalog6.ets, features/apiconsole/src/main/ets/model/Catalog7.ets, features/apiconsole/src/main/ets/model/Catalog8.ets, features/apiconsole/src/main/ets/model/Catalog9.ets, features/apiconsole/src/main/ets/pages/MainPage.ets, features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets, products/apitest/src/main/ets/applicationability/ApplicationAbility.ets, products/apitest/src/main/ets/pages/Index.ets | 目录界面与完整1210项真实元数据已生成；搜索和偏好恢复已接入；Phase5父级复核18文件blocking0，滚动truncated如实保留；详情路由和协议实现按台账后续接续。 |
| page_0002_ApiActivity | captured | done | features/apiconsole/src/main/ets/pages/ApiPage.ets, features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets | 动态API详情、参数样本、运行状态与异常展示已生成；缺失和未知id按源区别处理；父级Phase5复核blocking0，真实协议执行与底层取消能力按台账留待逻辑阶段接入。 |

组报告：queue_logs/G001.report.md、G002.report.md。提交：G001 4a15029、G002 69dddf0、wiring f7c4741。实际1210项元数据与本轮12组BenchBindings逐项逐顺序核对；源码slash unicode表示保留相同运行时字符串。全部入口为真实路由，不保留UNWIRED或TODO导航。

## 编译与运行

- 全四模块静态检查：24 ETS，worker与父级均exit0、GATE0，orphan-component0。3个container-align-unset候选均为未由产品实例化的原始HAR scaffold，已在verify.report逐项说明，未把候选当缺陷改无关代码。
- G001父级Phase5：18文件blocking0；G002父级Phase5：2文件blocking0。wiring父级覆盖全部实际改动ETS，5文件blocking0；完整工程的资源/路由与所有模块仍由全四模块静态及shell_requests verify检查。台账5项、0删除ETS、0问题。
- 父级首次误将main_pages.json传给ETS文件检查器，导致该目录扫描0 ETS、exit1/blocking1；未修改检查器或代码。已保留wiring_logs/parent-phase5.log，按CLI的ets-root-relative文件参数纠正，全部5个改动ETS真实exit0/blocking0记录在parent-phase5-02.log及exit.json；路由JSON另有完整全工程和台账检查。
- build status：SUCCESS。devecocli build首轮真实exit0，Unsigned HAP：products/apitest/build/default/outputs/default/apitest-default-unsigned.hap；build-profile untouched，0代码修复。local.properties按build skill创建，git工作区清洁。
- smoke verdict：PASS。真实Harmony模拟器127.0.0.1:5555，5000ms，首轮devecocli run --skip-build exit0；实际启动com.example.vpharmonyhiagurr04/ApplicationAbility。原始日志与退出码均在work/verify_logs，汇总work/verify.report.md。没有FAIL/SKIP/DEPLOY_ERROR。
- 新项目范式V2；UI叶子本轮重新probe，image_read=true、reason=code matched；官方状态文档check exit0、29 resolved。host_env识别unknown/background_ready=false，auto按拒绝重启处理；使用宿主原生collaboration和阻塞组波次，width1，未启动外部agent CLI。

## 快照恢复与触发动作

fixture_server由本次native detach --service启动并等其返回；新独立调用对相同config执行d_prereqs check，明确exit0后，之后的新独立调用才首次run_cycle。原始服务日志jobs/fixture_server.log；检查日志 /Volumes/AndroidDev/Logs/vp-clean-campaign.HiaGuR/attempt-04/fixture-check-01.log，端口59521。

initial状态为原生empty=true，没有initial归档；restore-initial按此清空数据。fresh.tar由本轮原生快照产生且restorable=true；round1和round2的restore-initial stage-end均ok=true。证据utg_explore/states.json、cycle_progress.jsonl。未把空initial说成已恢复一份不存在的归档。

源MainActivity→目标ApiActivity：源码Activities.kt:58-59按钮监听携带api_id；真实动作是目录行RequestValidationError.UnsupportedClientIdPrefix / openid4vp_144的click_point，目标exact-activity确认。该记录是本次Android跳转证据；SPEC阶段的G4 source-target-trigger校验仍待原生后续节点，未将捕获或冷启动等同于G4验收。

## Manual Follow-up TODOs

- MainActivity scroll_truncated：20帧真实但未扫到底，其后条目依本轮真实目录源生成；不能宣称完整长页面捕获。两页均非source-only，没有需人工fixture、tree-only、FLAG_SECURE、数据未到或未转换dynamic页面。
- 像素校准：字体、Material按钮阴影/圆角、输入底线仍有框架差异；ApiActivity registration未验证，按Activity+ScrollView源码实现，没有采用负inset弹窗配方。尚未做完整目标像素一致性和所有实际交互测试。
- G001#2、G002#2 deferred:logic：产品详情已显式接入ApiExecutor，但当前DeferredApiExecutor实际抛明确错误；真实公开API实现、对象引用、参数解码、默认参数、serializer编码往返及真实网络/显式responses必须由后续业务阶段接入。不得把当前UI阶段称为协议通过。
- G002#3 deferred:logic：wiring已新增cancel契约并接到销毁及30秒超时，默认执行器没有底层任务；真实协议执行器仍须提供实际abort。以下原组报告采集当时尚无cancel接口，现状以wiring.report及源码为准，不改写历史报告。
- 资源门禁error0，decoder原始framework ID诊断与原生生成文档分类差异均保存在work/resources.report.md及resource_convert日志；没有未修resource-fidelity error。

### 原生降级输出（逐字）

- G001:118 - scroll_completeness=truncated；末帧之后API目录完全由本轮真实BenchBindings补齐，未声称设备完整扫到底。
- G001:119 - Material字体、Button阴影/圆角、输入框底线为当前截图与源主题映射；目标端实际运行/视觉比较由父流程后续原生门禁完成，本组未运行设备。
- G002:51 |销毁取消|Activities.kt:77 scope.cancel|否|ApiPage.ets:16；ApiViewModel.ets:89-92|已降级：令牌阻止已销毁UI更新并清timer；当前ApiExecutor无cancel，底层未取消，shell request deferred:logic|
- G002:66 registration未验证，未声称目标设备像素比对通过；基础排版据源码与有效内容bounds，2vp圆角/Material shadow尚待本轮目标设备验收。
- G002:67 销毁和超时只阻止UI交付/等待，无法取消ApiExecutor底层；需后续协议阶段实现cancelable接口。
- G002:68 G002.a3已修正未知id：只缺失值退出，存在但未知id按目标Error机制失败，不吞掉异常。

## 清理

按原顺序完成detach stop run_cycle（已exited）、再stop fixture_server（已stopped）、再d_prereqs release（reverse=false）。本轮服务与检查原始日志保留，未留下后台采集或服务。

UI阶段结论：2页已转换、0页失败；编译SUCCESS、冷启动PASS。业务逻辑、G4与完整交互验收尚未由本阶段完成，继续交由同一Runner后续节点；本报告不是整轮迁移完成证书。
