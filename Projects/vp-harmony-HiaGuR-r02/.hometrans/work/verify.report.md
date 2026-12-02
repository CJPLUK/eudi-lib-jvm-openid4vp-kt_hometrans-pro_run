# UI verify report

## 结论
- Step6.1：全工程8个ETS/4模块，最终 GATE=0、CANDIDATES=0、orphan-component=0；未固定任何CANDIDATES。原始日志 verify-static.log 与 verify-static-after-fix-1.log。
- Step6.2：SUCCESS；真实构建2次，1个定位到源码的编译诊断修复（hvigor第1次汇总ERROR:2，实际列出10905210一项）。第2次日志含 BUILD SUCCESSFUL。
- 实际HAP：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/products/vpworkbench/build/default/outputs/default/vpworkbench-default-unsigned.hap。Build Type=Unsigned HAP；检测 unsigned（app.signingConfigs为空）；仅模拟器，不要求登录。build-profile.json5 untouched，未删签名引用、未生成签名配置。
- Step6.3：PASS，rounds=1；DEVECO_CLI_SMOKE_WAIT_MS=5000 devecocli run --skip-build真实安装启动，日志 verify-smoke.log。CLI1.3.12，设备127.0.0.1:5555，bundle=com.example.vpharmonyhiagurr02，ability=ApplicationAbility。
- 真实交互链已执行并留截图/组件树/命令日志。运行按钮实际显示“公开 API 执行器尚未接入”，因此协议执行验收未通过且待后续业务阶段接线；没有伪造成功结果。

## 编译修复与文件
| 文件 | 原因/处理 |
|---|---|
| products/vpworkbench/src/main/ets/pages/MainPage.ets | 10905210：@Entry build根只有自定义MainCatalogView；按编译器要求包在Column容器中，宽高100%、Start对齐，保留默认系统安全区和真实工作台内容。 |
| local.properties | 按构建skill建立hwsdk.dir=/Applications/DevEco-Studio.app/Contents/sdk；在.gitignore中，不更改工具。 |

只改以上文件；未运行git，未派子代理，未改Android或工具。其他新增文件均为.hometrans/work的本轮验证日志/截图。

## 实际交互核验
| 源页面 | 触发动作 | 目标/观察 | 本轮证据（均位于.hometrans/work） |
|---|---|---|---|
| 鸿蒙pages/MainPage目录 | 冷启动 | 标题EUDI OpenID4VP API测试，真实总目录1210/1210 | verify-main.png、verify-main-layout.json、verify-smoke.log |
| 鸿蒙目录 | devecocli ui text openid4vp_144 --selector id=catalog_search | 搜索框为openid4vp_144、当前显示1，真实RequestValidationError.UnsupportedClientIdPrefix行 | verify-search.png、verify-search-layout.json、verify-search-action.log |
| 已筛选目录 | devecocli ui click --selector id=openid4vp_144 | pages/ApiPage显示相同title、signature=data object UnsupportedClientIdPrefix : RequestValidationError、源码AuthorizationRequestResolver.kt:488、参数标题及{} | verify-detail.png、verify-detail-layout.json、verify-open-detail-action.log |
| API详情 | cleartext api_json_input，再text输入JSON | 编辑器实际值{"probe":"vp-ui-r02"}；未将文字写入源码以冒充设备输入 | verify-edited.png、verify-edited-layout.json、verify-edit-clear.log、verify-edit-action.log |
| API详情 | 点击id=api_run | 调用失败：Error / 公开 API 执行器尚未接入，堆栈ApiViewModel.ets:29/81、ApiPage.ets:86。首个截图键盘遮住输出；Back隐藏键盘后再次点击并保留可见错误图 | verify-run-visible.png、verify-run-visible-layout.json、verify-run-action.log、verify-run-visible-action.log、verify-after-back-layout.json |
| API详情 | Back（先前第一次Back仅隐藏键盘，第二次才返回） | 返回目录仍为搜索openid4vp_144、当前显示1，未跳出应用 | verify-return.png、verify-return-layout.json、verify-back-action.log、verify-return-action.log |
| 返回目录 | cleartext catalog_search，再Back隐藏键盘 | 恢复空搜索，1210/1210 | verify-final-layout.json、verify-clear-search-action.log、verify-hide-keyboard-action.log |

使用devecocli ui --help及各子命令--help所述设备CLI；所有动作均在本轮部署应用上执行。组件树JSON文件保留CLI实际输出及版本提示，没有改写证据。以上是UI阶段的源页面→触发→目标证据，不是后续SPEC G4门禁结论。

## 与Android本轮参考对照 / 未校准项
- 目视对照本轮Android ui_info/page_0001_MainActivity与page_0002_ApiActivity的screenshot.png及measure_summary；目标保留目录标题、提示、计数、真实条目，详情144的签名、源码:488、{}与说明对应。未把此项表述为逐像素完全一致。
- Android截图1080×2400、density2.625；目标截图1280×2832、逻辑可用宽度不同。目标详情长title换成2行、源码3行；目标运行按钮视觉截断为“运行 …”，layout仍含完整title。这些列为未校准/视觉差异，不记完整保真通过。
- 目标正文整体换行/行高、按钮阴影与Android不完全一致；IME激活态已真实检查编辑可用，但没有宣称输入法外观一致。此次按build-fixer只修编译器诊断，不任意重画页面。
- 只验证了144这一个API详情与JSON编辑/返回。未逐项点击1210项；未验证serializer往返、对象引用、真实网络、真实协议成功/失败语义或30秒超时。这些必须由后续真实业务实现及验收完成。
- MainActivity源滚动20帧为truncated；本验证没有补造完整滚动证据。

## 静态复核补充
- 修复后全工程重新执行6.1：GATE0、CANDIDATES0；verify-static-after-fix-1.log。
- 对本次改动MainPage.ets执行phase5_check：blocking0；verify-phase5.log。wrapper只提供根容器，不重画文字/图标；参考输入/图标来源等B档项属于所挂载MainCatalogView原报告，wrapper自身无额外媒体。
- build资源同名warn（app_name/page_text_font_size/page_show）为真实日志警告，未隐藏；编译并未因此失败。

## 待业务阶段
真实ApiExecutionPort尚未安装，实测错误已留证；协议与公开API实现链、serializer/引用/网络均未验收。不可从本次build SUCCESS或Smoke PASS推导它们完成。
