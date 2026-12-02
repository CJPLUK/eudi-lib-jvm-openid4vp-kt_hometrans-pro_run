# 目录搜索 Spec编码设计

## 相关 UI

### UI 操作序列


### 相关 UI 及文件路径

| 相关 UI | 相关UI语义表述 | 文件路径 |
|---|---|---|
| MainPage | 展示目录标题、说明、搜索、总数与筛选结果，点击条目携带编号进入调用详情。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/pages/MainPage.ets |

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
| ApiCall | 定义调用编号、标题、签名、来源、参数及类型元数据和执行、取消接口；当前延后执行器明确拒绝调用，尚未接入真实协议业务。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/ApiCall.ets |
| Catalog | 按原始分片顺序合并全部 1210 项调用元数据，并按编号查找单个调用；本文件不执行协议。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/Catalog.ets |

## 相关逻辑

### 相关逻辑模块及文件路径

| 逻辑模块名字 | 模块语义描述 | 逻辑文件名字 | 文件语义描述 | 文件路径 |
|---|---|---|---|---|
| viewmodel | 管理目录筛选、偏好保存与调用详情的输入、状态、超时和结果交付。 | MainViewModel.ets | 从 catalog 偏好命名空间读取 search_query，按标题或编号忽略大小写过滤目录，更新数量并保存搜索条件。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets |
| model | 保存完整调用元数据及执行接口定义，供目录检索和详情装配使用。 | Catalog.ets | 按原始分片顺序合并全部 1210 项调用元数据，并按编号查找单个调用；本文件不执行协议。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/Catalog.ets |
