node scripts/dispatch.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages start g01-vpapp --token 6b66a3

# 任务组: g01-vpapp

## 规格单元

- activity:MainActivity (page: activity:MainActivity, part 1/1, est: 4)
- activity:ApiActivity (page: activity:ApiActivity, part 1/1, est: 3)

## 页面信息

- activity:ApiActivity: ApiActivity
- activity:MainActivity: MainActivity

## 证据路径

本组页面的证据账本由 prepare 写入，是只读的：
- activity:ApiActivity（ApiActivity）：
  - `evidence/activity%3AApiActivity/composition.json`
  - `evidence/activity%3AApiActivity/candidates.json`
  - `evidence/activity%3AApiActivity/assertions.json`
  - `evidence/activity%3AApiActivity/unknowns.json`
- activity:MainActivity（MainActivity）：
  - `evidence/activity%3AMainActivity/composition.json`
  - `evidence/activity%3AMainActivity/candidates.json`
  - `evidence/activity%3AMainActivity/assertions.json`
  - `evidence/activity%3AMainActivity/unknowns.json`
不要修改 `evidence/` 下的任何文件。
全局事实库在 `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages/facts/` 下：
- symbols.json: {symbols: [...]}
- entities.json, endpoints.json, stores.json, strings.json, libs.json

源码根目录 `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02`——证据切片是索引，不是唯一来源。契约里每个取值
都要能在这棵树下找到出处：切片写"查询参数包含……"时，到源码里把参数名逐个取全；
切片写"等选项"时，到 `res/values*/arrays.xml` 或同级声明里把取值枚举取全。
写法不受平台限制：Android 读 Kotlin/Java 与 res，uni-app 读 .js/.ts/.vue。

## 行为证据核验顺序

完整字段、unknown、豁免和链接协议见 `references/behavior-ledger.md`，先读协议再写审计产物。
每次尝试都按下面的顺序工作：
1. 读取 interaction_scans，定位失败和截断单位：逐 SourceUnit 检查 interaction_scans 的每条记录，status 不是 ok 或 truncated 为 true 的单位就是本轮必须先复核的对象。
2. 逐个阅读 SourceUnit 及必要关联资源：先读页面证据账本（composition / candidates / assertions / unknowns）与源码，以源码为准补齐取值与分支；嵌入内容、折叠覆盖层和跨页复用的同一份源码都要读到；同一文件既可能是宿主页的嵌入单元，也可能是覆盖层页面的主体，断言与复核仍按页归属。
3. 补 semantic assertions 和 candidate_ids[]：candidate_ids[] 必须保留合并候选的全部来源，不能只写一个。
4. 写 SourceUnit conclusion + 完整 assertion_ids：conclusion 只能是 assertions-found 或 no-assertions-found，assertion_ids 必须覆盖该 SourceUnit 归因的全部 assertion。
5. 为完整复核的截断单位和 composition unknown 写显式 resolution：截断复核完成后必须写显式 resolved resolution；`unknowns.json` 里 scope 为 composition 的未解析项也要逐条写 `resolved` 或 `no-user-observable` 并附当前证据，省略它们会让 composition 保持未闭合、该页停在 partial。
6. 处理 candidate dispositions 与 planned dispositions：terminal 的候选复核（supported / refuted / insufficient）必须有终态处置；promoted 要有 promotions 记录，waived 要用合法理由和当前证据。pending 或 failed 的候选保持未处置，页面停在 partial，不要在复核完成前写 disposition。每个断言都要有终态。
7. 按页面顺序把本轮静态发现逐页写入 `behavior/attempt-2/g01-vpapp/discovery.json`，每页内容落盘后再处理下一页；不要写 `gen.mjs` 或任何统一生成器。
8. 运行前置审计：`node scripts/behavior-audit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages pre g01-vpapp --attempt 2`；未通过时先修正 discovery.json 再重跑。
9. 前置审计通过后，按同一页面顺序把每个规格的草稿写入 `drafts/attempt-2/<stem>.json`（<stem> 由 stemOf(spec_id) 得出），每个草稿落盘后再处理下一页。
10. 草稿完成后写 `behavior/attempt-2/g01-vpapp/post-review.json`。 drafts_digest 可用 `node scripts/behavior-audit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages digest g01-vpapp --attempt 2` 计算，不要从失败信息反推。
11. 运行后置审计：`node scripts/behavior-audit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages post g01-vpapp --attempt 2`；后置审计不通过时按失败原因修正草稿后重跑。
12. 后置审计完成后立即 submit，见下方提交命令。
起草时按候选处置对齐覆盖：promoted 写 coverage.interactions，waived 写 coverage.excluded，unknown 保持 partial。候选支撑的交互信号一旦 unknown 或复核未完成，就不需要在 coverage 里认领或排除，页面保持 partial 即可。
提交与 finalize 会重新读取实时源码字节：复核完成后再发生变化就是 source-changed，页面回到 partial，记录过的复核不能把它洗成 complete。
pre 与 post 产物都位于同一个 `behavior/attempt-2/g01-vpapp/` 目录，不要另建目录。

## 输出路径

将每个规格的草稿写入 `drafts/attempt-2/<stem>.json`，其中 <stem> 由 stemOf(spec_id) 得出。

## 正文纪律

