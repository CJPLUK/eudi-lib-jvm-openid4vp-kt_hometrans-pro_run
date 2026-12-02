# Wiring report

## 文件
| 文件 | 变更 |
|---|---|
| products/vpworkbench/src/main/ets/pages/MainPage.ets | 新建唯一目录HAP入口，实例化MainCatalogView |
| products/vpworkbench/src/main/ets/pages/ApiPage.ets | 新建详情HAP入口，以api_id查真实目录并实例化ApiDetailView |
| products/vpworkbench/src/main/ets/applicationability/ApplicationAbility.ets | loadContent改为pages/MainPage，窗口仍为默认安全区 |
| products/vpworkbench/src/main/resources/base/profile/main_pages.json | 只登记pages/MainPage、pages/ApiPage |
| products/vpworkbench/src/main/module.json5 | 从源INTERNET添加ohos.permission.INTERNET |
| features/apiworkbench/Index.ets | 导出目录视图、详情视图、1210项目录模型及业务注入契约 |
| features/apiworkbench/src/main/ets/pages/MainPage.ets | 去除重复feature @Entry wrapper，保留完整MainCatalogView |
| features/apiworkbench/src/main/ets/pages/ApiPage.ets | 去除重复feature @Entry wrapper，保留ApiLabel/ApiDetailView及参数/业务导出 |
| features/presentationprotocol/Index.ets | 移除无源业务对应的Hello World组件导出，未伪造协议实现 |
| common/runtimeservices/Index.ets | 移除无源业务对应的Hello World组件导出，未伪造平台实现 |

## shell requests
| id | verdict | 实际处置 |
|---|---|---|
| G001#1 | applied | 产品MainPage包装MainCatalogView，Ability加载pages/MainPage；无全屏/系统栏高度代码。 |
| G001#2 | applied | 产品ApiPage读取params.api_id（兼容params.api.id），从ApiCatalogModel.all按真实ID定位；保留源目录元数据，不用采集144作默认；Index导出实际组件/模型；已有oh-package依赖apiworkbench保留。 |
| G001#3 | deferred:logic.spec_pipeline: 真实公开API执行链属于后续业务阶段 | 原始inventory/bindings与1210目录不变；保留ApiExecutionBinding注入契约，未绑定仍诚实报错，未伪造成功。 |
| G002#1 | applied | 详情HAP wrapper已导入ApiDetailView并传入真实descriptor。与源目录处理函数约定统一为pages/ApiPage；未额外创建不被handler使用的pages/Api别名。 |
| G002#2 | deferred:logic.spec_pipeline: 参数转换、引用、网络、serializer往返和结果渲染需真实协议实现 | 执行/取消接口保留，UI执行期禁按钮、30秒超时/离页取消仍在；未绑定不返回固定成功值。 |

## registry_requests
| 请求 | 处置 |
|---|---|
| G001 main_pages MainPage/ApiPage + entry_route MainPage | applied：产品profile登记两路由，Ability首屏一致；feature里不保留第二套Entry |
| G002 main_pages pages/Api | rejected: 与真实目录MainPage.ets:15的pages/ApiPage冲突；其详情页面注册语义以ApiPage统一完成，未留TODO route |
| 元素/依赖增加 | 两组均未请求新元素或依赖；产品已有file:../../features/apiworkbench依赖，不覆盖其他依赖 |

## 路由与缺陷修复
- 源Activities.kt:59从MainActivity携带api_id到ApiActivity；目标features/apiworkbench/src/main/ets/pages/MainPage.ets:15的pushUrl已指向产品profile真实ApiPage；产品ApiPage.ets:14-17按ID查目录。无UNWIRED标记，无skip页面，无TODO route。
- 起始shell原ApplicationAbility.ets:21加载pages/Index，仍显示Hello World；现改为pages/MainPage并挂载真实工作台。
- 静态检查首次发现三个scaffold MainPage孤儿组件：均仅Hello World点击改Welcome，无Android协议/页面能力；移除这些无源实现的导出与组件，保留两组所有真实行为分支。

## 删除与合并
deleted products/vpworkbench/src/main/ets/pages/Index.ets → merged into products/vpworkbench/src/main/ets/pages/MainPage.ets: 前者只有scaffold Hello World/Welcome点击，无源应用责任；后者挂载完整1210目录工作台，scaffold演示文案不保留。
deleted features/apiworkbench/src/main/ets/components/MainPage.ets → merged into features/apiworkbench/src/main/ets/pages/MainPage.ets: 前者只有scaffold演示文本，后者保留真实目录/筛选/计数/导航；无生产行为取舍。
deleted features/presentationprotocol/src/main/ets/components/MainPage.ets → merged into products/vpworkbench/src/main/ets/pages/MainPage.ets: 删除协议HAR中无源对应的scaffold演示UI；真实工作台只由产品入口挂载，未用UI替代协议执行。
deleted common/runtimeservices/src/main/ets/components/MainPage.ets → merged into products/vpworkbench/src/main/ets/pages/MainPage.ets: 删除公共HAR中无源对应的scaffold演示UI；真实工作台只由产品入口挂载，未虚构公共能力。

## runtime_risks
| item | file:line | 结论 |
|---|---|---|
| theme | .hometrans/shell_contract.json theme.mode | done：static；无主题设置写入、runtime_slots或持久主题状态，不增设setColorMode |
| 全局UI状态 | 所有四模块ETS | done：无AppStorageV2/PersistenceV2共享key；MainViewModel持有自身Preferences，不增设重复共享类 |
| 公开API执行 | features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets:21-34 | deferred:logic.spec_pipeline: 真实执行器尚未安装；实际协议行为未验收 |
| 目标设备校准 | 两组原报告未校准项 | deferred:Step6: 本任务只完成接线和静态检查，没有构建、冷启动或实际交互验收结论 |

## 静态复核
首次GATE=3，均为上述scaffold孤儿组件；修正后全工程扫描8个ETS、4模块，GATE=0、CANDIDATES=0、orphan-component=0。
phase5_check首调用将3个模块根Index.ets当作UI模块ETS相对路径而报missing；改以其真实绝对路径重查，未更改工具或虚构文件。
CAND fullsize-container：MainCatalogView根Column为真实可交互宿主，顺序流无Stack覆盖；原交互可达性EVIDENCE已列，不需改变布局。
参考输入证据：两组已读全部本轮帧，接线不重绘页面；图标来源分级证据：N/A，接线wrapper无媒体或新增图标。

最终复核原始结果：全工程独立static扫描8个ETS/4模块GATE0、CANDIDATES0；phase5 --files扫描8文件blocking0，text_color/icons/effects均checked0（接线检查，不作为像素或协议验收）。phase5局部扫描仍显示batch_level=1及fullsize-container CAND（其扫描面不能发现经HAR Index导入的调用点）；不隐去该局部诊断，批级实际结论由上面的全模块独立检查给出。
shell_requests verify显式传入本任务删除4文件：5 requests, 4 deleted .ets, 0 problems。未调用git。
