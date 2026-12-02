# Android 资源 ↔ HarmonyOS 资源映射

## 一、元数据
- Android 项目目录：/Volumes/AndroidDev/Projects/eudi-openid4vp-bench
- HarmonyOS 项目目录：/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei
- 资源来源：decoded APK (complete merged resource set)
- 资源来源路径：/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded/res
- APK：/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- Android final commit：de53cf7ea3c9333acf7da09b2c9c51472b7b3fbe
- 构建结果：(not run by this script)
- 转换实现：scripts/a2h_resource_convert.ts（规范实现，agent 不再自行编写转换脚本）
- Material Icons 快照：50f0603134ce7b70b2d71b686cc13e8b57ccb74c

### 记录粒度说明
- `values/*.xml` 按**条目级**记录，路径写作 `file_path#tag/name`。
- 文件类资源（drawable / mipmap / raw / font / xml）按**文件级**记录。
- 一对多转换（如 adaptive-icon 产出 layered-image JSON 与生成的纯色 PNG）每个目标各占一行。
- **不做抽样、不做聚合**：下表逐条列出全部资源，无省略。

## 二、Android 资源清单（Android Resource Inventory）

| Android Resource Path | Resource Name | Function | Screen(s) | Source Category | Type Category | Status | Notes |
|---|---|---|---|---|---|---|---|
| res/values/colors.xml#color/bench_launcher_background | bench_launcher_background | color value resource | Common | 应用自身资源 | values | converted |   |
| res/values/strings.xml#string/app_name | app_name | string value resource | Common | 应用自身资源 | values | converted |   |
| res/drawable/ic_bench_foreground.xml | ic_bench_foreground | vector drawable | Common | 应用自身资源 | drawable | converted |   |
| res/drawable/ic_bench_launcher.xml | ic_bench_launcher | Adaptive launcher icon | Launcher | 应用自身资源 | mipmap | converted |   |

## 三、Android → HarmonyOS 映射明细（Mapping Details）

| Android Resource Path | Android Screen(s) | Android Source Category | Android Type Category | HarmonyOS Target | Mapping Kind | Notes |
|---|---|---|---|---|---|---|
| res/values/colors.xml#color/bench_launcher_background | Common | 应用自身资源 | values | resources/base/element/color.json#bench_launcher_background | merged into json |   |
| res/values/strings.xml#string/app_name | Common | 应用自身资源 | values | resources/base/element/string.json#app_name | merged into json |   |
| res/drawable/ic_bench_foreground.xml | Common | 应用自身资源 | drawable | resources/base/media/ic_bench_foreground.svg | svg conversion |   |
| res/drawable/ic_bench_launcher.xml | Launcher | 应用自身资源 | mipmap | resources/base/media/ic_bench_launcher_layered_image.json | layered-image conversion |   |
| res/drawable/ic_bench_launcher.xml | Launcher | 应用自身资源 | mipmap | resources/base/media/bench_launcher_background_bg.svg | generated media | solid-color layer generated (SVG 108x108, matches the other layer) because layered-image accepts only $media references |
| res/drawable/ic_bench_launcher.xml | Launcher | 应用自身资源 | mipmap | resources/base/media/ic_bench_launcher_foreground_layer.svg | svg conversion | layer vector @drawable/ic_bench_foreground cropped to Android adaptive-icon 72/108 safe zone (HarmonyOS layered-image shows the full layer) |

## 四、未映射 / 不可映射 / 系统 / 远程资源汇总

### 4.1 无 HarmonyOS 直接等价物（按原因）
| 原因 | 数量 |
|---|---|

### 4.2 Android 系统资源（已解析为具体值，输出中不保留 `@android:` 引用）
| 引用 | 解析值 | 出现位置 |
|---|---|---|

### 4.3 兜底替换（无法解析的引用）
无。

### 4.4 运行时远程资源
本次转换未检出运行时远程资源（无 Lottie URL 或服务端下发图标）。


## 五、代码内定义矢量图标（Compose Material Icons）
这些图标由代码定义，不在 `res/` 内，`res/` 扫描看不见它们。清单来自 `classes*.dex`，图形来自固定版本的 Material Icons 快照。

| Compose 引用 | Material 名 | 风格 | HarmonyOS 目标 | 所属界面 | 建议页面 | 备注 |
|---|---|---|---|---|---|---|

## 六、Quick Findings（快速发现）
- 启动图标：检出 1 个 adaptive-icon，已转为 layered-image JSON；HarmonyOS 的 layered-image 只接受 `$media:`，颜色背景已生成纯色 PNG。
- 点九图：0 个 `*.9.png` 重命名为 `*_9.png`；拉伸行为丢失，需在 ArkUI 侧用可伸缩 Image 重新实现。
- 三方库资源：清单中 0 条按 `abc_*` / `mtrl_*` / `m3_*` 等前缀推断来自三方库。
- 样式与主题：`<style>` / `<attr>` / `<declare-styleable>` 在 HarmonyOS 无等价物，已全部登记为不可映射，需在 ArkUI 组件代码中重建。

