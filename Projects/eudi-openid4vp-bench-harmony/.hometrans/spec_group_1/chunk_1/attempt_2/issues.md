# 编码重试阻塞

type: missing_proof
unitId: chunk:g1c1
attempt: 2

## 本次独立复核

按 design-mode=false 读取指定的 SPEC_DESIGN_G1_c1.md，复用其相关 UI 锚点；未重新规划、重写设计或修改 SPEC。

本次直接读取工作树 products/bench/src/main/ets/pages/Index.ets，并通过该工作树自己的只读 HomeGraph 查询复核：入口仍仅有 Hello World 文本，点击把本地 message 改为 Welcome。HomeGraph 返回完整声明锚点 Index.ets:1–23 和 main_pages.json:3 的现有静态路由，未提供目录、搜索、计数或详情页面的实现链。

本次对 products/bench/src/main/ets 和 features/apiworkbench/src/main/ets 定向搜索 Catalog、Search、TextInput、api_id、apiId、ViewModel 无匹配；mock、Mock、MOCK、simulate、seed、TODO、loadMockData 也无匹配。没有可以连接真实目录数据的已转换控件，也没有可导航的调用详情页。

为确认需求没有另一个已存在承载方式，本次读取指定 Android 源码 Activities.kt:29–58 与 Catalog.kt:2，确认目录入口依赖实际创建的搜索输入、统计文本、条目按钮及 ApiActivity 目标；搜索是保持原顺序、不区分大小写且不裁剪输入的包含匹配，点击仅传递 api_id。该行为与 SPEC 一致，未用源码覆盖明确需求。

## 不能在本派发范围闭合的原因

本派发范围为行为逻辑和导航 wiring，明确不包含 ArkUI 页面布局；所有 Index.ets 又属于只能提出 wiring 请求的共享面。当前没有搜索输入、目录展示容器、计数绑定和调用详情页。新增孤立模型、筛选方法或未被消费的状态不能使五个场景产生要求的可见结果；把缺少的整页布局写成 wiring 请求也不能当作已实现代码。

因此在同一原始范围下，本次内容重试仍不能诚实完成全部场景。需要原界面转换链先交付相应页面承载。本次不扩展范围生成新界面，不伪造 UI 连接、运行结果或验收，不提交孤立逻辑冒充端到端完成。

## 逐场景自检

| 场景 | 自检是否通过 | 不通过原因 |
|---|---|---|
| so-1 场景一 | 否 | 没有目录页面的标题、说明、搜索控件、真实条目按钮和统计显示链。 |
| so-1 场景二 | 否 | 没有搜索输入事件及匹配按钮消费链，孤立筛选逻辑不能更新可见目录。 |
| so-1 场景三 | 否 | 没有目录展示及计数控件，无法产生零匹配列表和零计数的可见结果。 |
| so-1 场景四 | 否 | 没有可清空的搜索控件及完整目录刷新链。 |
| so-1 场景五 | 否 | 没有目录条目按钮及调用详情目标页，不能闭合 api_id 的导航路径。 |

| 涉及到的 mock | 是否已删除并替换 | 真实实现 |
|---|---|---|
| 无业务 mock；当前为未迁移的原生模板首页 | 不适用 | 未将模板 Hello World 或日志当作真实目录实现。 |

network-evidence: not-applicable（当前 SPEC 首页不主动发起协议网络请求）。

没有选择或变更状态装饰器，没有新增平台调用或布局数值。原生 stop_check_hook.ts 对本工作树执行退出码 0；这只表示没有未提交代码违反 MVVM 或单位门禁，不表示场景通过。

本次 git status --porcelain、git diff --stat、TASK_BASE..HEAD 提交列表均为空；工作树仍为 b9d24f3a688e9d9d5898764cff3929f860b80cc7。没有生成代码、提交、构建或依赖安装，没有修改源码证据、工作流、状态、测试用例或门禁。四项外部签发继续暂停。
