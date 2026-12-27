/* spark/site/js/data/meta.js — 由 tools/build.py 生成，勿手改。mode=public schema=1 generated=2026-12-03T11:34:24+0800 */
window.RZ_DATA = window.RZ_DATA || {};
window.RZ_DATA.meta = {
 "schema": 1,
 "mode": "public",
 "updated": "2026-12-27",
 "meter_max": 500,
 "hardware": {
  "spark": {
   "label": "DGX Spark",
   "chip": "GB10",
   "unit": "Spark"
  },
  "n1x": {
   "label": "RTX Spark",
   "chip": "N1X",
   "unit": "Spark"
  },
  "thor": {
   "label": "Jetson AGX Thor",
   "chip": "",
   "unit": "AGX Thor"
  }
 },
 "engines": {
  "tf": "TensorFold",
  "vllm": "vLLM",
  "sglang": "SGLang",
  "llamacpp": "llama.cpp",
  "comfyui": "ComfyUI",
  "acestep": "Ace-Step",
  "acemusic": "ACE Music (vLLM + PyTorch)",
  "yue2": "YuE2",
  "moss": "MOSS-Image",
  "transformers": "Transformers",
  "funasr": "FunASR",
  "onnx": "ONNX Runtime",
  "ds4": "ds4-server（YoungAi）",
  "aldrise": "ALDRISE Engine",
  "qwenimage": "diffusers qwenimage",
  "native": "专用引擎 / 原生栈",
  "pico": "pico-thor-qwen4"
 },
 "tasks": {
  "llm": "文本生成",
  "ocr": "文档与 OCR",
  "embed": "向量与重排",
  "voice": "声纹与分离",
  "vision": "视觉理解与决策",
  "asr": "语音识别",
  "tts": "语音合成",
  "image": "图像生成",
  "music": "音频生成",
  "video": "视频生成"
 },
 "boards": {
  "decode": {
   "label": "文本生成 · 解码",
   "caption": "单流解码 · 最优口径"
  },
  "latency": {
   "label": "时延与吞吐",
   "caption": "单流时延 · 最优口径"
  },
  "small": {
   "label": "1B–2B 小模型线",
   "caption": "单流解码 · GB10 轨"
  }
 },
 "links": {
  "awesome": "https://github.com/raytone-lab/awesome-local-inference-recipes",
  "awesome_label": "GitHub 仓库",
  "awesome_zh": "https://github.com/raytone-lab/awesome-local-inference-recipes/blob/main/README.zh-CN.md",
  "awesome_zh_label": "中文版 README",
  "home": "https://iruidong.com/",
  "home_label": "返回官网"
 },
 "callout": {
  "title": "想看更多机型、更多来源？",
  "body": "社区维护的 Awesome Local Inference Recipes 收录 2,600 多条带来源的本地推理配方，覆盖 Mac、RTX、DGX Spark、AMD 等硬件，预算从 405 美元到 3 万美元，每条都标注来源与信任级别。",
  "relation": "本榜只收录睿动AI 自己测出来的数字；社区总榜是按来源整理的更大样本。两者口径不同，不直接比较。"
 },
 "copy": {
  "title": "推理配方 · 实测榜 · 睿动AI",
  "description": "RTX Spark、DGX Spark 与 Jetson AGX Thor 上的本地推理实测榜：62 组「模型 × 引擎 × 量化」配置的单流速度、时延与最佳配置，附口径注记。",
  "eyebrow": "本地推理 · 实测配方",
  "h1_before": "本地跑大模型：",
  "h1_em": "配方和实测速度",
  "h1_after": "",
  "lede": "睿动AI 在自有的 RTX Spark（N1X）、DGX Spark（GB10）与 Jetson AGX Thor 上，逐项跑过 62 组「模型 × 引擎 × 量化」。榜上数字均为我方实测的最优单流值，附最佳配置与口径注记；上游与社区数据只做对照，不采入榜单。",
  "cta_primary": "浏览实测榜",
  "cta_secondary": "社区配方总榜",
  "cta_secondary_note": "Awesome Local Inference Recipes · GitHub",
  "kpi": [
   {
    "id": "n",
    "label": "实测配置",
    "hint": "模型 × 引擎 × 量化"
   },
   {
    "id": "tasks",
    "label": "任务类别",
    "hint": "从文本生成到视频生成"
   },
   {
    "id": "fastest",
    "label": "单流最快",
    "hint": "{name} · {sparks}"
   },
   {
    "id": "updated",
    "label": "数据更新",
    "hint": "口径注记见页末"
   }
  ]
 },
 "kpi": [
  {
   "id": "n",
   "label": "实测配置",
   "value": "62",
   "hint": "模型 × 引擎 × 量化"
  },
  {
   "id": "tasks",
   "label": "任务类别",
   "value": "10",
   "hint": "从文本生成到视频生成"
  },
  {
   "id": "fastest",
   "label": "单流最快",
   "value": "197.9 tok/s",
   "hint": "Qwen4-35B-A3B · 1× Spark · 贪心"
  },
  {
   "id": "updated",
   "label": "数据更新",
   "value": "2026-12-27",
   "hint": "口径注记见页末"
  }
 ],
 "notes": [
  {
   "level": "info",
   "html": "榜上数字＝睿动AI 实测的最优单流值。上游 / 配方 / 外部数据（如 Bolt 的 80.4、Flash-Next 上游的 130.1、LFM2.5 的 151）均不采入，只在详情里并排对照。"
  },
  {
   "level": "info",
   "html": "同一模型测了多档时取最大值并注明档位：Inkling-2-Mini 106.4＝贪心 code 单发（median 81.6）；Nemotron-3.5-Lightning 152.6＝贪心补测；Qwen4-35B-A3B 197.9＝贪心＋DFlash2 草稿（采样档 64.1）；Muse-Glimmer-30B 139.5＝贪心。"
  },
  {
   "level": "info",
   "html": "翻译 / 同传系列与单流低于 20 tok/s 的条目不在本榜。Qwen3.6-27B-NVFP4 的档案存在数据错贴，待复核后再列入。"
  },
  {
   "level": "info",
   "html": "因许可、权重或运行底座所限而未实测的 18 个模型不列入本榜。"
  },
  {
   "level": "warn",
   "html": "跨 harness 的数字不可直接比较；单波次 / 单发口径不代表长时间稳定表现。"
  }
 ],
 "stats": {
  "n": 62,
  "recipes": 62,
  "decode": 29,
  "latency": 33,
  "tasks": 10,
  "fastest": {"id": "qwen4-35b-a3b-aldrise", "name": "Qwen4-35B-A3B"}
 }
};