场景正文（`summary` 与 `scenarios`）同时写给评审人和下游 coder：既写用户可感知的行为，
也写实现它所需的数据事实。
- 不写类名和方法名；数据字段名、键名、参数名、枚举值照抄源码拼写
- 不写 file:line 引用
- 不写框架类型名（Activity, Fragment, ViewModel 等）
- 不写 dp/sp/px/dip 尺寸（含单独出现的单位名）和颜色值
- 不写赋值表达式；数据取值写成"字段 code 为 1001"这样的陈述句
正文使用中文。摘要至少 60 个汉字，每一步至少 8 个汉字。

**事实底稿**（`scenarios[].contracts`）是融入用的结构化输入，不会出现在最终文档里。
把实现细节写在直接使用它的场景中，不要省略成"等"或其他含糊措辞。每项契约只放在使用它的场景；共用契约可以在多个场景中重复。不要写页面级 `contracts`：
- `endpoints`：每个网络接口的 method、完整 URL、全部参数名与类型、必填与否、响应字段、超时
- `stores`：每个持久化键的键名、类型、默认值、**全部取值枚举**（一个不漏）
- `entities`：数据结构名与每个字段的名字、类型、可空性、单位；如果来自 Room @Entity，还应写 `operations` 数组（每项包含 method 和 function 两个字段，来自 entities.json 里的同名字段）
- `rules`：换算公式、边界值、取整与格式规则，写成可照做的陈述句

契约取自 `facts/` 下的 entities.json / endpoints.json / stores.json 与证据切片，`scenarios[].contracts` 字段结构见
`references/spec-template.md`。场景没有可写的内容就省略该场景的 `contracts`，不要写空数组凑数。
底稿里仍然不许出现框架类型名和 file:line——那里写 `Fragment` 会让 coder 照着实现一个 Fragment。
行为起草先读 entry candidates、operation_candidates、response_spans 和证据断言，按 operation_reviews 的场景与步骤归属展开真实行为。
contracts 只补充实现事实，不替代触发、状态转换、界面内容、异常处理和边界行为。
证据支持的语义类别不是固定八类清单；每个类别都要在对应 coverage.behaviors 链接上写 operation_id、category、claim_token，并让它指向包含该原文行为的步骤。
真实 response_spans 的 callback、promise、complete、response-interceptor 分别归入 ui-result、ui-result、reset、state-transition；缺少 category/assertion_id 时按 response span 与断言 evidence_refs 的精确位置绑定，未识别角色或显式 category 记录 scoped unknown，非法 category 不得回退到真实角色映射。每个 response branch 独立审计；同一 assertion 绑定多个 branch 时，每个 specified link 必须带互不相同的精确 response_span/response_role，并满足对应证据与 scenario/steps 归属，真实重复或缺少身份的共享链接仍拒绝。entry-only 语义归属不需要伪造 operation candidate。

## 最后一步：自然融入

提交 draft 前，必须把每个场景 `contracts` 的事实自然改写进该场景的 `steps`，使最终 SPEC 只靠步骤就能表达实现事实：
- 事实写进消费它的那一步：请求事实进入发起请求的步骤；键名、默认值、枚举值进入读写持久化的步骤；
  字段名、类型、单位进入展示或计算的步骤；换算与边界规则进入做换算或判定的步骤。写完整句子，不要罗列成参数清单。
- 不改动既有步骤的数量与顺序：不得删除、合并、重排步骤，只能改写步骤文字；确有必要时只允许在场景末尾追加，既有步骤编号保持不变。
- 数据事实照抄源码拼写（URL、参数名、键名、枚举值、字段名）；不写类名与方法名，不写 file:line，不写赋值表达式，
  不写 dp/sp/px/dip 与颜色值（含单独出现的单位名）；视觉数值改写为业务描述（"档位为大号"）。字段名、参数名、键名是必须写的事实，不算源码符号。
- 共用事实在每个消费它的场景中各自写全，不得使用"同上""按场景一"等省略写法。
- 融入完成后，`steps` 中不得出现"实现契约""网络接口"之类的小标题或说明段落。
- 自检：逐条对照 `contracts`，确认 URL、方法、每个参数名、响应字段、每个键名、默认值、全部枚举值、每个字段名都在本场景步骤里出现；缺一条就补写。

## 场景与步骤编写规则

### 编写原则

最终 SPEC 必须遵守以下规则：

- 需求必须拆分为原子场景，原子场景组合构成一个需求。
- 每个原子场景只对应一个正常用例或一个边界/异常用例。
- 原子场景必须全面且不冗余。
- SPEC 必须包含需求语义描述、场景语义描述和场景流程描述。
- 场景流程描述必须包含该场景的触发操作序列与逻辑执行步骤。

以下各节说明如何落实这些原则。规则只约束最终 SPEC 正文；收集证据时仍保留源码符号、路径和 `file:line`。

### 证据优先展开

只展开源码实际实现且会影响用户可感知行为的分支。每个场景、步骤和结果都必须能追溯到源码证据。不要用同类产品通常具有的行为填补源码空白。

