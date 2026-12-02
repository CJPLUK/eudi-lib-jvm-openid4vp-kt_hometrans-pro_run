# UI Step 6 verification report

本轮 Step 6.1–6.3 已实际执行。静态检查通过，首轮编译通过，首轮真实模拟器冷启动 `Smoke: PASS`。本报告只证明这些检查，不将冷启动等同于界面像素一致性、实际公开 API 调用或协议逻辑验收。

## 输入与环境

- 工程：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04`
- Android 证据源：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04`（只读）
- 入口模块：根 build-profile 实际注册的 `products/apitest` / `apitest`；未创建替代 entry 路径。
- DevEco：`/Applications/DevEco-Studio.app/Contents`；SDK `sdk/default`。
- CLI：实际 `devecocli --version` 为 `1.3.12`。
- Harmony 设备：实际 `hdc list targets` 仅 `127.0.0.1:5555`；CLI 标识 Mate 80 Pro 模拟器。
- `image_read=true` 由本轮父流程 probe 决定，本 worker 没有重新沿用其他运行的结论。
- 已完整读取本仓恢复版 `a2h-fix-build-errors/SKILL.md`、`a2h-coldstart-smoke-gate/SKILL.md` 和 UI Step 6。未运行 git，未派子代理，工具、Android 源码与索引未修改。

## Step 6.1 全工程静态检查

完整使用原版四种布局的全部 `--ets`、`--resources`（entry、features/*、common/*、products/*），并传原 Android 根与当前 SDK。实际扫描 **24 个 ETS、4 个模块**：features/apiconsole、features/presentation、common/platform、products/apitest。

| 轮次 | exit | GATE | CANDIDATES | 处理 |
|---|---:|---:|---:|---|
| 1 | 0 | 0 | 3 | 无零歧义缺陷；以下候选经源责任与实际导出/路由检查后保留 |

原始 stdout/stderr/退出码与完整 argv：`verify_logs/static.round1.stdout.log`、`static.round1.stderr.log`、`static.round1.exit.json`。

| 候选 | 不修改的具体原因 |
|---|---|
| features/apiconsole/src/main/ets/components/MainPage.ets:14 — container-align-unset | 此为生成壳的旧示例组件。当前 HAR Index 导出的是 `pages/MainPage`，产品 Index 实例化该实际目录页面；components/MainPage 不在产品路由/导出面。本轮不把未使用的 scaffold 候选当作 Android 页面布局缺陷。 |
| features/presentation/src/main/ets/components/MainPage.ets:14 — container-align-unset | 协议 HAR 原始 scaffold，Index 虽导出示例组件，但两个产品页只从 apiconsole 引入实际 MainPage/ApiPage，没有实例化该示例。无对应 Android 页面需要按候选修改。 |
| common/platform/src/main/ets/components/MainPage.ets:14 — container-align-unset | 公共 HAR 原始 scaffold，同样不在产品两个路由中实例化，无对应本轮 Android 页面，不进行无关样式修改。 |

本 worker 未改 `.ets` 或 `module.json5`，因此没有触发“编译修复后重跑静态检查”的条件；父级仍须按原版要求复核一次。

## Step 6.2 原生编译与修复

按 build skill 显式输入工程和 DevEco 路径，验证工程根、SDK、node/hvigor/ohpm 工具布局；按其要求创建此前缺失的 `local.properties`：

`hwsdk.dir=/Applications/DevEco-Studio.app/Contents/sdk`

实际读取 build-profile：`app.signingConfigs=[]`，产品虽保留 signingConfig=default 引用，但不存在可用配置，故识别为 **unsigned**；未传 `--signed`。`build-profile.json5` 从未编辑，没有签名备份/移除/恢复分支。

| 轮次 | 命令 | exit | 原生结果 | 修复 |
|---|---|---:|---|---|
| 1 | 工程根执行 `devecocli build` | 0 | `BUILD SUCCESSFUL in 1 s 854 ms` | 编译错误0，代码修复0 |

实际输出并确认存在的 HAP：

`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/products/apitest/build/default/outputs/default/apitest-default-unsigned.hap`

Build status：**SUCCESS**；构建调用1次；错误修复0；构建类型 **Unsigned HAP**；build-profile **untouched**。

原始记录：`verify_logs/build.round1.stdout.log`、`build.round1.stderr.log`、`build.round1.exit.json`。stderr 中原生资源重名警告（app_name、page_text_font_size、page_show）、router API deprecated 警告及无 signingConfigs 跳过签名警告均保留，未把 warning 当作编译 error，也未为消除警告改无关代码。CLI 提示新版可用，未执行升级。

## Step 6.3 实际冷启动

前置检查：CLI 1.3.12 ≥ 1.3.3，目标为模拟器且有本轮新构建的 unsigned HAP；按原版模拟器例外不查登录、不生成签名。

| 轮次 | 命令 | 等待 | exit | 实际结果 |
|---|---|---:|---:|---|
| 1 | `DEVECO_CLI_SMOKE_WAIT_MS=5000 devecocli run --skip-build` | 5000 ms | 0 | `Smoke: PASS` |

CLI 实际自动选择模块 `apitest`、设备 `127.0.0.1:5555`，安装后启动 **`com.example.vpharmonyhiagurr04/ApplicationAbility`** 并报告 start ability successfully。这里记录真实 Harmony bundle，不将其误写成 Android 包名。

verdict：**PASS**；rounds：1；smoke fixes：0；没有 FAIL_*、SKIPPED_* 或 DEPLOY_ERROR。没有读取/修改崩溃证据，也没有在 PASS 后进行不必要重跑。

证据：`verify_logs/smoke.round1.stdout.log`、`smoke.round1.stderr.log`、`smoke.round1.exit.json`；前置观察汇总 `smoke.preconditions.json`；机器汇总 `result.json`。

## 本 worker 实际改动

| 文件 | 改动 |
|---|---|
| local.properties | 按 build skill Step 0.3 新建本机 hwsdk.dir 路径；该文件属于构建环境，不是协议或 UI 业务代码。 |

`.ets`、资源、module.json5、build-profile.json5、依赖文件均未由本 worker改动。构建自身正常生成 build/、.hvigor/ 等产物；未运行 git，不为这些生成文件伪造提交。

## 保留的验收边界

- 这是编译与真实冷启动健康检查；未测试本轮所有页面交互、完整像素对齐或1210项公开 API。
- 产品详情目前仍显式注入 `DeferredApiExecutor`，真实协议执行、对象引用、序列化往返、网络/显式 responses、真实 cancel 由后续原生业务阶段实现与验收；本 worker未用固定成功或伪协议返回代替。
- G4 源页面、目标页面与触发动作的验收不由本 Step6 通过与否代替，父流程应继续按 Runner 节点执行。
