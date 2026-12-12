# benchmark · 本地模型性能实测榜

睿动AI（iruidong.com）本地推理配方榜站点源码：DGX Spark / GB10 / N1X 等 ARM 统一内存机型上各模型（LLM·ASR·TTS·图像）实测吞吐、时延与最佳配置。

**在线站点**：<https://benchmark.iruidong.com/>

## 结构

```
index.html      # 单页榜单（55 组配置 / 54 个配方条目 · 分榜 · 详情开合）
js/data/*.js    # 规范化后的实测数据（由配方卡数据表生成）
js/i18n.js      # 中/英/日切换：静态壳、UI 文案、动态 DOM 本地化
js/data/i18n-en.js # 英文数据覆盖（构建期生成，勿手改）
js/data/i18n-ja.js # 日文数据覆盖（构建期生成，勿手改）
css/            # 样式（品牌令牌：纸色 #F8FAFE / 深navy #0A1725 / 琥珀 #EDAC2C）
fonts/ assets/  # 字体与图标资源
```

## 多语言

- 右上角语言下拉（地球图标 + 当前语言，浅色菜单；中文 / English / 日本語）；英文地址为 `?lang=en`、日文为 `?lang=ja`，选择写入 `localStorage.rz-lang`，后续访问保持。
- 非中文版左上角使用官网的纯英文深色 logo（`assets/raytone-logo-en-dark.svg`），中文版用中文 logo。
- 数据层只翻译榜单口径与配置/规格；卡片里的长实测日志保留中文，并在详情里明确标注为原始语言附录，避免翻译漂移。
- 新增语言：在 `js/i18n.js` 的 `lang` 白名单、下拉 option 与同构字典中各加一项即可；`js/data/i18n-en.js` / `i18n-ja.js` 均由 `_probe3` 的生成脚本产出。

## 口径

所有数字为自建 harness 实测（同机同配置可复现），条目含：最优单流 / C4 / C8 聚合 / prefill / TTFT
与当次运行配置（镜像 digest、量化档、gmu、上下文窗、日期）。不同 harness 的数字只并排展示、不混排。