- 不要仅因同类软件通常具备某类行为，就在没有证据时增加超时、权限、重试或空状态场景。
- 固定文案、动态文案来源、数量、阈值、格式、保留策略和恢复行为都需要证据。不得编造固定错误文案，也不得用没有依据的字面值替代动态文案。
- 源码使用动态错误文案时，写明真实来源，例如：“展示服务端返回的错误文本。”
- 失败时不显示文字提示也是合法行为。只写实际可观察的结果，例如加载结束、保留旧内容或其他真实结果；例如：“请求结束后停止加载并保留旧内容，不显示额外提示。”
- 内部失败如果没有用户可感知的结果，就不应写成界面场景。不得为了覆盖某种失败类型而编造提示、跳转或状态变化。
- **「界面展示什么」的证据取自渲染分支，不取自状态赋值**。ViewModel 里给某个状态赋了值（如空列表时 `loadMoreState = PullToLoad`），只说明这个值存在，不说明它被画出来了。写「展示 / 显示 / 出现」这类步骤前，先找到该状态下实际渲染的界面代码（Compose 的 `when (state)` / `if` 分支、View 的 `visibility` 设置、Adapter 的 item 类型），确认那个分支读取了这个值并画出对应元素。分支里没有读取它，就不写成可见元素；需要记录时，写成不可见的状态事实（例如「加载更多状态重置为初始值」），不用「展示」。CoolMall 订单列表的实例：`BaseNetWorkListView` 的 `Empty` 分支只画 `EmptyData`，加载更多的底栏只在 `Success` 的列表内容里；SPEC 把空列表时的 `PullToLoad` 赋值写成「该页签底部展示可上拉加载更多的初始状态」，评审照此判 PARTIAL，修复后空页签底部多出「上拉加载更多」。

### 原子场景

不同的用户入口、前置条件、源码分支、可观察结果或副作用应拆成独立场景。只有界面或等价触发方式、前置条件、源码分支、可观察结果和副作用全部相同时才合并。

一个原子场景是最小的、可独立验证的用户可感知路径：

- 只对应一个正常用例或一个边界/异常用例，不能两者兼有，也不能是同一判断的两个分支；
- 只有一个触发序列；
- 只有一个可观察结果；
- 可以单独验证；引用同一路径可以，缺失前置条件不可以。

| 用例类型 | 含义 | 典型成员 |
|---|---|---|
| 正常 | 典型数据下的代表性成功路径 | 进入与首帧、数据就绪、主要交互 |
| 边界/异常 | 有效域的边缘 | 空、最小、最大、重复、冲突、拒绝、超时、中断 |

不要为了缩短 SPEC，把正常、空数据、失败、超时或恢复路径压缩成同一场景里的多个“如果”分支。每条路径仍需源码证据。同一数据就绪状态下连续的展示步骤可以保留在一个场景中。

- 同一触发加同一结果只保留一个场景。
- 字段或条目在来源、格式、可见性和空态行为上相同的，不拆成多个场景。
- 仅名词变化（“第一首歌” / “第二首歌”）属于数据，不是场景。
- 成功与失败混在一个场景，或出现两个互不相关的结果时，必须拆分。

### 场景展开的源码检查维度

起草前，沿下列每个维度检查页面源码的实际行为。这些维度用于发现已实现的分支，不是每个页面都必须包含的固定场景清单。只有源码实现且影响用户可感知行为的项目才展开。

| 维度 | 源码检查项 |
|---|---|
| 输入与提交 | 空输入、纯空白输入、首尾空白、合法输入、长度边界、超长输入、非法字符、清空、重复提交、快速连续提交 |
| 数据展示 | 无缓存、已有缓存、加载中、完整数据、字段缺失、空字段、数据源优先级、回退、条件隐藏、格式边界 |
| 网络请求 | 无网络、连接失败、连接或读取超时、服务或业务失败、空响应、畸形响应、字段缺失、源码实现的重试、旧内容策略 |
| 列表与分页 | 首次加载、空列表、恰好一页、多于一页、追加或替换、加载完成、分页失败、刷新与分页的关系 |
| 权限与服务 | 首次申请、允许、拒绝、永久拒绝、服务关闭、缓存或默认回退、系统设置及返回后的重新检查 |
| 浮层流程 | 打开、合法或非法确认、取消、返回关闭、重复打开、关闭后的宿主状态 |
| 本地读写 | 无记录、读取成功或失败、数据损坏、默认值、写入成功或失败、重新进入后的回读 |
| 生命周期 | 冷启动、重新进入、返回导航、页面重建、设置变化、退出时保存；详见「生命周期与失效通知轴」 |
| 重复操作 | 添加或取消、开关切换、重复点击、进行中再次触发、关联区域更新 |

### 场景流程与步骤编写

场景流程描述由触发操作序列和逻辑执行步骤组成：

- 触发操作序列写明到达该用例的页面、控件、手势、弹窗操作或生命周期事件。
- 逻辑执行步骤写明校验顺序、分支判断、业务层面的数据操作、状态变化、反馈和导航。
- 每一步只写一个动作或一个观察结果。
- 保留校验顺序与短路顺序；先出现哪条提示属于用户可见行为。
- 提示与弹窗文案照抄界面文案（可本地化资源除外，见下文“可本地化文案与枚举”）。
- 只用业务词汇；类名与方法名按 `body-language.md` 改写；数据事实（URL、参数名、键名、字段名、枚举值）照抄源码拼写。
- 结尾落在可观察结果上，不追加总结或测试结论。

“前置条件 → 用户或系统触发 → 校验或处理 → 进行中状态 → 可观察结果 → 完成”只是可选的检查顺序，不是每个场景都必须填满的槽位。围绕场景实际经历的阶段组织步骤，不得为凑齐顺序增加无证据内容。

