## 模块结构

```text
./
├── BuildProfile.ets
├── Index.ets
└── src/
    └── main/
        └── ets/
            ├── components/
            ├── model/
            ├── pages/
            └── viewmodel/
```

## 文件语义

| 文件路径 | 文件功能 |
|---|---|
| ./BuildProfile.ets | 提供当前共享库版本、调试标记、构建模式和目标名称，并以兼容类暴露相同常量。 |
| ./Index.ets | 导出目录页、调用详情页、目录模型及执行接口，供产品入口装配。 |
