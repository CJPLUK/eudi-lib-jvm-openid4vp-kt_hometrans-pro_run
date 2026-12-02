## 模块结构

```text
./
├── BuildProfile.ets
├── Index.ets
└── src/
    └── main/
        └── ets/
            ├── model/
            ├── pages/
            └── viewmodel/
```

## 文件语义

| 文件路径 | 文件功能 |
|---|---|
| ./BuildProfile.ets | 导出 HAR 版本、构建模式、调试标记与目标名称等构建常量。 |
| ./Index.ets | 导出目录和详情视图、目录模型、参数描述及执行端口绑定。 |