- 每一步表达一个可验证的动作、处理规则或可观察结果，不要把独立分支压缩到同一步。
- 写明行为主体、目标和结果，让评审人能判断谁在什么状态下对哪个对象做了什么，以及随后观察到什么。
- 写明有源码证据的固定文案、动态文案来源、数量、阈值、格式、单位和顺序。不得提供没有证据的值。
- 纯展示场景至少写明进入条件或数据状态、数据来源或推导方式，以及具体展示结果。
- 动态错误文案和静默失败在符合源码时都合法，并非每种错误都需要固定字面提示。
- 不得用“同上”“按场景一”“与场景二相同”等跨场景省略引用替代必要步骤。每个场景都必须独立写明自己的触发、处理和结果。
- 不得通过重复结论、机械拆句或堆砌含糊措辞凑字数。
- 接口、存储键和字段名写在消费它们的场景 `contracts` 里作为事实底稿，并在提交前自然融入该场景的步骤；共用事实在每个消费它的场景中重复写全。不要增加页面级 `contracts` 字段。
- 数据取值照抄源码拼写，但不得写赋值表达式：写成“字段 code 为 1001”，不写 `code=1001`。

不要额外引入每个场景至少两步或每一步至少 12 个汉字的限制。中文保留现有下限：每一步至少包含 8 个汉字，摘要至少包含 60 个汉字。完整、简洁的单步场景是合法的。

#### 自然融入：契约事实进入步骤

提交草稿前必须做一次融入：把该场景 `contracts` 的每条事实改写成消费它的那一步里的自然中文句子。这一步由起草模型完成，不是机械追加附录。

行为内容先从 entry candidates、`operation_candidates`、`response_spans` 和证据断言展开，并按 `operation_reviews` 的场景与步骤归属落笔。**contracts 只补充实现事实，不替代触发、状态转换、界面内容、异常处理和边界行为**。语义类别只来自证据，不是每页固定凑齐八类；证据支持的每个类别都要在对应 `coverage.behaviors` 链接上写 `operation_id`、`category`、`claim_token`，并指向包含该原文行为的步骤。
真实 `response_spans` 的 `callback`、`promise`、`complete`、`response-interceptor` 分别归入 `ui-result`、`ui-result`、`reset`、`state-transition`；没有 `category` / `assertion_id` 时，用 response span 与断言 `evidence_refs` 的精确位置匹配，未识别角色或显式 category 必须记录 scoped unknown，非法 category 不得回退到真实角色映射。每个 response branch 独立按其 scenario、steps、response span 归属审计，同一 `operation_id` / `category` 的一个分支不能替另一个分支交差；同一 assertion 绑定多个 branch 时，每个 specified link 必须带互不相同的精确 `response_span` / `response_role`，真实重复或缺少身份的共享链接仍拒绝。entry-only 语义归属不需要伪造 operation candidate，但只有带证据的 entry assertion 才能拥有该评审。合法 unknown / waiver 按原处置保持部分或豁免交付，不能再报 `semantic-category-missing`。

- 请求事实进入发起请求的步骤；键名、默认值、枚举值进入读写持久化的步骤；字段名、类型、单位进入展示或计算的步骤；换算与边界规则进入做换算或判定的步骤。
- **不改动既有步骤的数量与顺序**：不得删除、合并、重排步骤，只能改写步骤文字；确有必要时只允许在场景末尾追加，既有步骤编号保持不变（`coverage.behaviors[].steps` 依赖该顺序）。
- 数据事实照抄源码拼写；不写类名与方法名、`file:line`、赋值表达式、`dp`/`sp`/`px`/`dip`（含单独出现的单位名）与颜色值；契约要求照抄的字段名、参数名、键名是正文必须写的事实，不算源码符号；视觉数值改写为业务描述（“档位为大号”）。
- 不得写成小标题或说明段落，不得使用“同上”“按场景一”。
- 自检：逐条对照 `contracts`，确认 URL、方法、每个参数名、响应字段、每个键名、默认值、全部枚举值、每个字段名都在本场景步骤里出现。

**跨边界的实现事实**：方法或服务与方法、URL 或服务端点、请求头或 metadata、字段名、协议命令、键名这些实现事实先写进消费它的场景 `contracts`，再融入同场景步骤，与由此产生的可观察行为写在一起。

| 边界 | 步骤里必须写全的事实 | 融入位置 |
|---|---|---|
| HTTP / gRPC | HTTP 方法或 gRPC 服务与方法、URL 或服务端点、请求头或 metadata、查询/路径/请求体或消息字段、响应字段、超时 | 发起请求的那一步 |
| 私有协议 / socket / WebSocket | 方向、握手与子协议、头/版本/命令/长度、帧结构与字段顺序、编码、校验 | 组帧、发送或解码的那一步 |
| 持久化 | 键、类型、默认值、全部取值、字段 | 读写持久化的那一步 |
| 回调 / 观察者 / 事件 | 注册、触发条件、载荷字段、顺序与时序 | 触发与刷新的那一步 |

