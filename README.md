# benchmark · 本地模型性能实测榜

睿动AI（iruidong.com）本地推理配方榜站点源码：DGX Spark / GB10 / N1X 等 ARM 统一内存机型上各模型（LLM·ASR·TTS·图像）实测吞吐、时延与最佳配置。

**在线站点**：<https://benchmark.iruidong.com/>

## 结构

```
index.html      # 单页榜单（53 组配置 / 52 个配方条目 · 分榜 · 详情开合）
js/data/*.js    # 规范化后的实测数据（由配方卡数据表生成）
css/            # 样式（品牌令牌：纸色 #F8FAFE / 深navy #0A1725 / 琥珀 #EDAC2C）
fonts/ assets/  # 字体与图标资源
```

## 口径

所有数字为自建 harness 实测（同机同配置可复现），条目含：最优单流 / C4 / C8 聚合 / prefill / TTFT
与当次运行配置（镜像 digest、量化档、gmu、上下文窗、日期）。不同 harness 的数字只并排展示、不混排。
