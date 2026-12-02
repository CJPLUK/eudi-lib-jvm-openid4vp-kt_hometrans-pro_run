# 真实公开调用与凭证协议执行 Spec编码设计

## 相关 UI

### UI 操作序列


### 相关 UI 及文件路径

| 相关 UI | 相关UI语义表述 | 文件路径 |
|---|---|---|
| ApiPage | 展示调用标题、签名、来源、参数、样本输入和运行按钮，绑定执行状态与输出，并在页面退出时释放所属调用。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/pages/ApiPage.ets |

## 相关数据

### 数据库表

不涉及

### Preferences 相关键

不涉及

### 相关数据实体及文件路径

| 数据实体 | 数据实体语义表述 | 文件路径 |
|---|---|---|
| ApiCall | 定义调用编号、标题、签名、来源、参数及类型元数据和执行、取消接口；当前延后执行器明确拒绝调用，尚未接入真实协议业务。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/ApiCall.ets |

## 相关逻辑

### 相关逻辑模块及文件路径

| 逻辑模块名字 | 模块语义描述 | 逻辑文件名字 | 文件语义描述 | 文件路径 |
|---|---|---|---|---|
| invocation | 点击运行后解析 JSON，按目录登记的静态类型绑定调用真实协议公开 API；支持构造参数默认值、具体类型、回调和已有对象引用，最多 30 秒异步执行后显示返回值或实际异常；序列化器支持编码与往返结果。 | ApiViewModel.ets | 按编号装载调用元数据并生成参数样本，管理输入、运行状态、输出、失败和 30 秒超时；页面离开时取消所注入执行器并阻止过期结果写回。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets |
| invocation | 点击运行后解析 JSON，按目录登记的静态类型绑定调用真实协议公开 API；支持构造参数默认值、具体类型、回调和已有对象引用，最多 30 秒异步执行后显示返回值或实际异常；序列化器支持编码与往返结果。 | ApiCall.ets | 定义调用编号、标题、签名、来源、参数及类型元数据和执行、取消接口；当前延后执行器明确拒绝调用，尚未接入真实协议业务。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/ApiCall.ets |
| catalog | 进入目录后展示全部公开可调用项及准确编号、签名和源码信息；按类型、方法与编号过滤，显示总数和当前数量，点击携带 api_id 打开对应调用详情。 | Catalog.ets | 按原始分片顺序合并全部 1210 项调用元数据，并按编号查找单个调用；本文件不执行协议。 | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/Catalog.ets |