**可本地化文案与枚举**：文案或枚举标签来自可本地化资源（`strings.xml` / `plurals` / `string-array`、UniApp `i18n/*.js` 等，且未标 `translatable="false"`）时，正文仍要写出可断言文本：给出逻辑名并逐个语言列出取值，如“显示本地化文案 `confirm_text`（zh：`确定` / en：`OK`）”，实际显示哪一个由当前界面语言决定；不得只写 `default` 或任一语言列，也不得只写“按当前界面语言显示对应文案”而省掉各语言取值。枚举只固定语言无关的取值，标签同样按语言列出。资源映射写进该场景步骤，如“确认文案的逻辑名为 confirm_text，zh 为确定、en 为 OK；Android 取 strings.xml 的 confirm_text，鸿蒙侧按同一逻辑名落到 string.json，资源名不得假定与 Android 相同”。只有 `translatable="false"` 的资源可照抄字面值；非资源硬编码字面量仍照抄。

**流程反模式**：

| 反模式 | 改写 |
|---|---|
| “调用接口获取数据” | 把方法、URL、参数名与取值来源融入发起请求的那一步，结果写在下一步 |
| “进行校验” | 按顺序列出每项校验及其失败结果 |
| “更新界面” | 写明更新的区域和使用的格式 |
| “处理成功和失败” | 拆成两个原子场景 |
| “弹出提示” | 照抄提示文案 |
| 没有触发的步骤 | 把触发操作序列补为第 1 步 |
| 末尾追加“网络接口/本地持久化”小节 | 删掉小节，把内容改写进消费它的步骤 |

### 数据变更的影响范围

场景涉及数据的增删改查、状态同步或数据同步时，必须逐个列全所有受影响的数据，不能只写触发变更的那一处，也不能写“相关数据同步更新”“其他位置相应变化”这类笼统表述。

例如“点击收藏后更新全局状态并同步刷新相关页面”不合格，应写明：详情页收藏标识变为已收藏、收藏数据源新增该歌曲并置顶（列表已打开时追加）、收藏数量加一、播放页收藏标识同步；取消收藏时各项反向。收藏字段与缓存键属于实现事实，写进 `contracts.entities` / `contracts.stores` 并合入对应步骤，不能只写“更新相关数据”。

- 起草时沿源码列出影响清单：本次操作写入、删除、更新、重算或同步的每一项数据，包括持久化记录及其聚合值、缓存、内存或全局状态、列表与计数、关联页面或组件展示的数据、写入后回读的数据。
- 每一项都写明：是哪一项数据、在哪个场景的哪一步、由什么触发、从什么变成什么（新增、删除、修改、清空、重算或保持不变）。
- 用户能看到的变化写进场景步骤；持久化记录、缓存键、内存或全局状态字段先写进 `contracts.entities` / `contracts.stores`，再把键名、字段名、类型与默认值合入步骤——G2 会要求这些事实出现在步骤里。
- 影响清单里的每一项都必须在最终 SPEC 的场景步骤中有对应落点；一处操作联动多处可见数据时逐项展开，不合并成一句。
- 跨页面联动只写数据层结果（如“收藏数据源新增该歌曲”），目标页面的展示由目标页面自己的 SPEC 负责；本 SPEC 的实现不得修改其他页面的代码。
- 影响范围以源码为准：源码体现的联动不得遗漏，源码未体现的联动不得编造。
- 写操作完成后的生效时点逐项写明：哪些表面当场刷新，哪些等目标页下次可见才重读；未打开的页面不写“立即刷新”。

### 生命周期与失效通知轴

对每个页面按四类触发逐类对照源码检查，每类回答三问：重读什么、谁被通知、证据在哪。静态发现把命中的钩子登记为 `trigger.kind` 为 `lifecycle-signal` 的候选，候选只定位行号，不判定语义；未扫到的钩子仍按本节自查。

| 触发类 | 检查问题 |
|---|---|
| 进入 | 首次进入读什么；重进时哪些回读持久化、哪些重新请求、哪些沿用旧值 |
| 返回导航 | 从下级页面或弹窗返回后哪些区域重读；哪些保持旧值 |
| 切换页签 | 页签重新选中未销毁重建时哪些数据重读；选中态不变时刷新信号是否仍发出 |
| 写操作完成 | 写操作后哪些表面立即刷新；哪些等下次可见才重读 |

安卓检索线索（对应语义即候选 claim_token 词表）：

| 检索线索 | 对应语义 |
|---|---|
| 页面或视图模型里 `onResume` / `onStart` 的空参重载，Compose 的 `LifecycleResumeEffect` / `LifecycleEventEffect` | 重新可见时重读 |
| `LifecycleEventObserver` / `DefaultLifecycleObserver` / `addObserver` / `onStateChanged` | 生命周期联动 |
| `observeRefreshState` 的调用点、`RefreshResult` 的构造与 `is` 判断 | 刷新结果通知 |
| `LiveData` / `StateFlow` / `SharedFlow` 的注册与收集，`collectAsStateWithLifecycle` / `WhileSubscribed` | 可见期间订阅 |
| 全局模式设置调用 | 全局模式生效 |

lifecycle-signal 候选逐个复核后三选一：有用户可感知行为 → 写成断言（outcomes 落可观察结果）并链接场景，归哪类触发按导航结构与源码判断；确认没有 → 合法豁免（no-user-observable）附源码证据；证据不足 → 记 unknown，页面保持 partial。未处置的候选保持 pending，不得跳过复核直接交付。

时点措辞照源码：当场生效写“立即刷新”；下次可见才重读写“返回时重新读取”“下次进入时重新读取”，不得混用。轴场景的触发序列从对应时点事件写起，最后一步落在可断言的可观察结果上。

### 网络请求的请求体与响应结构

场景涉及网络请求时，请求体必须在 `contracts.endpoints` 中写到键一级，不能只写“调用接口”或只给 URL；返回结果也应尽量写到键一级。契约是事实底稿：请求方法、完整 URL、每个参数名和每个响应字段都要以自然语句合入消费它的请求步骤（见 `spec-template.md` 1.4）。

- 请求体的每个键写明键名、类型、是否必填、默认值（缺省取值）、嵌套结构和取值来源（界面输入、本地存储、上一次响应或固定值）；查询参数、路径参数和请求头同样逐项列出，并用 `in` 标明归属。
- **逐字段写明是否上线发送**：每个参数标明必传或非必传；非必传的在其 `note` 里写明发送规则——什么情况下不发送（未选择、为空、等于默认值、开关关闭等），或该字段始终发送（取默认值）。原平台序列化会省略默认值、空串或空数组时，写成“该字段等于默认值时请求体中不出现”；不得用“没有则为空”“缺省传空”概括，也不得把默认值当空值发出——接收端可能把出现的字段当作筛选条件；字段确实始终发送时写“始终发送（取默认值）”，不要为满足格式编造省略条件。鸿蒙侧沿用同一发送语义。
- 只使用 `spec-template.md` 列出的键：默认值与取值来源写进该参数的 `default` 和 `source`，嵌套键写成路径（如 `data.list[].id`）填 `name`；其他额外键无法进入步骤，会被 G2 拒绝。
- 请求体为对象或数组时写清层级与每个子键，不得写“其他字段”“等”或只给一个示例值。
- 返回结果尽量在 `response_fields` 中逐个列出字段路径（如 `current_temperature`、`hourly.temperatures[]`），只写字段名或路径；外层封装（如 code/data/message）、类型、可空性以及字段缺失或为缺省值时的处理写进该接口的 `note` 并合入步骤，不要塞进 `response_fields` 的元素里——G2 要求元素与步骤逐字一致。
- 键名、默认值和固定值以源码为准：SPEC 未写明时读源码中构造请求与解析响应的位置补齐，不得猜测，也不得省略有默认值的键。

G2 逐字校验方法、URL、参数名、参数默认值、取值来源和响应字段：契约里写了而步骤没出现会直接失败。外层封装、类型、可空性与缺失处理不在校验范围内，同样必须写进步骤，不能只留在 `contracts` 里。

### 正文平台中立

只约束最终 SPEC 正文。检验标准：读者不打开源码工程也能据此写出鸿蒙代码；任何需要 Android 或 UniApp 实现知识、或照搬进鸿蒙会出错的内容，都不能出现。

需要保留在正文的产品语义：业务概念与规则、判断顺序、提示文案、数量与阈值、默认值、排序规则、取值格式与单位、用户可见名称、刷新时机，以及事件顺序中用户可感知的部分。

需要写进步骤的实现事实：HTTP/gRPC 端点与字段、请求头或 metadata、持久化键及其迁移语义、协议命令/版本/事务、帧结构、编码、字段顺序与字节序、回调载荷、文件角色。它们先作为 `contracts` 底稿，再融入同场景步骤，不另设区段。

需要丢弃的视觉与布局值：尺寸、`dp`/`sp`/`px`、坐标、内外边距、对齐、层级、间距、圆角、字体、颜色、背景、阴影、图标资源。源码里的方位词（“右侧”“上方”“同一行”“堆叠”）不转述，改写结果（“整行不再显示”，而不是“该行高度变为 0”）。

动效时长是例外：用中性单位写确切时长（“0.35 秒”，而不是“约半秒”），并写并发动画的先后顺序；不写位移、曲线名称、资源和属性名；弹簧或速度动画只写手感，不编造时长。

| 禁止出现在正文的 Android / UniApp 内容 | 改写为 |
|---|---|
| 异常类名（`SecurityException`、`IllegalStateException`） | 用户可见后果：提示、弹窗未关闭、操作无效果 |
| 平台常量与资源 id（`PERMISSION_GRANTED`、bundle key、`R.string.*`） | 解析后的文案或具体值（多语言资源写出逻辑名与各语言取值） |
| 平台类型（`Bundle`、`IBinder`、`Intent`、`Context`、`Cursor`、`LiveData`、`Parcelable`） | 删除，或改写成产品概念（歌单、歌曲） |
| 框架组件与 API（`Activity`、`Fragment`、`RecyclerView`、`ViewModel`、`SharedPreferences`、`PackageManager`） | 用户看到的界面（页面、弹窗、列表、开关、菜单）或中立能力 |
| SQLite/Room/DAO、裸 SQL、查询构造器 | 持久化记录及其产品级字段 |
| 网络客户端类名（OkHttp、Retrofit、Volley、gRPC stub） | 网络能力加业务协议 |
| 文件 API 与绝对路径（`/data/data/...`） | 逻辑文件角色、命名规则、读/写/移动/删除行为 |
| UniApp/Vue API（`uni.navigateTo`、`onShow`、`ref`、`reactive`、`pages.json`、`.vue`） | 用户可见的导航、生命周期结果、状态变化、页面、控件或持久化行为 |
| 权限字符串（`android.permission.*`） | 能力名称（位置权限）及申请时机 |
| 从源码照抄的日志文本与异常消息 | 删除；日志对用户不可见 |
| AIDL/Binder 机制（`AIDL`、`Binder`、`oneway`、`Stub`、`linkToDeath`） | 行为词（实时刷新、异步回调、跨进程调用） |
| Binder 事务码、Parcel/Bundle/Intent extra 字段顺序 | 删除；承载细节，不是业务协议 |
| 版本分支（`Build.VERSION.SDK_INT >= Q`） | 与用户无关则删除；有关则把差异写成场景 |
| 线程/Handler/Looper/协程/线程池机制 | 只写可观察的顺序、并发或时序要求 |
| 埋点 API 名称 | “上报事件：<事件名>，字段 <字段名> 为 <值>”，名称与取值以源码为准 |

