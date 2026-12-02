# 公开API目录与搜索 Spec编码设计

## 相关 UI

### UI 操作序列


### 相关 UI 及文件路径

| 相关 UI | 相关UI语义表述 | 文件路径 |
|---|---|---|
| MainCatalogView | 展示目录、检索框、计数与 API 按钮，输入时筛选并复位滚动，点击传递原始 API 编号进入详情。 | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/pages/MainPage.ets |
| MainPage | 挂载工作台目录视图，提供产品页面入口。 | /vp-harmony-HiaGuR-r02/products/vpworkbench/src/main/ets/pages/MainPage.ets |

## 相关数据

### 数据库表

不涉及

### Preferences 相关键

| 文件 | key | 类型 |
|---|---|---|
| catalog | search_query | String |

### 相关数据实体及文件路径

| 数据实体 | 数据实体语义表述 | 文件路径 |
|---|---|---|
| ApiCatalogModel | 保存本轮 APK 的全部 1210 项公开 API 编号、标题、签名、源码位置与参数描述。 | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets |

## 相关逻辑

### 相关逻辑模块及文件路径

| 逻辑模块名字 | 模块语义描述 | 逻辑文件名字 | 文件语义描述 | 文件路径 |
|---|---|---|---|---|
| MainViewModel | 管理查询文本、当前 API、运行中状态和可观察结果；通过状态管理 V2 将用户动作转换为执行调用，结束后恢复按钮可用状态。 | MainViewModel.ets | 对标题与 API 编号执行大小写不敏感过滤，并在 catalog Preferences 中串行保存和恢复 search_query。 | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/viewmodel/MainViewModel.ets |
