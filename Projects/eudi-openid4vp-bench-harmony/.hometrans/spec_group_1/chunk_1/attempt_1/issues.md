# 编码阻塞

type: missing_proof
unitId: chunk:g1c1

## 原始输入与检查

- SPEC 为 chunk_1_spec.md，so-1 的场景一至五。
- inspect_spec_design_inputs.mjs 退出码 0。
- 原生设计输出已写入 SPEC_DESIGN_G1_c1.md；move_spec_technical_reference.mjs 返回 technical_reference=absent / moved=false；validate_spec_design_output.mjs 返回 ok=true、has_issues=false。
- 工作树源码只读 HomeGraph 查询与定向源码读取确认：products/bench/src/main/ets/pages/Index.ets:1–23 是模板首页，唯一控件为 Hello World 文本，点击后改为 Welcome。没有目录列表、搜索输入、匹配计数或 API 详情导航。
- 对 products/bench/src/main/ets/pages 与 features/apiworkbench/src/main/ets 的 Catalog、Search、TextInput、api_id、apiId、ViewModel 定向查询没有匹配。
- 现有页面的模块语义文档同样明确为模板入口、尚未承载 API 工作台。

## 无法诚实闭合的路径

本次派发明确限定“behavioral logic and navigation wiring, not ArkUI page layouts”，并要求所有 Index.ets 为父代理处理的 wiring-only 共享注册面。现有页面没有可连接的搜索、计数或条目控件；调用详情页也不存在。仅新增目录模型/筛选 ViewModel 会留下没有页面消费的终点，不能实现 SPEC 中用户可见的步骤，也不能把 wiring 请求当作已经实现的新页面内容。

完整闭合需要原界面转换链交付目录页与详情页，或由有权的后续任务明确承担这些 ArkUI 页面；本 chunk 不通过改写 SPEC、伪造控件、生成流程范围外页面或把纯模型代码报作完成来消除此缺口。

## 场景自检

| 场景 | 自检是否通过 | 不通过原因 |
|---|---|---|
| so-1 场景一 | 否 | 当前没有目录页的标题、说明、真实条目按钮、搜索控件与统计展示链。 |
| so-1 场景二 | 否 | 当前没有输入事件及匹配条目展示链，纯筛选方法不能产生要求的可见结果。 |
| so-1 场景三 | 否 | 当前没有列表或计数绑定，不能验证无匹配状态的可见结果。 |
| so-1 场景四 | 否 | 当前没有搜索框清空及目录刷新链。 |
| so-1 场景五 | 否 | 当前没有目录条目按钮和调用详情页，api_id 路由没有真实目标。 |

| 涉及到的 mock | 是否已删除并替换 | 真实实现 |
|---|---|---|
| 无已转换业务 mock；实际为未迁移模板首页 | 不适用 | 未把模板或日志包装成真实工作台。 |

network-evidence: not-applicable（本 SPEC 明确首页不发起网络请求）。
没有代码变更，没有编译或安装依赖，没有创建提交，没有修改测试用例、状态、证据或门禁。设计文件是本次唯一设计产物，不代表实现或验收通过。

