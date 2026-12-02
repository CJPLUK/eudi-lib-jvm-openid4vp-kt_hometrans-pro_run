## 模块结构

```text
./
├── ApiViewModel.ets
└── MainViewModel.ets
```

## 文件语义

| 文件路径 | 文件功能 |
|---|---|
| ./ApiViewModel.ets | 按编号装载调用元数据并生成参数样本，管理输入、运行状态、输出、失败和 30 秒超时；页面离开时取消所注入执行器并阻止过期结果写回。 |
| ./MainViewModel.ets | 从 catalog 偏好命名空间读取 search_query，按标题或编号忽略大小写过滤目录，更新数量并保存搜索条件。 |