### 禁止模糊表述

SPEC 是供再实现的契约：无法落成代码或测试断言的表述都是缺陷。

| 禁止写法 | 改写 |
|---|---|
| 提示相应提示信息 / 给出提示 | 弹出 toast “已添加到歌单”（照抄界面文案） |
| 名称过长时提示用户 | 裁剪后名称长度大于 100 个字符时，弹出 toast “歌单名称过长” |
| 若干 / 一定数量 / 较大 / 较长时间 | 100 个字符 / 500 毫秒 / 最多 20 条 |
| 按一定规则排序 | 按添加到歌单时间倒序排序 |
| 做相应处理 / 执行必要的校验 | 依次校验：裁剪首尾空白 → 判空 → 判长度不超过 100 |
| 存储到本地 | 写入歌单持久化存储，页面重进后仍生效 |
| 默认值合适即可 | 开关默认关闭；条目每页最多 20 条 |
| 页面刷新 | 歌单列表页、歌单详情页、歌单选择弹窗中的歌曲数目实时刷新 |
| 调用云端接口 / 请求网络 | `POST https://...`，请求体字段为 `...`，根据响应字段 `code` 决定下一步；gRPC 写服务与方法、消息字段；私有协议写命令/版本/载荷字段 |
| 发送数据 | 方向、帧/消息字段、command/version、长度、载荷、字段顺序、编码 |
| 返回数据 / 返回结果 | 返回结构、字段类型与语义、分支条件 |
| 回调通知 | 注册、触发条件、callback 字段、是否重复、顺序与时序、注销后的行为 |
| 按格式编码 | JSON / 字段顺序 / UTF-8 / 小端 / 校验和等源码事实 |
| 读写文件 | 逻辑文件角色、命名规则、操作时点、失败行为 |
| 删除缓存文件 | 删除封面缓存文件 `<歌曲id>.jpg`（应用本地缓存目录，按条目 id 命名） |
| 上报事件 / 埋点 | “上报事件：<事件名>，<字段>=<值>”，与源码一致 |
| 记录日志 | “记录日志：<tag>，<level>：<message>”，仅在源码实际记录时 |
| 可能 / 一般 / 通常 / 建议 | 确定行为 |
| 平台决定 / 按实现 | 源码可证明的业务定义；无证据则记录缺口 |

另外禁止：

- **失败术语**：返回错误码 / 返回 -1 / 抛出异常 / 接口返回 / 入参 / 返回值 → 用户可见结果或具体传递行为；没有可见结果的失败不写入界面场景。
- **开放枚举**：等 / 之类 / 若干 / 多个 → 列全每个值或写确切数量。
- **布局与视觉值**；上文动效时长是唯一的时序值例外。
- **编造精度**：证据中没有的数字、默认值、上限或枚举值都算编造；源码未固定的，不写该值。
- **不可支撑的句子**：每句（含标题）都必须可支撑；标题限定不能与本场景步骤的弱化表述矛盾。

### 行为断言与覆盖链接

静态发现会给出行为断言和发现未知项。每个断言都必须有且只有一条处置，并在草稿的 `coverage.behaviors` 中用显式链接说明它在哪个场景的哪些步骤里被覆盖。

- `specified` 链接必须指向本稿内存在的、从 1 开始计数的 `scenario` 与 `steps`；只写关键词或只列断言都不算覆盖。
- 断言的前置条件属于导航门禁时，链接场景的步骤必须写出该门禁的用户可感知表述：满足时去向哪里，未满足时看到什么提示或被带到哪里。若页面进入本身已要求同一状态（`required_state` 或拦截器），进入场景已经覆盖，动作场景不必重复。审计按门禁轴词做机械校验，缺失即硬失败；满足与未满足两个分支是否都写全，仍由语义复核判断。
- `unknown` 链接必须引用与同一断言直接相关的未解决未知项；不能借用页面上无关的未知项，也不能在证据已经足够时用未知项逃避编写。
- `waived` 只在有结构化理由和证据时合法：`duplicate-assertion` 必须指向计划选定的、已评审的规范断言；`no-user-observable` 与 `out-of-scope` 需要当前证据，后者只接受 `external-surface` 或 `explicitly-excluded-source`，且草稿必须与 planned 中的范围规则完全一致。
- `refuted` 是“已确认没有用户可感知结果”的终局结论，只能支持 `no-user-observable`；`insufficient` 是“证据不足以判定触发、前置条件、结果或副作用”的终局结论，只能支持带相关未知项的 `unknown`。两者不能互相替代，也不能当作通过。
- 源码未读、源码已变、证据过期、构造不受支持或评审未完成都属于未解决的盲区。没有新证据时，不得把这些未知项改写成 `specified`；过期证据需要重新发现，评审未完成只能让结果保持部分交付。
- `coverage.behaviors` 与 `discovery_digest` 只用于行为证据审计，不会渲染进 SPEC 正文。部分交付是生成侧状态，不得写进场景正文、`specs.json` 或下游 coder 指令。

