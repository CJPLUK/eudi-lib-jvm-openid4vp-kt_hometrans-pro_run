# ApiDetailView Spec编码设计

## 相关 UI

### UI 操作序列


### 相关 UI 及文件路径

| 相关 UI | 相关UI语义表述 | 文件路径 |
|---|---|---|
| ApiDetailView | 展示真实 API 描述、参数、JSON 编辑区、运行按钮和结果，连接详情状态模型并在退出时取消调用。 | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/pages/ApiPage.ets |

## 相关数据

### 数据库表

不涉及

### Preferences 相关键

不涉及

### 相关数据实体及文件路径

| 数据实体 | 数据实体语义表述 | 文件路径 |
|---|---|---|
| ApiCatalogModel | 保存本轮 APK 的全部 1210 项公开 API 编号、标题、签名、源码位置与参数描述。 | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets |

## 相关逻辑

### 相关逻辑模块及文件路径

| 逻辑模块名字 | 模块语义描述 | 逻辑文件名字 | 文件语义描述 | 文件路径 |
|---|---|---|---|---|
| viewmodel | 管理查询文本、当前 API、运行中状态和可观察结果；通过状态管理 V2 将用户动作转换为执行调用，结束后恢复按钮可用状态。 | ApiViewModel.ets | 定义详情描述和执行端口，生成 JSON 初值，管理运行状态、三十秒超时、取消和错误；执行器未安装时明确报错。 | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets |
