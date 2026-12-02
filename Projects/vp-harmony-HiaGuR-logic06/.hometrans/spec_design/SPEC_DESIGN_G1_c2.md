# 真实公开调用与凭证协议执行 Spec编码设计

## 相关 UI

### UI 操作序列


### 相关 UI 及文件路径

| 相关 UI | 相关UI语义表述 | 文件路径 |
|---|---|---|
| ApiPage | 展示调用标题、签名、来源、参数、样本输入和运行按钮，绑定执行状态与输出，并在页面退出时释放所属调用。 | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/pages/ApiPage.ets |
| ApiRoutePage | 从产品路由读取 api_id，装配共享库调用详情页面及返回回调；当前注入延后执行器，真实业务尚待后续阶段接入。 | /vp-harmony-HiaGuR-logic06/products/apitest/src/main/ets/pages/ApiPage.ets |

## 相关数据

### 数据库表

不涉及

### Preferences 相关键

不涉及

### 相关数据实体及文件路径

| 数据实体 | 数据实体语义表述 | 文件路径 |
|---|---|---|
| ApiCall | 定义调用编号、标题、签名、来源、参数及类型元数据和执行、取消接口；当前延后执行器明确拒绝调用，尚未接入真实协议业务。 | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/model/ApiCall.ets |

## 相关逻辑

### 相关逻辑模块及文件路径

| 逻辑模块名字 | 模块语义描述 | 逻辑文件名字 | 文件语义描述 | 文件路径 |
|---|---|---|---|---|
| viewmodel | 管理目录筛选、偏好保存与调用详情的输入、状态、超时和结果交付。 | ApiViewModel.ets | 按编号装载调用元数据并生成参数样本，管理输入、运行状态、输出、失败和 30 秒超时；页面离开时取消所注入执行器并阻止过期结果写回。 | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets |
| model | 保存完整调用元数据及执行、取消接口定义，供目录检索和详情装配使用；当前延后执行器明确拒绝调用，真实公开协议实现尚未接入。 | ApiCall.ets | 定义调用编号、标题、签名、来源、参数及类型元数据和执行、取消接口；当前延后执行器明确拒绝调用，尚未接入真实协议业务。 | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/model/ApiCall.ets |