### 提交前检查清单

提交前确认以下各项：

- 已检查每个 UTG 交互对应的相关源码分支，而不是只写正常路径。
- 已按「生命周期与失效通知轴」对四类触发逐类对照源码检查，lifecycle-signal 候选都有终态处置。
- 每条已发现的异常路径都有明确处置：独立场景、同一路径中的步骤，或确认它没有用户可感知行为。
- 已检查列表和复杂展示区域的空数据与部分数据。
- 每个「展示 / 显示 / 出现」步骤都能对到该状态下实际渲染它的界面分支（`文件:行号`），不是只对到 ViewModel 的状态赋值；空态、错误态、加载态下尤其逐条核对，这些分支通常只画一个占位组件。
- 已检查异步操作的进行中、成功以及源码实现的失败状态。
- 已检查持久化操作的写入结果和回读行为。
- 涉及增删改查、状态同步或数据同步的场景，已逐项列出所有受影响的数据及其变化，没有“相关数据同步变化”之类的笼统表述。
- 涉及网络请求的场景已在 `contracts.endpoints` 写全请求体的每个键名、类型、必传或非必传、默认值、取值来源与发送规则（非必传字段在什么情况下不出现，或始终按默认值发送），并尽量写清返回结果的结构，且这些事实已合入请求步骤。
- 没有用“其他错误统一处理”之类的含糊措辞替代具体分支。
- 每个场景都能独立阅读，没有跨场景省略引用，也没有为填补空白而增加无证据的文案、分支、阈值或结果。
- 每个场景只对应一个正常用例或一个边界/异常用例，没有把成功与失败混在一起。
- 每个场景的流程都从触发操作序列开始，以可观察结果结束。
- 正文没有残留源码符号、框架类型、资源、包名、路径或承载细节。
- 没有禁用措辞；数量用数字；枚举完整；提示文案照抄（可本地化资源写出逻辑名与各语言取值，非资源字面量照抄）。
- 跨边界的数据传递使用具体步骤写法。
- 校验与短路顺序与源码一致。

## 心跳命令

在工作过程中，使用 `node scripts/dispatch.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages beat g01-vpapp --token 6b66a3` 报告进度。

## 提交命令与锁竞争

后置审计（第 11 步）通过后立即 submit，不要等待或继续做无关工作。discovery / pre-audit / post-review 缺任何一份时 submit 会以 `Audit incomplete` 拒绝，补齐后用同一 attempt 再提交：
`node scripts/submit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages g01-vpapp --token 6b66a3 --draft <draft.json>`。
start、beat、submit 如遇 `ledger busy`，最多尝试三次（含首次），采用 50ms、100ms 的有界退避。
`ledger busy` 不是任务失败，而是短暂锁竞争；三次仍繁忙时停止重试并报告编排者，不要把它记为任务失败。


## 本轮宿主约束
Use scripts relative to /Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC/skills/a2h-page-specgen. Only own this group attempt discovery/drafts/post-review and native start/beat/submit paths. You are not alone; never revert others. Do not spawn subagents. Tools, Android source and frozen UTG snapshot are read only. Do not modify any tool or its instructions. Preserve actual VP-only app behavior and actual1210 public API catalog. MainActivity/ApiActivity actual code resides vpapp/src/main/kotlin/Activities.kt, not only manifest; follow Catalog/Runtime/BenchBindings into real openid4vp public implementation chain. API metadata is not execution. Include genuine serializer roundtrip, object references, network/config/request/response/DCQL behavior when source evidence associates it with tested API execution; do not silently reduce to metadata display or fixed responses. The new UI already has an uninstalled ApiExecutionPort and reports failure honestly; this is not evidence original source lacks business behavior. Acceptance artifacts from this run at .hometrans/work/verify.report.md document UI-only tests, not protocol success. G4 must restate source page, target page and trigger association in actual scenario links. Submit immediately through native CLI after audits; no hand-written specs.json or state. Return a compact native result and evidence paths.


## Native retry attempt 2
Prior failure_reason (verbatim):
G4: edge activity:MainActivity → activity:ApiActivity in scenario 6: step navigates to a different destination; G4: interaction 输入搜索 not found in page record; G2: scenario 39 的契约事实未融入步骤：endpoints/source: 实际加密
Watchdog has natively appended retry and claim generated attempt2/token6b66a3. Run start with current token first; all discovery/pre/post/drafts/submit must belong to attempt2. Preserve attempt1 evidence; do not edit its artifacts, immutable evidence, plan or ledger manually. Reuse source understanding, but re-read current evidence and establish all required current-attempt audit artifacts honestly. Fix only demonstrated authoring defects; do not invent interaction tokens or page destinations to satisfy a gate. If a runtime fatal/lock/conflict/human blocker occurs, stop and report according to the skill.
