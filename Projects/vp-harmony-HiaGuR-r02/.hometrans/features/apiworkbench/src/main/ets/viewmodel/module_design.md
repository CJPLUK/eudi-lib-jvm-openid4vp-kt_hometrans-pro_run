## 模块结构

```text
./
├── ApiViewModel.ets
└── MainViewModel.ets
```

## 文件语义

| 文件路径 | 文件功能 |
|---|---|
| ./ApiViewModel.ets | 定义详情描述和执行端口，生成 JSON 初值，管理运行状态、三十秒超时、取消和错误；执行器未安装时明确报错。 |
| ./MainViewModel.ets | 对标题与 API 编号执行大小写不敏感过滤，并在 catalog Preferences 中串行保存和恢复 search_query。 |
