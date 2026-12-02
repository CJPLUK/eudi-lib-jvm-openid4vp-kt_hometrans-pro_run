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
| ./BuildProfile.ets | 导出当前调试构建的版本、模式、调试标志与目标名常量，并以兼容类提供相同只读值。 |
| ./Index.ets | 导出本模块的示例主组件，作为静态库的公共导出入口；尚无协议或工作台业务导出。 |
