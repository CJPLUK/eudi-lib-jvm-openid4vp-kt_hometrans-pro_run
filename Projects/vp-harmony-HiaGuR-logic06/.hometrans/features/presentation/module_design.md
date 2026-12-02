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
| ./BuildProfile.ets | 提供当前共享库版本、调试标记、构建模式和目标名称，并以兼容类暴露相同常量。 |
| ./Index.ets | 导出当前共享库的脚手架示例页面。 |
