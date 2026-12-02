## 模块结构

```text
./
├── BuildProfile.ets
├── Index.ets
└── src/
    └── main/
        └── ets/
            └── components/
```

## 文件语义

| 文件路径 | 文件功能 |
|---|---|
| ./BuildProfile.ets | 导出库版本、构建模式、调试标志与目标名称，并通过兼容类提供相同常量。 |
| ./Index.ets | 重新导出主示例组件，作为该静态库的公开入口。 |
