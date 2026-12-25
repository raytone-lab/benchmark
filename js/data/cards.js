/* spark/site/js/data/cards.js — 由 tools/build.py 生成，勿手改。mode=public schema=1 generated=2026-12-03T11:34:24+0800 */
window.RZ_DATA = window.RZ_DATA || {};
window.RZ_DATA.cards = {
 "bge-m3": {
  "slug": "bge-m3",
  "title": "BGE-M3",
  "measured": null,
  "facts": [
   {
    "k": "类别",
    "v_html": "向量",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "568M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.10",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "4.3G 权重(gmu.35)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单条 3.68ms（1.89×）；8 条批量 6.26ms（2.75×）；8 并发 589.0 req/s（1.60×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "C8=149.8rps/C4=211.3rps(我方)；配方 589rps；批量8=53.0ms",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "bge-reranker-v2-m3": {
  "slug": "bge-reranker-v2-m3",
  "title": "BGE-Reranker-v2-M3",
  "measured": null,
  "facts": [
   {
    "k": "类别",
    "v_html": "重排",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "568M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.12",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "2.2G 权重(gmu.35)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单次重排 3.81ms（2.75×）；8 文档 4.25ms（2.88×）；8 并发 402.3 req/s（1.67×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "我方=query+3文档 /v1/rerank；冷启 2.06s；排序正确(top 0.970)",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "blip": {
  "slug": "blip",
  "title": "BLIP 图片描述",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "描述",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "223M/470M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单图 60.67ms（3.31×）；4 并发 143.83ms（5.42×）；4 图批量 107.81ms",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 transformers 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>transformers 5.17 BlipForConditionalGeneration（无条件描述，max_length 20）<\/strong>，输入=官方 demo.jpg（496,395B）；base：fp32 单图 P50 63.4ms/P95 64.36，fp16 51.05/51.67；large：fp32 105.92/106.97，fp16 68.58/69.57；4 图批量 base fp32 145.6ms（36.4ms/图）、base fp16 102.7ms、large fp32 295.7ms、large fp16 143.6ms；4 线程并发 base fp32 10.09 条/s（fp16 9.04）、large 6.81–6.91 条/s。输出「a woman sitting on the beach with her dog」逐次一致。对照参考txt #45（单图 60.67ms、4 并发 143.83ms、4 图批量 107.81ms）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>transformers 5.17 BlipForConditionalGeneration（无条件描述，max_length 20）<\/strong>，输入=官方 demo.jpg（496,395B）",
   "base：fp32 单图 P50 63.4ms/P95 64.36，fp16 51.05/51.67",
   "large：fp32 105.92/106.97，fp16 68.58/69.57",
   "4 图批量 base fp32 145.6ms（36.4ms/图）、base fp16 102.7ms、large fp32 295.7ms、large fp16 143.6ms",
   "4 线程并发 base fp32 10.09 条/s（fp16 9.04）、large 6.81–6.91 条/s"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "campp": {
  "slug": "campp",
  "title": "CAM++",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "声纹",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "7.2M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "3s 3.61×；10s 25.3→4.46ms（5.68×）；30s 71.2→7.13ms（9.99×）；60s 144.0→14.22ms（10.13×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>funasr 1.4.29 AutoModel（GPU，fp32，685 万参数）<\/strong>：输入=官方示例 speaker1_a 平铺到指定时长；3s P50 13.22ms/P95 13.43、10s 16.36/16.54、30s 24.58/25.83、60s 44.87/46.44；向量 192 维；余弦相似：同说话人两段 0.6935、异说话人 −0.0842。<strong>批处理吞吐<\/strong>（10s，batch_size=n）：b4 41.67ms（96.0 条/s）、b8 83.66ms（95.6）、b16 175.05ms（91.4）、b32 352.84ms（90.7）；线程并发（非批处理）C4 42.57/C8 32.43 rps。对照参考txt #26（10s 4.46ms、30s 7.13ms、60s 14.22ms）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>funasr 1.4.29 AutoModel（GPU，fp32，685 万参数）<\/strong>：输入=官方示例 speaker1_a 平铺到指定时长",
   "3s P50 13.22ms/P95 13.43、10s 16.36/16.54、30s 24.58/25.83、60s 44.87/46.44",
   "向量 192 维",
   "余弦相似：同说话人两段 0.6935、异说话人 −0.0842",
   "<strong>批处理吞吐<\/strong>（10s，batch_size=n）：b4 41.67ms（96.0 条/s）、b8 83.66ms（95.6）、b16 175.05ms（91.4）、b32 352.84ms（90.7）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "confucius4-r2t2": {
  "slug": "confucius4-r2t2",
  "title": "Confucius4-R2T2",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "ASR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "1.7B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.17",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 3.9GiB；宿主可用内存降 65.1G(gmu 0.5)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单路 286.7→163.1ms（1.76×，41.3× 实时）；4并发 1140.9→212.6ms（5.37×）；流式 2.03×",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "许可=网易有道模型使用许可（MAU&gt;1 亿须另议）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 引擎直起（vLLM 0.30.0 镜像 8a69ffad015f；非流式 /v1/chat/completions，system 提示 <code>&lt;|audio_start|&gt;ASR&lt;|audio_end|&gt;{Chinese|English}<\/code>，temperature 0、max_tokens 1024；16k/16bit 单声道 wav）。输入：asr_zh.wav 4.204s（sha256 46dbc998…）；asr_en_16k.wav 15.051s（48k/24bit 源经 3 点均值抽取转 16k/16bit，sha256 8571c94e…）。<strong>离线整段转写<\/strong>（arch Qwen3ASRForConditionalGeneration，vLLM 原生 qwen3_asr；基座=Qwen3-ASR-1.7B）：中文 P50 229.1ms/P95 231.4ms（n=20，首请求 269ms）、RTF 0.0545，C4 18.60/C8 33.68 rps（3 轮中位）；英文 P50 911.3ms/P95 915.7ms（首请求 928ms）、RTF 0.0605，C4 5.13/C8 9.91 rps；输出 11/46 token，转写与 Qwen3-ASR 一致（中文输出前缀为「language None」而非「language Chinese」）。启动：就绪 133s（eager 权重加载 1.48s）；KV 池 496,160 token。<strong>未测：流式（160ms 分块、U=0/1）<\/strong>——官方 <code>r2t2<\/code> 包（仓 main，Apache-2.0）钉 vLLM 0.14.0/transformers 4.57.6，仓内预编译件标注 platform=Linux x86_64（11-29 仓树核实），GB10 装不了；按其 vLLM 后端状态机移植的 HTTP 客户端在 vLLM 0.30 上跑通但输出全空（一次性识别也空、单次仅 21–30ms；是音频未挂上还是空 system 提示不出字未验证），这批时延判无效、不采用。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 引擎直起（vLLM 0.30.0 镜像 8a69ffad015f；非流式 /v1/chat/completions，system 提示 <code>&lt;|audio_start|&gt;ASR&lt;|audio_end|&gt;{Chinese|English}<\/code>，temperature 0、max_tokens 1024；16k/16bit 单声道 wav）",
   "输入：asr_zh.wav 4.204s（sha256 46dbc998…）",
   "asr_en_16k.wav 15.051s（48k/24bit 源经 3 点均值抽取转 16k/16bit，sha256 8571c94e…）",
   "<strong>离线整段转写<\/strong>（arch Qwen3ASRForConditionalGeneration，vLLM 原生 qwen3_asr；基座=Qwen3-ASR-1.7B）：中文 P50 229.1ms/P95 231.4ms（n=20，首请求 269ms）、RTF 0.0545，C4 18.60/C8 33.68 rps（3 轮中位）",
   "英文 P50 911.3ms/P95 915.7ms（首请求 928ms）、RTF 0.0605，C4 5.13/C8 9.91 rps",
   "输出 11/46 token，转写与 Qwen3-ASR 一致（中文输出前缀为「language None」而非「language Chinese」）",
   "启动：就绪 133s（eager 权重加载 1.48s）",
   "KV 池 496,160 token"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "decision-3.0": {
  "slug": "decision-3.0",
  "title": "Decision-3.0",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "决策",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "0.6B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "BF16 主干+FP32 readout（参考称峰值 5.2GiB）",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "短文本 10.52ms/长文本 45.74ms/图片 66.96ms/视频 62.95ms；提速 1.17-1.86×",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 AutoModel.system_one 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>transformers 5.17.0 AutoModel.from_pretrained(trust_remote_code) 的 system_one<\/strong>（无 flash-linear-attention，PyTorch 参考实现；加载 205s 含自检）：文本 1 问（choice 3 项）P50 7.29ms/P95 8.0（首请求 9.7s 预热）；3 问（choice+noul+score）13.01/13.8；16 问 75.39/77.28；图片（仓内 example-receipt.png）3 问 273.94/277.95、8 问 745.54/749.04；视频（仓内 example-video.mp4）2 问 112.47/114.04。线程并发：文本 1 问 C8 35.42/C16 32.22 条/s；图片 3 问 C4 3.74 条/s。对照参考txt（MI325X：文本 1 问 6.6/16 问 22.4、图片 1 问 58.6/8 问 267、视频 274ms；RPS 142）=跨硬件跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>transformers 5.17.0 AutoModel.from_pretrained(trust_remote_code) 的 system_one<\/strong>（无 flash-linear-attention，PyTorch 参考实现；加载 205s 含自检）：文本 1 问（choice 3 项）P50 7.29ms/P95 8.0（首请求 9.7s 预热）",
   "3 问（choice+noul+score）13.01/13.8",
   "16 问 75.39/77.28",
   "图片（仓内 example-receipt.png）3 问 273.94/277.95、8 问 745.54/749.04",
   "视频（仓内 example-video.mp4）2 问 112.47/114.04"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "deepseek-v4.1-flash-1017-tp2": {
  "slug": "deepseek-v4.1-flash-1017-tp2",
  "title": "DeepSeek-V4.1-Flash-1017 / ds41f（TP2）",
  "measured": null,
  "facts": [
   {
    "k": "状态",
    "v_html": "在产",
    "items_html": []
   },
   {
    "k": "权重",
    "v_html": "<code>Mia-AiLab/DeepSeek-V4.1-Flash-1017-EXL3-EAQ-v1-2.9-bpw<\/code> 210.6GB+ Engram draft 分片 47/48 各 101.5GB/节点（双机 TP2）。",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "TensorFold（镜像 <code>exl3-tp2-928adbd0e57d<\/code> 本地 build，GHCR 未发布）；容器 <code>dsv41-1017-exl3-tf<\/code> 双机；",
    "items_html": []
   },
   {
    "k": "拓扑 / TP",
    "v_html": "2×GB10 TP2，CX7 双 rail RoCE。",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "窗 524288 / KV 池 2105344（R2 翻倍，canary 转正）。",
    "items_html": []
   },
   {
    "k": "吞吐",
    "v_html": "C1 60.4（自建 harness 短提示）/ fresh 79.45 / 45K 续写 55.7；<strong>C4 聚合 135.8 ≈ C5 133.76（验收过）<\/strong>；<strong>C8 不可测<\/strong>（每节点仅剩 6.7/8.2GiB）；冷 prefill ~2070-2145 tok/s；MTP accept 62.5-76%（窗口样本）；逐出回访 restore 1.0-2.0s（vs 冷算 74×）；TTFT p50 2.65s（真实流量口径）。",
    "items_html": []
   },
   {
    "k": "MTP 分档",
    "v_html": "DSpark 草稿（checkpoint 自带，DRAFTS=1）；code/prose/chat×on/off 未分格单测（缺口；sparkDash 散文 74.9/code 109.9 为 Mia 官方线数字）。",
    "items_html": []
   },
   {
    "k": "内存",
    "v_html": "\"105.04G/节点\"为外部 tonyd2wild 栈口径（GiB，非 EAQ 权重，仅参考）；MemAvailable 启动 ~4.4GiB→负载下平台 2.9-3.5GiB、大 prefill 瞬时再下探 ~1GiB（负载型瞬态，非慢漏）。",
    "items_html": []
   },
   {
    "k": "质量",
    "v_html": "score100 94.9（compass v20.16.0，flash-local 参照 90.5）；thinking-on 走 delta.reasoning_content；function calling 干净。",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "comm-049（Mia 官方线：C1 散文 74.9/code 109.9、C4 130/155.5、冷 prefill 2000-2183）/x-125/x-088/x-129 等。",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "552B-A8B/16B-N196B",
    "items_html": []
   }
  ],
  "highlights_html": [
   "C1 60.4（自建 harness 短提示）/ fresh 79.45 / 45K 续写 55.7",
   "<strong>C4 聚合 135.8 ≈ C5 133.76（验收过）<\/strong>",
   "<strong>C8 不可测<\/strong>（每节点仅剩 6.7/8.2GiB）",
   "冷 prefill ~2070-2145 tok/s",
   "MTP accept 62.5-76%（窗口样本）",
   "逐出回访 restore 1.0-2.0s（vs 冷算 74×）",
   "TTFT p50 2.65s（真实流量口径）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "ul",
      "items": [
       {
        "html": "<strong>参考txt #1 对位<\/strong>（未审查版 v0.1.35，双机 TP2）：单流 code 64.84 / 8并发 91.95 / 32K prefill 1500.0 / TTFT 0.261s——配方栈（未审查版+DSpark）与我方 TF 栈不同，仅作对照不可比大小。",
        "items": []
       }
      ]
     }
    ]
   }
  ],
  "withheld": true
 },

 "deepseek-v4.1-flash-1017-tp3": {
 "slug": "deepseek-v4.1-flash-1017-tp3",
 "title": "DeepSeek-V4.1-Flash-1017 / ds41f（TP3）",
 "measured": "2026-11-30",
 "facts": [
  {
   "k": "类别",
   "v_html": "文本",
   "items_html": []
  },
  {
   "k": "参数 / 架构",
   "v_html": "552B-A8B/16B-N196B",
   "items_html": []
  },
  {
   "k": "权重",
   "v_html": "官方原生权重 MXFP8（未另行量化）；装载 head 读 392GB、每 worker 169GB",
   "items_html": []
  },
  {
   "k": "引擎",
   "v_html": "sglang dev-dsv41（MiaAI 配方 64b02dea）；64 heads / 8 o_groups 不被 3 整除，配方以 <code>DSV41_TP_PAD=1</code> 补到 96/12",
   "items_html": []
  },
  {
   "k": "拓扑 / TP",
   "v_html": "3×GB10 TP3，QSFP 三机环（b→c→d→b）；NCCL 每机不同精确 HCA 列表；探针 allreduce busbw 12.0–12.4 GB/s",
   "items_html": []
  },
  {
   "k": "上下文",
   "v_html": "ctx 262144；KV 池 <code>max_total_num_tokens=1,661,184</code>；CUDA 图 bs1-4；并发上限 4",
   "items_html": []
  },
  {
   "k": "启动",
   "v_html": "冷启 87 分钟（rank0 单线程读 392GB 约 77 分钟）；12-04 上 fast-load 后 80 min → 9 分 06 秒（KV 池降至 854,016）；ready 后 head 余 4.67GB",
   "items_html": []
  },
  {
   "k": "我方实测",
   "v_html": "2026-11-30 三机 b/c/d，负载从 c 打（steady decode 口径）：prose c1 44.8（TTFT 220/226ms）、prose c4 聚合 87.3（21.8/流）、code c1 61.0、code c4 聚合 119.9。prefill 冷 nonce：28.4K 1839–1858 / 113K 1378–1684 / 170K 1517–1588 tok/s；196K 档后 head health 200 存活。",
   "items_html": []
  },
  {
   "k": "对位",
   "v_html": "MiaAI 同配方 README：prose c1 51.0（新栈）/37.9（旧栈）、c4 85.4/78.6、prefill ~2000——我方全落参考带内，c4 略超。TP3 的价值是 262K–1M 上下文容量，不是单流速度（TP2 EXL3 单流 79.5）。",
   "items_html": []
  }
 ],
 "highlights_html": [
  "code 单流 <strong>61.0</strong> / prose c1 <strong>44.8</strong>；code c4 聚合 <strong>119.9</strong>、prose c4 87.3",
  "prefill 1.4–1.9k tok/s（28.4K–170K 冷 nonce）；ctx 262144、并发 4、KV 池 1.66M",
  "原生 MXFP8 权重，未另行量化",
  "价值在上下文容量（262K–1M），单流速度低于 TP2（79.5）",
  "fast-load 落地后冷启 87 min → 9 min（12-04）"
 ],
 "sections": [
  {
   "h_html": "总览",
   "level": 2,
   "blocks": [
    {
     "t": "ul",
     "items": [
      {
       "html": "三机 TP3 跑官方<strong>原生 MXFP8 权重</strong>（sglang dev-dsv41 + MiaAI 配方 64b02dea），与 TP2 的 EXL3-2.9bpw 量化权重是两条不同配方。64 heads / 8 o_groups 不被 3 整除，配方以 <code>DSV41_TP_PAD=1</code> 虚拟头补到 96/12。",
       "items": []
      }
     ]
    }
   ]
  },
  {
   "h_html": "装载与实测",
   "level": 2,
   "blocks": [
    {
     "t": "ul",
     "items": [
      {
       "html": "11-30 冷启 87 分钟：rank0 单线程读 392GB 约 77 分钟，worker 各读 169GB 后空等；draft 131s + KV/图捕获约 85s。12-04 开 fast-load 后降到 9 分 06 秒（KV 池 1,661,184 → 854,016）。",
       "items": []
      },
      {
       "html": "计时=steady decode（completion_tokens-1 / 末块-首 token），负载从 worker c 打到 head；跨 harness 数字不可直接比。",
       "items": []
      }
     ]
    }
   ]
  }
 ],
 "withheld": true
 },
 "deepseek-v4.1-flash-1017-youngai": {
  "slug": "deepseek-v4.1-flash-1017-youngai",
  "title": "DeepSeek-V4.1-Flash-1017 / ds41f（单机 · YoungAi vq8sh14）",
  "measured": "2026-12-16",
  "facts": [
   {
    "k": "类别",
    "v_html": "文本",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "552B-A8B/16B-N196B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "YoungAi vq8sh14 GGUF 113.6GB（40 分片拼装，sha256 校验）+ Engram 2×55.3GB + zchain / vision",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "YoungAi ds4-server（CUDA 后端，OpenAI 兼容 /v1/chat/completions）",
    "items_html": []
   },
   {
    "k": "拓扑 / TP",
    "v_html": "1× RTX Spark N1X（120 GiB UMA）· TP1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "524,288（GGUF 元数据补丁 deepseek4.context_length：1,048,576 → 524,288；服务 /v1/models 自报 524288）；实测最长 prefill 31,033 tok",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "全驻留：设备副本 105.76 GiB + 主机映射 0 GiB（DS4_AVAIL_FLOOR_GB=4 + pinned staging 补丁）；MemAvailable 起服 4415 MB",
    "items_html": []
   },
   {
    "k": "加载",
    "v_html": "293 s（512K 全驻留）；pinned staging 补丁 + floor=4 全量拷贝 105.76 GiB",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-12-16 单机 N1X，greedy，全驻留 + DSpark 默认开：单流 decode 最优 <strong>60.4 tok/s</strong>（数学 200 tok，草稿接受 164/176）；q-math1 47.2（210/272）；q-code1 49.6（220/266）；q-code2 49.5（181/222）；q-reason 35.0（33/57）；短答 19.8（14/24）；暖 TTFT 0.25–0.39 s；加载 293 s。C4/C8 未测。",
    "items_html": []
   },
   {
    "k": "质量（5 题 greedy 全对）",
    "v_html": "水池 7.5 小时（过程正确）、Fibonacci 迭代、is_palindrome + 3 用例、2026 年每用户消费 SQL（SARGABLE 写法）、TCP 三次握手。",
    "items_html": []
   },
   {
    "k": "对位",
    "v_html": "上游 README 同机自报：decode 48.2 tok/s、prefill 1040–1070 tok/s（full resident、temp=0）。本次全驻留后最优 60.4（≈1.25×）、code/math 47.2–60.4 —— 已复现并超过；旧值 28.5 的根因是 12GB 内存地板致 4.76 GiB 权重走主机映射（DSpark 验证 190ms→62ms）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "单流 decode 最优 <strong>60.4 tok/s</strong>（数学 200 tok）；code/math 47.2–60.4、q-reason 35.0、短答 19.8",
   "暖 TTFT 0.25–0.39 s；prefill 31K → 665 tok/s（旧映射配置实测）",
   "512K 上下文（524,288，GGUF 元数据补丁；原 1M）",
   "全驻留：设备副本 105.76 GiB + 主机映射 0 GiB；加载 293 s；地板=4GB（DS4_AVAIL_FLOOR_GB=4）",
   "上游 README 同机报 48.2 tok/s —— 已复现并超过（最优 60.4）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "ul",
      "items": [
       {
        "html": "单机 RTX Spark N1X 用 YoungAi 的 <strong>vq8sh14 GGUF</strong>（113.6 GB）+ Engram 表（110.6 GB）跑 DeepSeek-V4.1-Flash-1017，引擎 = YoungAi <code>ds4-server</code>（CUDA，OpenAI 兼容 API，上下文 512K）。",
        "items": []
       },
       {
        "html": "与 TP2（EXL3-2.9bpw 双机）/ TP3（原生 MXFP8 三机）是三条不同配方：本条目是<strong>单机低比特</strong>线。",
        "items": []
       }
      ]
     }
    ]
   },
   {
    "h_html": "实测",
    "level": 2,
    "blocks": [
     {
      "t": "ul",
      "items": [
       {
        "html": "计时=服务端 <code>/metrics</code> 自报 decode_tok_s；greedy；与其他引擎的 C1 不直接等价。",
        "items": []
       },
       {
        "html": "全驻留（DS4_AVAIL_FLOOR_GB=4 + pinned staging 补丁）：加载 293 s，设备副本 105.76 GiB / 主机映射 0 GiB；旧 12GB 地板版加载 13687 s 且 4.76 GiB 走主机映射，DSpark 验证 190 ms/轮 → 62 ms/轮。",
        "items": []
       },
       {
        "html": "草稿接受率随提示波动 55%–93%；短答 19.8 tok/s、q-reason 35.0、code/math 47.2–60.4、最优单发 60.4；512K ctx 与 1M 速度相同。",
        "items": []
       }
      ]
     }
    ]
   }
  ],
  "withheld": true
 },
 "embeddinggemma-2": {
  "slug": "embeddinggemma-2",
  "title": "EmbeddingGemma-2",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "向量",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "744M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 1.42GiB（7.44 亿参数）；加载后宿主可用内存降约 3.1G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "文本 3.26ms（1.41×）；图片 22.50ms（3.64×）；音频 10.43ms（1.33×）；视频 38.18ms（3.34×）；4 图批量 90.30ms（3.82×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，transformers 5.24.1，sentence-transformers 6.3.0，bf16，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>SentenceTransformer（repo id 加载，bf16）<\/strong>，输出 768 维 L2 归一化：<strong>文本（prompt=query）P50 14.12ms/P95 14.98ms（首请求 15.6s 预热）<\/strong>；document 14.02ms、SearchQuery 14.07ms；长文本（约 600 字）15.63/16.09ms；图片（blip_demo.jpg）78.88/80.19ms；音频（4.2s 16k）33.35/34.03ms；视频（d3 仓内示例 mp4）130.71/133.29ms；4 图批量 340.33ms（85.1ms/图）。余弦：相关句 0.9133、无关句 0.5389、同句重复 1.0。4 线程并发（文本，非批处理）28.39/C8 19.3 条/s。对照参考txt #39（文本 3.26、图片 22.50、音频 10.43、视频 38.18、4 图批量 90.30ms）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，transformers 5.24.1，sentence-transformers 6.3.0，bf16，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>SentenceTransformer（repo id 加载，bf16）<\/strong>，输出 768 维 L2 归一化：<strong>文本（prompt=query）P50 14.12ms/P95 14.98ms（首请求 15.6s 预热）<\/strong>",
   "document 14.02ms、SearchQuery 14.07ms",
   "长文本（约 600 字）15.63/16.09ms",
   "图片（blip_demo.jpg）78.88/80.19ms",
   "音频（4.2s 16k）33.35/34.03ms"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "flint": {
  "slug": "flint",
  "title": "Flint",
  "measured": "2026-11-25",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "40B-A2.5B INT4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "int4(22G 盘占,config 无 quant 字段=整档文件)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.6 / vLLM dev 实测线",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "22G 权重（他方栈未记峰）",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单流 198.32→231.50（+16.7%，txt 写 +16.3% 为其自身算术误）；8并发 390.12→412.54（+5.7%）；8K prefill 1528→1691.3（+10.7%）；TTFT 506.7→469.6ms",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "x-104~108（llm-speed/Kapitsa/rec 线：NVFP4 179.4@4090 等）",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "权重在盘；11-25 vLLM A/B 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-25 DGX Spark 采收他方 fast_head A/B：<strong>stock 单流 95.4 / C8 367.4 / prefill8K 9025 / TTFT 59.9-911.5ms；fast-head（kernel nv4，头压缩 173MB）单流 123.3（+29.2%）/ C8 401.9（+9.4%）/ prefill8K 9092 / TTFT 57.0-905.3ms<\/strong>。口径：他方 bench.py（temp1.0/top_p0.95/top_k20/ignore_eos/256tok；C8=Barrier 同步聚合 median5；prefill=引擎 /metrics 隔离）；⚠ 与 pi-H3 smoke(45G) 共栖非独占（A/B 内部公平，绝对值带共栖注记）；无 MTP；引擎 image=local/vllm-openai:dev（commit unknown）。对照参考txt #9（单流 231.5/C8 412.5/prefill 1691.3）=跨 harness 只报对照不断言；我方 C8 401.9≈配方 412.5（-2.6%）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-25 DGX Spark 采收他方 fast_head A/B：<strong>stock 单流 95.4 / C8 367.4 / prefill8K 9025 / TTFT 59.9-911.5ms<\/strong>",
   "fast-head（kernel nv4，头压缩 173MB）单流 123.3（+29.2%）/ C8 401.9（+9.4%）/ prefill8K 9092 / TTFT 57.0-905.3ms****",
   "口径：他方 bench.py（temp1.0/top_p0.95/top_k20/ignore_eos/256tok；C8=Barrier 同步聚合 median5；prefill=引擎 /metrics 隔离）",
   "⚠ 与 pi-H3 smoke(45G) 共栖非独占（A/B 内部公平，绝对值带共栖注记）",
   "无 MTP",
   "引擎 image=local/vllm-openai:dev（commit unknown）",
   "对照参考txt #9（单流 231.5/C8 412.5/prefill 1691.3）=跨 harness 只报对照不断言",
   "我方 C8 401.9≈配方 412.5（-2.6%）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "funasr-zh-stack": {
  "slug": "funasr-zh-stack",
  "title": "FunASR zh-stack",
  "measured": null,
  "facts": [
   {
    "k": "状态",
    "v_html": "在产",
    "items_html": []
   },
   {
    "k": "权重",
    "v_html": "<code>models--iic--funasr-zh-stack/snapshots/5b586a5b…/iic/<\/code> 四模型 50 文件 1.33G（50→Jetson AGX Thor tar 流 md5 闭合）。",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "<code>FunASR 本地镜像<\/code>（server v4=50 的 24879B 同源+v4.1 修复）。",
    "items_html": []
   },
   {
    "k": "拓扑 / TP",
    "v_html": "1×AGX Thor，CPU 推理，TP1。",
    "items_html": []
   },
   {
    "k": "指标",
    "v_html": "暖请求 1.2-1.4s；/health 200 四模型在位。RTF/并发路数未按参考txt 口径测（缺口）。",
    "items_html": []
   },
   {
    "k": "内存",
    "v_html": "docker 帽 8G（实跑 3.43G）。",
    "items_html": []
   },
   {
    "k": "配方对位（参考）",
    "v_html": "#18-20（SenseVoiceSmall/Nemotron 3.5 Transcribe/Qwen3-ASR）为<strong>不同家族<\/strong>的 ASR 配方，仅作指标口径对照（如 #18 22s WAV 9.18ms/8 并发 388rps）；复测时按同口径补 RTF+并发。",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "四模型 1.33G",
    "items_html": []
   }
  ],
  "highlights_html": [
   "暖请求 1.2-1.4s",
   "/health 200 四模型在位",
   "RTF/并发路数未按参考txt 口径测（缺口）"
  ],
  "sections": [],
  "withheld": true
 },
 "gemma-4-26b-a4b": {
  "slug": "gemma-4-26b-a4b",
  "title": "Gemma-4-26B-A4B-IT",
  "measured": null,
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "26B-A4B NVFP4",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "综述",
    "level": 2,
    "blocks": [
     {
      "t": "table",
      "head": [
       "引擎",
       "配置",
       "单流",
       "C4",
       "C8",
       "口径"
      ],
      "rows": [
       [
        "vLLM 0.32.0+MTP3（CapyCTL 0.1.12 配方，<strong>未实测<\/strong>）",
        "capyctl r3+assistant 草稿+fp8KV+131072",
        "<strong>79.56<\/strong>（shipped 复测 76.36）",
        "184.9",
        "<strong>302.3<\/strong>（shipped 297.10）",
        "配方：8×短提示贪心流式中位"
       ],
       [
        "（对照）SGLang 0.5.22 NVIDIA 官方 NVFP4 无草稿",
        "—",
        "29.47",
        "—",
        "167.67",
        "配方"
       ]
      ]
     }
    ]
   }
  ],
  "withheld": false
 },
 "glm-5.3-flash": {
  "slug": "glm-5.3-flash",
  "title": "GLM-5.3-Flash",
  "measured": "2026-12-12",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "320B-A18B EXL3-4bpw",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "EXL3:4bpw-TF(164G,双机)/SAGE 2.49bpw(104.5G,单机)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.5.28（双机）/TF v0.6.0 单机尝试",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "2",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "1048576窗",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "104.5G(SAGE)/164G(4bpw,双机)；起服后 head 可用余 ~13G",
    "items_html": []
   },
   {
    "k": "单机 TP1 实测",
    "v_html": "44.3 tok/s（42.9/44.3/45.3）· TTFT 236 ms · prefill 1865 tok/s · 2026-12-12",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单流 61.42→62.45（+1.7%）；8并发 128.91→134.99（+4.7%）；8K/32K prefill 1193.9/1255.8；TTFT 0.183s",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "x-012/x-017/x-041/x-067（2×Spark 实测 C1 54-61）；x-061（RED-SNOW 单机 2.49bpw 27.5-45.2=ExLlama 线）",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "双档权重均已落；单机臂 11-28 判 No-Go；",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-26 DGX Spark 单机尝试：<strong>args 校验过、load 硬拒<\/strong>——TF glm53 CUDA 引擎只读「4-bit mcg-codebook 路由专家」EXL3（Mia 格式），SAGE 2.49bpw 为 bits 2/codebook mul1/scope None 变体，引擎无此 recipe（官方指路 recipe book 自写）。2.49bpw 质量低于在盘 4bpw-TF 双机档。<strong>重启触发条件<\/strong>：上游 TF 加 SAGE recipe，或 exllamav3 发布 sm_121 wheel 且声明 glm53 MoE EXL3 支持（届时=15 分钟纸面核查+装载验证，非建栈立项）。SAGE 104.5G 权重留盘不删。<strong>① DRAFTER=mtp、PARALLEL=1<\/strong>：首启 364s（含算子编译，权重 ~90s）；C1 greedy 关思考 512tok code 59.1/56.4/59.1、prose 45.9/43.6/44.0 tok/s（MTP 每轮 2.0-2.9 token）；T=0.7 开思考 1024tok prose 44.3/48.1、code 49.2/51.0；TTFT 0.18-0.22s；冷 prefill（prompt_tokens/TTFT）8K 1906/1787、16K 1997/1890、32K 1998/2008、64K 1947（34.4s）、128K 1908（70.2s）。<strong>② --no-drafts --parallel 4<\/strong>（重启 121s）：C1 37.4(code)/37.2(prose)；C2 每路 26.7-27.6、聚合 52.9/54.3；C4 每路 18.4-18.6、聚合 73.1/73.4；prefill 8K 2067、32K 2151、128K 2089（64.0s）；同批 8 条提示单发/4 并发/再单发逐字节一致；解码旁 33K 冷 prefill：36.96→20.00 tok/s、最长 token 间隔 0.111→0.219s。功能冒烟 7/7。MTP 对无草稿单流：code +56%、prose +20%；head 最低可用内存 ~12G（128K prefill 期间）。prefill 与 README 表（8K 1952/32K 1979/128K 1838）同口径大致相当。新配方 GLM-5.3-Flash-DGX-Sparks-1104@6c55c20d（TensorFold 1.1.9 Zig 引擎，须在 GB10 上 docker build）未做。<strong>2026-12-12 单机 TP1 实测（77.35 X10 · N1X 120G）<\/strong>：TensorFold 1.3.0 + EXL3 2.5bpw + DFlash2 4bit，KV fp8 页池、L2PF=1、ABSORB_MMA=1、PARALLEL=4、32K。sparkDash prose 协议（T=1·thinking on·top_k 20·400 tok）三次 <strong>42.9/44.3/45.3 tok/s<\/strong>、TTFT 230–239 ms；11.3K prefill <strong>1865 tok/s<\/strong>；prefill 满载 104 W。🔴<strong>决定性变量=引擎启动余量<\/strong>：启动时余量 1.7 GiB（宿主服务在跑）→ 25–30 tok/s、TTFT 345 ms、prefill 1235、76 W（静默降级约 35%，无警告）；先释放到 ≥2 GiB 再启动 → 41–45 tok/s、prefill 1865。DFlash2 接受率 64–77%（2.7–3.3 tok/round），两种状态都正常，非瓶颈；也非 N1X 功耗墙（140 W 为 SoC 总 TDP，<code>nvidia-smi -pl<\/code> 全 N/A）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-26 DGX Spark 单机尝试：<strong>args 校验过、load 硬拒<\/strong>——TF glm53 CUDA 引擎只读「4-bit mcg-codebook 路由专家」EXL3（Mia 格式），SAGE 2.49bpw 为 bits 2/codebook mul1/scope None 变体，引擎无此 recipe（官方指路 recipe book 自写）",
   "2.49bpw 质量低于在盘 4bpw-TF 双机档",
   "<strong>重启触发条件<\/strong>：上游 TF 加 SAGE recipe，或 exllamav3 发布 sm_121 wheel 且声明 glm53 MoE EXL3 支持（届时=15 分钟纸面核查+装载验证，非建栈立项）",
   "SAGE 104.5G 权重留盘不删",
   "<strong>① DRAFTER=mtp、PARALLEL=1<\/strong>：首启 364s（含算子编译，权重 ~90s）",
   "C1 greedy 关思考 512tok code 59.1/56.4/59.1、prose 45.9/43.6/44.0 tok/s（MTP 每轮 2.0-2.9 token）",
   "T=0.7 开思考 1024tok prose 44.3/48.1、code 49.2/51.0",
   "TTFT 0.18-0.22s",
   "2026-12-12 单机 TP1（N1X）：44.3 tok/s（42.9/44.3/45.3）、TTFT 236 ms、prefill 1865 tok/s；启动余量 <2 GiB 会静默降至 ~30 tok/s"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "ace-music-v1-flash": {
  "slug": "ace-music-v1-flash",
  "title": "ACE Music V1 Flash",
  "measured": "2026-12-12",
  "facts": [
   {
    "k": "类别",
    "v_html": "music",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "约 5.2B（LM 2B + DiT ~2.9B + 解码器 ~0.36B）",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "bf16（3.7 + 5.5 + 0.7 GiB，合计 ≈9.9 GiB）",
    "items_html": []
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 0.35 + PyTorch 2.14 CUDA",
    "items_html": []
   },
   {
    "k": "音频",
    "v_html": "48 kHz 立体声（FLAC）",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "模型 ~9.9G；服务常驻",
    "items_html": []
   },
   {
    "k": "实测（RTX Spark）",
    "v_html": "173s 中文歌词歌曲 161s 墙钟（RTF 0.93） · LM 4327 tok/149s · 2026-12-12",
    "items_html": []
   },
   {
    "k": "ACE-Step 关系",
    "v_html": "由其派生（LM planner + DiT），非同一模型",
    "items_html": []
   }
  ],
  "highlights_html": [
   "ACE Music v1 Flash 是 ACE Music v1 的本地推理版，不是 ACE-Step 1.5 的同款模型",
   "RTX Spark：173s 中文歌词歌曲 161s 墙钟（RTF 0.93），人声初听通过",
   "首次启动 DiT Triton 编译约 13 分钟；Triton 3.8（建议 3.9+）、causal_conv1d 未装"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "架构沿用 ACE-Step 1.5 的「语言模型规划 + DiT」路线，但权重与模型不同。"
     },
     {
      "t": "p",
      "html": "ACE Music v1 Flash 是 ACE Music v1 的本地推理版：LM 为 Qwen3.5-2B 改造的 looped transformer，先写计划/乐谱/音乐 token，再由 DiT 与 48 kHz 解码器出声，支持歌词与 30 种语言演唱。"
     }
    ]
   },
   {
    "h_html": "与 ACE-Step 1.5 的关系",
    "level": 2,
    "blocks": [
     {
      "t": "p",
      "html": "ACE Music 官方致谢写明 ACE-Step 1.5 是「本项目由之生长出来的项目：语言模型规划器在前、DiT 在后」。两者同属 ACE Studio 系，但 ACE-Step 1.5 是独立的 2.4B 扩散模型（DiT + Qwen3-Embedding TE + 5Hz LM），Flash 则是 ACE Music v1 的本地版，权重、LM 与解码链路都不同。ACE Music 自带的参考报告也把 ACE-Step 1.5 XL turbo 作为对照基线。"     },
     {
      "t": "p",
      "html": "耗时不可直接比较：Ace-Step 1.5 以 5 Hz 规划 token + turbo DiT 生成（147 上 180 s 歌曲 P50 4.42 s），ACE Music 以 25 Hz 音乐 token 自回归生成（本机 4327 token / 149 s）。模型类别、质量定位与实测条件都不同，榜单只并排、不混排。"
     }
    ]
   },
   {
    "h_html": "实测条件",
    "level": 2,
    "blocks": [
     {
      "t": "p",
      "html": "RTX Spark（N1X 120G）：中文歌词 173s 歌曲，墙钟 161s；LM 4327 tokens/149s（29 tok/s），DiT+decoder 约 10s；纯音乐对照 149s 歌曲 138s 墙钟。Triton 3.8（建议 3.9+）、causal_conv1d 未安装、DeepGEMM 因缺 nvcc 禁用，均可能拖慢速度。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "gpt-oss-120b": {
  "slug": "gpt-oss-120b",
  "title": "gpt-oss-120b",
  "measured": null,
  "facts": [
   {
    "k": "类别",
    "v_html": "extra",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "120B-A5.1B MXFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "MXFP4 原生(61G)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "vLLM 实测线",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "61G 权重；峰≈94G(gmu.78)",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-26 坏片定位修复+全臂复测完成",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "indextts-2.5": {
  "slug": "indextts-2.5",
  "title": "IndexTTS-2.5",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "TTS",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "0.8B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "主权重 5.2G + w2v-bert 2.3G + BigVGAN 3.4G；bf16；加载后宿主可用内存降约 7.3G，CUDA 峰值分配 4.98G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "中短 1.30→0.49s（2.66×）；英短 1.67→0.60s（2.81×）；长句 9.52→2.06s（最高 4.62×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成（路线 B）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "GB10 sm_121。调用=<code>IndexTTS2(cfg_path, model_dir, use_bf16=True, use_cuda_kernel=False)<\/code>（use_cuda_kernel=False 是官方 CLI 默认；不传则缺省 True，会 JIT 编 BigVGAN 的 CUDA 核——本镜像缺 cuda_profiler_api.h/Python.h，编译失败后回退）。口径：时延=<code>tts.infer<\/code> 调用墙钟（文本归一化+GPT 生成→s2mel→BigVGAN，到拿全 22050Hz 音频，不落盘），热态串行 P50/P95；参考音频=官方示例 examples/voice_01.wav（sha256 e33e6ee0107a1dd5）。<strong>中文短句<\/strong>（18 字）→ 4.23s 音频：P50 1578.0ms/P95 1616.7ms（n=10，首请求 19.26s 为预热），RTF 0.373；<strong>中文长段<\/strong>（约 66 字）→ 13.05s：4817.2/5197.8ms（n=5），RTF 0.369；<strong>英文短句<\/strong>（44 字符）→ 2.83s：1170.7/1203.8ms，RTF 0.413。官方分阶段耗时（热态一次）：短句 GPT 生成 0.88s / s2mel 0.50s / BigVGAN 0.12s；长段 3.21 / 1.32 / 0.43s。流式首块与整段几乎同刻（短句首块 1538.7ms 时已是 3.87s 音频；长段 5080ms/12.66s）——该版本对 120 token 以内的文本不提前出首块。4 线程并发（同实例、中文短句；非官方服务形态，仅作参考）0.51 条/s（各轮 0.42–0.55，单条 4.9–9.4s），线程互拖严重。<strong>加载 422s<\/strong>（两轮一致 426/422s），耗时在 Wav2Vec2-Bert 的 <code>.to(cuda)<\/code>：把 transformers 的 safetensors 读取换成 os.pread 也无效，而随机初始化的同结构模型 <code>.to(cuda)<\/code> 只要 0.09s——根因未定位。⚠ 坑：① 官方前端在 Linux 上 import WeTextProcessing（pynini 无 aarch64 轮子）——只在 TextNormalizer.load 调用期间临时把 platform.system 伪装成 Darwin 走 wetext；★torch 必须在伪装之前导入（否则 torch 去找 .dylib 报 OSError）；② 官方包对 transformers 钉 4.52.1，系统的 5.17 缺 OffloadedCache；③ 包内有惰性 import（构造时才走 s2mel→dac→audiotools→flatten_dict/tensorboard），只测 <code>import indextts.infer_v2_5<\/code> 会漏，且 pkgutil.walk_packages 会吞掉子包的 ImportError，须按文件枚举模块。对照参考txt #30（中短 0.49s、英短 0.60s、长句 2.06s）=跨 harness 只并排；我方原生 PyTorch 路径明显慢于配方参考。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "GB10 sm_121",
   "调用=<code>IndexTTS2(cfg_path, model_dir, use_bf16=True, use_cuda_kernel=False)<\/code>（use_cuda_kernel=False 是官方 CLI 默认；不传则缺省 True，会 JIT 编 BigVGAN 的 CUDA 核——本镜像缺 cuda_profiler_api.h/Python.h，编译失败后回退）",
   "口径：时延=<code>tts.infer<\/code> 调用墙钟（文本归一化+GPT 生成→s2mel→BigVGAN，到拿全 22050Hz 音频，不落盘），热态串行 P50/P95",
   "参考音频=官方示例 examples/voice_01.wav（sha256 e33e6ee0107a1dd5）",
   "<strong>中文短句<\/strong>（18 字）→ 4.23s 音频：P50 1578.0ms/P95 1616.7ms（n=10，首请求 19.26s 为预热），RTF 0.373",
   "<strong>中文长段<\/strong>（约 66 字）→ 13.05s：4817.2/5197.8ms（n=5），RTF 0.369",
   "<strong>英文短句<\/strong>（44 字符）→ 2.83s：1170.7/1203.8ms，RTF 0.413",
   "官方分阶段耗时（热态一次）：短句 GPT 生成 0.88s / s2mel 0.50s / BigVGAN 0.12s"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "inkling-2-mini": {
  "slug": "inkling-2-mini",
  "title": "Inkling-2-Mini",
  "measured": null,
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "26.4B-A3.4B NVFP4",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "综述",
    "level": 2,
    "blocks": [
     {
      "t": "table",
      "head": [
       "引擎",
       "草稿/量化档",
       "单流",
       "C4",
       "C8",
       "prefill8K",
       "TTFT128",
       "启动"
      ],
      "rows": [
       [
        "<strong>TensorFold<\/strong>（MiaAI 配方，11-26 实测）",
        "DFlash2+fp8KV",
        "<strong>54.3<\/strong>",
        "88.0",
        "131.1",
        "<strong>3407.5<\/strong>",
        "<strong>105.5ms<\/strong>",
        "<strong>19.2s<\/strong>"
       ],
       [
        "sglang（PR#51926 在役候选）",
        "DSpark",
        "~44",
        "—（缺口）",
        "<strong>~362<\/strong>",
        "—",
        "—",
        "4.5min（prefault 后）"
       ]
      ]
     }
    ]
   }
  ],
  "withheld": false
 },
 "kokoro-82m-zh": {
  "slug": "kokoro-82m-zh",
  "title": "Kokoro-82M-v1.1-zh",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "TTS",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "82M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.2",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重 312MB（8181 万参数）；加载后宿主可用内存降约 2.5G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "中文短句 83.5→26.6ms（3.14×）；长句 3.24×；英文短句 30.7ms（3.02×）；流式首字节 3.31×；4并发 15.9→44.3 条/s",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成（中文档+英文档）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（G2P+合成到拿全 24kHz 音频，不含写盘），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>KPipeline（GPU，fp32，24kHz）<\/strong>，中/英文各一条、同一模型（lang_code=z / a）。中文音色 zf_001：中文短句（19 字）→ 4.92s 音频，P50 50.95ms/P95 53.26ms（首请求 1.43s 预热），RTF 0.0103；中文长段（约 70 字）→ 14.97s 音频，184.97/186.34ms，RTF 0.0124；两段文本（换行分块）→ 10.15s 音频，合计 107.41ms，<strong>首块 48.14ms<\/strong>。英文音色 af_maple（43 字符）→ 3.50s 音频，41.40/45.04ms（首请求 64ms），RTF 0.0118。4 线程并发（中文短句，非批处理）13.06/C8 14.95 条/s。三轮复测波动：中文短句 50.65–51.59ms、C4 13.1–15.2 条/s。⚠ 坑：misaki 英文前端初始化会触网下 spaCy 模型（raw.githubusercontent 被重置）——预先从 GitHub Release 装 en_core_web_sm-3.8.0 即可；KPipeline 按 repo id 走 hf_hub_download，本地目录须链成 HF 缓存快照；该仓英文音色只有 af_maple/af_sol（af_heart 不存在）。对照参考txt #28（中文短句 83.5→26.6ms、英文短句 30.7ms、4 并发 15.9→44.3 条/s）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（G2P+合成到拿全 24kHz 音频，不含写盘），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>KPipeline（GPU，fp32，24kHz）<\/strong>，中/英文各一条、同一模型（lang_code=z / a）",
   "中文音色 zf_001：中文短句（19 字）→ 4.92s 音频，P50 50.95ms/P95 53.26ms（首请求 1.43s 预热），RTF 0.0103",
   "中文长段（约 70 字）→ 14.97s 音频，184.97/186.34ms，RTF 0.0124",
   "两段文本（换行分块）→ 10.15s 音频，合计 107.41ms，<strong>首块 48.14ms<\/strong>",
   "英文音色 af_maple（43 字符）→ 3.50s 音频，41.40/45.04ms（首请求 64ms），RTF 0.0118"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "lfm2.5-24b": {
  "slug": "lfm2.5-24b",
  "title": "LFM2.5-24B-A2B",
  "measured": null,
  "facts": [
   {
    "k": "类别",
    "v_html": "extra",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "24B-A2.45B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "bf16(45G)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "vLLM 实测线",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "45G 权重(gmu.45)",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-26 全标准臂；vLLM 原生认 LFM 架构",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "minicpm5-2b": {
  "slug": "minicpm5-2b",
  "title": "MiniCPM5-2B",
  "measured": "2026-11-25",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "2B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "BF16（4.7GiB 单片）；GGUF Q8/Q4_K_M/NVFP4",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.8 / vLLM 实测线；llama.cpp b11221",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "4.7G 权重；峰≈54G(gmu.45)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单流 79.24→85.54（+8.0%）；1.5K TTFT 330.6→183.2ms（-44.6%）；5K TTFT 1.20→0.68s（-43.2%）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-25 vLLM 实测完成；",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "C8 聚合 391.0；prefill8K 冷 12500（引擎 /metrics 隔离）；TTFT128 26.7ms/TTFT8192 659.3ms<strong>；smoke 17×23 ✓。口径=自建 harness（沿同族脚本+补 C4 臂：temp1.0/top_p0.95/top_k20/ignore_eos；C4/C8=Barrier 聚合 median3/5）。⚠ 与 pi-H3 smoke(45G) 共栖；对照参考txt #12（单流 85.5/TTFT5K 680ms）=跨 harness 只报对照不断言（我方 TTFT8K 659ms≈其 5K 680ms 量级）。原配方(TF 系)未复现=双轨记账；计时=固定输出 256 token（ignore_eos、temperature 0、流式），先一次不计时预热，并发 1/2/4/8 每档 c×4 个请求；前四档 3 遍取中位数，Ttimms 转换版只测 1 遍；单流解码=/metrics 的 tokens_predicted 增量÷解码计时增量，并发 8 合计=该档单请求引擎速率×8；提示=中文技术支持对话 1009–1088 token。读数（单流 / 并发 8 合计，tok/s）：Q8_0 89.4/433.6；Q4_K_M 129.1/563.5；WhiskyAKM NVFP4 144.9/626.3；axteam NVFP4A16 转换件 124.3/535.8；Ttimms NVFP4 转换件 124.1/561.7（n=1）。（三个 NVFP4 件里，axteam 与 Ttimms 两份是只量化权重的 NVFP4 W4A16）并发 1/2/4 各遍相差 ±1% 以内，并发 8 波动大。NVFP4 在 GB10 上默认是 4 位激活；同一文件改 8 位激活的三遍中位数：WhiskyAKM 144.3/591.1、axteam 124.0/516.3。GB10 整机内存峰值未采；有的是 llama-server 进程显存峰值（台架配置：上下文 65536、8 槽；nvidia-smi 逐进程读数，统一内存下即它实际占走的内存）：Q8_0 5233 / Q4_K_M 4297 / WhiskyAKM NVFP4 4225 / axteam 转换件 4525 / Ttimms 转换件 4525 MiB（第三方清单已复算，一致）。首次启动 3s、第二次 2s 就绪；MemAvailable 9.8→7.5G，停后 9.7G；17×23 答 391，工具调用解码 133tok/s，150 字短文 129/133tok/s；配方 1917 字节、sha256 6818e9e4…、本机签名校验通过；停后端口与容器回收干净，两个在役实例未重启。各跑法的键、环境变量与读数已逐个对过（124.3/535.8 是 axteam 转换件默认 4 位激活那一组）。签名有效与该机的各项读数出自其日志，未另行登录复核。<\/strong>逐项对账<strong>：① 文件身份对上游一致——openbmb/MiniCPM5-2B-GGUF 的 Q8_0（2,679,710,688B，sha256 c5415f89…）与 Q4_K_M（1,561,318,368B，ec2d5801…）对 ModelScope 清单（配方按 Hub 提交 8ad02b78… 取源，ModelScope 按文件修订列出，两边字节数与 sha256 相同），WhiskyAKM NVFP4（1,490,357,184B，57bd0d29…）对 HF 清单；<\/strong>",
    "items_html": []
   }
  ],
  "highlights_html": [
   "C8 聚合 391.0",
   "prefill8K 冷 12500（引擎 /metrics 隔离）",
   "TTFT128 26.7ms/TTFT8192 659.3ms****",
   "smoke 17×23 ✓",
   "口径=自建 harness（沿同族脚本+补 C4 臂：temp1.0/top_p0.95/top_k20/ignore_eos；C4/C8=Barrier 聚合 median3/5）",
   "⚠ 与 pi-H3 smoke(45G) 共栖",
   "对照参考txt #12（单流 85.5/TTFT5K 680ms）=跨 harness 只报对照不断言（我方 TTFT8K 659ms≈其 5K 680ms 量级）",
   "原配方(TF 系)未复现=双轨记账"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "minimax-h3": {
  "slug": "minimax-h3",
  "title": "MiniMax-H3 / pi-H3",
  "measured": null,
  "facts": [
   {
    "k": "状态",
    "v_html": "在产",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "33B INT8",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [],
  "withheld": true
 },

 "qwen-image-21-turbo": {
 "slug": "qwen-image-21-turbo",
 "title": "Qwen-Image 2.1 Turbo",
 "measured": "2026-12-13",
 "facts": [
  {
   "k": "类别",
   "v_html": "图像",
   "items_html": []
  },
  {
   "k": "参数 / 架构",
   "v_html": "≈16B（DiT ≈7.1B + Qwen3-VL 文本编码器 ≈8.7B + VAE ≈0.34B）",
   "items_html": []
  },
  {
   "k": "量化",
   "v_html": "bf16（30.26 GiB）",
   "items_html": []
  },
  {
   "k": "引擎",
   "v_html": "diffusers 0.43.0 QwenImage21Pipeline + raytone/qwenimage 服务（RM qwenimage 引擎）",
   "items_html": []
  },
  {
   "k": "TP",
   "v_html": "1",
   "items_html": []
  },
  {
   "k": "上下文",
   "v_html": "—",
   "items_html": []
  },
  {
   "k": "内存占用",
   "v_html": "峰值 36.9 GiB（1024²）/ 40.1 GiB（1536×1024）/ 56.5 GiB（2048²）",
   "items_html": []
  },
  {
   "k": "来源与许可",
   "v_html": "ModelScope Qwen/Qwen-Image-2.1-Turbo（diffusers 格式）。<strong>Qwen Research License：仅研究/评估，商用须另行授权</strong>。",
   "items_html": []
  },
  {
   "k": "我方实测",
   "v_html": "2026-12-13 1× RTX Spark N1X（77.35），bf16，权重自带 sample_sigmas（8 步）、true_cfg_scale 1.0、KV cache 开、固定 seed 20261213。同条件分辨率对照（同 prompt/seed、8 步、暖态，交替各 4 发）：480p 848×480 P50 5.16s；480² 2.45s；1024² 12.67s。RM 服务 API 暖态：1024² 14.64 / 12.84 / 13.21 / 13.18s（P50 13.2s，见首轮口径）；1536×1024：19.69 / 18.55s；2048²：55.72s。裸管线（容器内直跑）1024² 暖态 12.15–12.23s，transformer torch.compile 后 9.27–9.35s（首图含编译约 40s）。加载 4s；峰值显存按 1024²/1536×1024/2048² 分别 36.9/40.1/56.5 GiB。KV cache 开/关在 1024² 上无差别（12.20 vs 12.15s）。",
   "items_html": []
  }
 ],
 "highlights_html": [
  "480p(848×480) RM API 暖态 P50 <strong>5.16s</strong>（同条件 480² 2.5s / 1024² 12.7s，交替各 4 发）",
  "1024²（8 步 turbo）暖态 P50 12.7s；裸管线 12.15s；transformer torch.compile 后 <strong>9.3s</strong>",
  "1536×1024 19.1s；2048² 55.7s——2048² 时峰值 56.5 GiB，仍在 120G UMA 内",
  "KV cache 开关在 1024² 无可见差别；主要成本是文本编码（Qwen3-VL，17.5 GiB）与 8 步去噪",
  "先 clone 掉 safetensors mmap 视图再 .to(cuda)：该平台上从文件映射页做 H2D 只有 ~5 MB/s，直接迁移会让加载耗时数分钟",
  "许可：Qwen Research License（研究/评估）；对外提供服务前须由 owner 决定商用授权"
 ],
 "sections": [
  {
   "title": "总览",
   "html": "Qwen-Image-2.1-Turbo 是通义 Qwen-Image 的 8 步蒸馏版本（diffusers 格式，bf16，30.26 GiB）。本条目在 77.35 上用 RM 的 <code>qwenimage</code> 引擎（diffusers 0.43 管线 + 本地 raytone/qwenimage 服务）验证：<code>recipe apply</code> 后约 30s 就绪，<code>POST /v1/images/generations</code> 返回 b64 PNG。"
  },
  {
   "title": "实测与优化",
   "html": "分辨率-时延（暖态，单请求）。同条件矩阵（同 prompt/seed、8 步、交替各 4 发）：480p 848×480 <strong>5.16s</strong>；480² 2.45s；1024² 12.67s。其余档：1024² 13.2s（首轮 API P50）/ 12.15s（裸管线）/ 9.3s（torch.compile）；1536×1024 19.1s；2048² 55.7s。优化项按收益排序：transformer torch.compile（约 −24%）、避免 mmap 视图直迁（把分钟级加载降回秒级）、保持 KV cache 默认开。未验证：fp8 文本编码器、其他采样表、LoRA（权重为 8 步蒸馏，官方未评估其他采样表）。"
  },
  {
   "title": "口径与许可",
   "html": "计时=服务端单张生成（含文本编码与 VAE 解码，不含 HTTP 与排队）；与 Mac MPS 的读数不可直接比（不同后端与内存体系）。权重的 ModelScope 快照按 model_index.json 的修订号固定；许可证为 Qwen Research License，仅限研究与评估，商用须另行授权。"
  }
 ]
},
 "minimax-h3-image": {
  "slug": "minimax-h3-image",
  "title": "MiniMax-H3-Image",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "图像",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "33.1B INT8",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.7",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 45.9GiB（int8 DiT 19.5+int8 文本编码器 25.3+VAE 1.1）；宿主可用内存峰值降 47.5/48.0/48.5GiB（1024²/2048²/4096²）；开提示词增强约 57GiB",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "2048×2048 6 步 13.54→7.84s（1.73×）；显存峰值降 39.8GB",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "未常驻（测完即停）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "权重=ModelScope <code>Comfy-Org/MiniMax-H3-Image<\/code>（9 文件 95.1GiB，全 sha256 对清单 9/9）。工作流=官方 T2I：UNETLoader+CLIPLoader(type minimax)+VAELoader(fp16)+MiniMaxH3ImageConditioning+ConditioningZeroOut+KSampler（6 步/CFG 1/euler/simple/denoise 1）+VAEDecode。计时口径：pipe=WS 收到 execution_start 到开始存盘（文本编码+采样+VAE 解码，不含 HTTP 与 PNG 写盘）；全程=POST 到 execution_success，比 pipe 多 0.1–1.7s；每档 10 次（4096² 为 5 次）轮换 4 条提示词，三条短提示词（31/94/207 字符）合并给 P50/P95、官方默认提示词（3308 字符）单列；文本编码命中节点缓存的 1 次不计入时延。<strong>四臂主表（P50/P95，秒，全部出图）<\/strong>——<strong>A=官方默认<\/strong>（int8_convrot DiT 19.5GiB+int8_convrot 32B 文本编码器 25.3GiB）：1024² 短 4.07/4.21（n=7）、长 7.60/7.68；2048² 短 14.73/14.99（n=8）、长 20.68/20.74；4096² 短 78.47/78.59（n=4）、长 84.35（n=1）；B=int8 DiT+nvfp4_awq 文本编码器（14.6GiB）：1024² 3.68/3.70、长 7.32；2048² 14.32/14.63、长 20.38；C=w4a8 DiT（11.7GiB）+int8 文本编码器：1024² 4.94/5.00、长 8.81；2048² 14.87/15.09、长 18.98；D=w4a8 DiT+nvfp4 文本编码器：1024² 4.58/4.60、长 8.52；2048² 14.51/14.57、长 18.76（B/C/D 每档 10 张，未测 4096²；长提示词列只有 P50）。分段（A 臂短提示词，1024²→4096²）：文本编码 1.90s、采样 2.03→12.25→74.48s、解码 0.14→0.57→2.11s；换 nvfp4 文本编码器编码少约 0.4s（长提示词 4.0→3.7s）；换 w4a8 DiT 在 1024² 采样慢约 0.9s，2048² 短提示词持平、长提示词快约 1.7s。<strong>内存<\/strong>（宿主 MemAvailable 峰值降）：A 47.5/48.0/48.5GiB，B 40.4，C 43.1，D 33.1GiB；app.slice PSI some avg10 峰值 0.50，systemd-oomd 0 次。<strong>批并发<\/strong>：不支持——一次 4 张（RepeatLatentBatch）时 KSampler 报 <code>MiniMax H3 supports batch size 1<\/code>；多请求并发未测。启动：进程到 /system_stats 4s；首图 1024²（含权重加载）该机首次 20.77s、权重预读 5–6s 后 7.09s。<strong>A 臂+提示词增强（官方模板默认开启的路径；补充项，不入四臂主表）<\/strong>：Qwen3.5-9B w4a8（6.8GiB）带思考先扩写、再生成，2048² n=5（四条提示词轮换）：扩写 P50 88.3s（68.9–111.7s；每张生成约 4000–6000 token 含思考，服务端进度条约 59 token/s，上限 8192）、其后文本编码 2.1s/采样 13.5s/解码 0.6s，pipe P50 104.6s/P95 128.3s，全程 P50 105.0s——约为同分辨率不增强的 7 倍；可用内存峰值降 55.9–56.9GiB（多约 9–10GiB）；PSI 峰值 0。两轮修复均为我方测量客户端自身缺陷（解析执行历史的格式、末尾写结果文件解包），逐次落盘的记录未丢。对照参考txt #48（2048² 6 步 7.84s）与官方 SGLang 路线 DGX Spark 数字（2K 16.21s、4K=4736×3552 84.96s）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "权重=ModelScope <code>Comfy-Org/MiniMax-H3-Image<\/code>（9 文件 95.1GiB，全 sha256 对清单 9/9）",
   "工作流=官方 T2I：UNETLoader+CLIPLoader(type minimax)+VAELoader(fp16)+MiniMaxH3ImageConditioning+ConditioningZeroOut+KSampler（6 步/CFG 1/euler/simple/denoise 1）+VAEDecode",
   "计时口径：pipe=WS 收到 execution_start 到开始存盘（文本编码+采样+VAE 解码，不含 HTTP 与 PNG 写盘）",
   "全程=POST 到 execution_success，比 pipe 多 0.1–1.7s",
   "每档 10 次（4096² 为 5 次）轮换 4 条提示词，三条短提示词（31/94/207 字符）合并给 P50/P95、官方默认提示词（3308 字符）单列",
   "文本编码命中节点缓存的 1 次不计入时延",
   "<strong>四臂主表（P50/P95，秒，全部出图）<\/strong>——<strong>A=官方默认<\/strong>（int8_convrot DiT 19.5GiB+int8_convrot 32B 文本编码器 25.3GiB）：1024² 短 4.07/4.21（n=7）、长 7.60/7.68",
   "2048² 短 14.73/14.99（n=8）、长 20.68/20.74"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "muse-glimmer-30b": {
  "slug": "muse-glimmer-30b",
  "title": "Muse-Glimmer-30B",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "extra",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "30B NVFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "NVFP4(23.4G)+草稿(5.1G)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "vLLM 0.30.0 配方镜像 8a69ffad+DFlash16",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "131072",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "27.1GiB 加载；gmu.42；宿主可用内存最低 58.1G",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 引擎直起（权重 RedHatAI/Muse-Glimmer-30B-NVFP4@e83ead54 3 件 LFS sha256 对 HF；草稿 meta-models/Muse-Glimmer-30B-assistant@e8192f3a sha256=HF（经 ModelScope 镜像仓）；gmu 0.42/kv fp8_e4m3/len 131072/DFlash 16 tok）：<strong>贪心单流 139.5（134.9–144.2）；采样单流 131.7 中位（22.7–136.8，双峰）；C4 370.4–425.2；C8 中位 150.8、最佳 715.6；prefill8K 3171 tok/s；TTFT128 243.8ms/8192 2596ms；smoke 17×23 ✓、工具调用 ✓<\/strong>。⚠<strong>速度取决于草稿接受率<\/strong>：标准臂的重复短语提示上接受 15.7/16（98%）⇒ 合成数字偏高；<strong>真实对话（code/prose/chat，思考恒开）仅 21.7–35.2 tok/s，接受 1.6–3.1/16<\/strong>；全程草稿 token 接受率 38%。并发梯子（3 轮中位/最佳）：C1 122.3；C2 227.7；C4 429.2；C6 556.3（另一轮 133）；C8 715.6（另两轮 120–142，因 1–2 条流接受率塌到 15–23 tok/s 拖长墙钟）；C12 206.7；C16 271.9。补测：1024tok 采样长解码 23.1/42.6；prefill 阶梯 16K 3098/32K 2919/64K 2569 tok/s（随机 token）。⚠<strong>首 token 停顿<\/strong>：未缓存且短于约 18 个词（≈20 tok）的提示首请求 TTFT≈10s（12/14/16 词 6/6 复现，20 词起 0.21s）；大形状首命中 3–12s；热态 TTFT 0.21–0.34s。模板无思考开关（enable_thinking 被忽略），流式思考文本在 delta.reasoning（非 reasoning_content）。KV 池 1,861,204 tok。⚠ 启动 48.5 分钟（主权重 1686s+草稿 1004s+编译/图捕获 3.5 分钟）——根因=safetensors 的 MAP_SHARED mmap 页首次 GPU 访问≈5MB/s（匿名内存/pread 同字节 10GB/s）。对照：Thor 参考约 32 tok/s（与我方真实对话档同量级）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 引擎直起（权重 RedHatAI/Muse-Glimmer-30B-NVFP4@e83ead54 3 件 LFS sha256 对 HF；草稿 meta-models/Muse-Glimmer-30B-assistant@e8192f3a sha256=HF（经 ModelScope 镜像仓）；gmu 0.42/kv fp8_e4m3/len 131072/DFlash 16 tok）：<strong>贪心单流 139.5（134.9–144.2）<\/strong>",
   "采样单流 131.7 中位（22.7–136.8，双峰）",
   "C4 370.4–425.2",
   "C8 中位 150.8、最佳 715.6",
   "prefill8K 3171 tok/s",
   "TTFT128 243.8ms/8192 2596ms",
   "smoke 17×23 ✓、工具调用 ✓****",
   "⚠<strong>速度取决于草稿接受率<\/strong>：标准臂的重复短语提示上接受 15.7/16（98%）⇒ 合成数字偏高"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "nemotron-3-diarization": {
  "slug": "nemotron-3-diarization",
  "title": "Nemotron-3-Diarization",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "分离",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "678M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 678M；加载后宿主可用内存降约 0.9G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "5s 24.1→11.5ms（2.10×）；60s 576.3→156.1ms（3.69×）；300s 3.19→0.83s（3.86×）；4并发 4.23×（480× RT）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，transformers 5.24.1，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>AutoModelForAudioFrameClassification + extract_speaker_dict<\/strong>；输入=三段不同来源语音拼接（中文 4.2s → 英文 5.5s → 英文 15.1s，共 24.8s；换人点 4.2s/9.75s），长音频由其平铺。<strong>离线<\/strong>：5s P50 7.17ms/P95 8.35ms（≈699× 实时）；24.8s 19.21/20.97ms（≈1291×），5 段、说话人切换落在 5.06s/10.15s（与拼接点吻合，段内有静音）；60s 55.03/56.34ms；300s 275.38/276.18ms（≈1089×）。<strong>流式 low_latency<\/strong>（官方示例逻辑）：24.8s 音频 34 块，每块算力 P50 8.76ms/最大 14.71ms，全程算力合计 316ms，每块需等待的音频 1040ms（配置值，不含算力）。4 线程并发（非批处理，24.8s）46.47/C8 38.05 条/s。对照参考txt #27（5s 24.1→11.5ms、60s 576.3→156.1ms、300s 3.19→0.83s、4 并发 480×RT）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，transformers 5.24.1，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>AutoModelForAudioFrameClassification + extract_speaker_dict<\/strong>",
   "输入=三段不同来源语音拼接（中文 4.2s → 英文 5.5s → 英文 15.1s，共 24.8s；换人点 4.2s/9.75s），长音频由其平铺",
   "<strong>离线<\/strong>：5s P50 7.17ms/P95 8.35ms（≈699× 实时）",
   "24.8s 19.21/20.97ms（≈1291×），5 段、说话人切换落在 5.06s/10.15s（与拼接点吻合，段内有静音）",
   "60s 55.03/56.34ms"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "nemotron-3.5-bolt": {
  "slug": "nemotron-3.5-bolt",
  "title": "Nemotron 3.5 Bolt",
  "measured": null,
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "E4B IQ2",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [],
  "withheld": true
 },
 "nemotron-3.5-lightning": {
  "slug": "nemotron-3.5-lightning",
  "title": "Nemotron-3.5-Lightning-30B-A3B",
  "measured": "2026-11-28",
  "facts": [
   {
    "k": "类别",
    "v_html": "extra",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "30B-A3B NVFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "NVFP4(21.58G)+DSpark 草稿(1.35G)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "sglang 配方镜像 a04d9a1a+DSPARK",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "1048576",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "22.9G 权重；gmu.6；宿主可用内存最低 39.6G",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-28 实测完成（草稿非钉版，见卡）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-28 DGX Spark 引擎直起（权重 nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4@bee75962，21.58G/69 文件；mem-fraction-static 0.6、mamba-ssm-dtype float16、cuda-graph-max-bs-decode 4、DSPARK block 3/4 draft tokens）：<strong>单流 110.1（256tok 采样 median8，95.9–155.8）；C4 聚合 209.6（188.7–244.8，每流 48–86）；C8 聚合 298.0（284.7–326.9，每流 37–61）；prefill8K 5192 tok/s（TTFT 口径）；TTFT128 103.8ms/8192 1577.7ms；smoke 17×23 ✓、工具调用 ✓<\/strong>。场景臂（512tok，2 seed 中位；thinking on/off × 贪心/采样）：code 125.9–128.7；prose 92.4–105.6；chat 103.5–143.9；accept len 2.3–3.45。补测：贪心单流 152.3–152.6（accept≈3.9）；1024tok 采样长解码 91.8/99.2；prefill 阶梯（随机 token）4K 5294/8K 5343/16K 4701/32K 4596/64K 3746/128K 2746 tok/s；KV 池 2,926,825 tok。⚠ 草稿=HF main rev 6d127b50（model.safetensors sha256 8eef955e…），<strong>非配方钉版 8a017711（27e32253…；另一分发渠道有，下载中）<\/strong>——两版同尺寸不同内容，钉版对照待补。⚠ 启动税 55 分钟：load_weight 3068s/ready 3294s——引擎线程每条小 H2D 拷贝≈100ms、自旋于 cuMemcpyHtoDAsync；<strong>根因（11-29 定）=safetensors 的 MAP_SHARED mmap 页首次 GPU 访问≈5MB/s<\/strong>（同字节改匿名内存/pread/MAP_PRIVATE 为 10GB/s；NCCL/gloo/侧流/分配器均已排除）⇒ 重启一次≈1 小时，DSPARK off 臂未测；规避：vLLM 侧 <code>--safetensors-load-strategy eager<\/code> 已验证（Qwen3-ASR-0.6B 权重加载 0.82s vs lazy 63.5s）；sglang 侧=官方参数 <code>--weight-loader-disable-mmap<\/code>（11-29 在同镜像上验证加载提速：Hy-MT2 3.2GB 0.65–0.96s、8.6GB 1.7–2.6s；仅加载阶段，本款未用它复测）。对照：Thor 参考约 130 tok/s（跨 harness 不可比）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-28 DGX Spark 引擎直起（权重 nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4@bee75962，21.58G/69 文件；mem-fraction-static 0.6、mamba-ssm-dtype float16、cuda-graph-max-bs-decode 4、DSPARK block 3/4 draft tokens）：<strong>单流 110.1（256tok 采样 median8，95.9–155.8）<\/strong>",
   "C4 聚合 209.6（188.7–244.8，每流 48–86）",
   "C8 聚合 298.0（284.7–326.9，每流 37–61）",
   "prefill8K 5192 tok/s（TTFT 口径）",
   "TTFT128 103.8ms/8192 1577.7ms",
   "smoke 17×23 ✓、工具调用 ✓****",
   "场景臂（512tok，2 seed 中位；thinking on/off × 贪心/采样）：code 125.9–128.7",
   "prose 92.4–105.6"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "pp-doclayoutv3": {
  "slug": "pp-doclayoutv3",
  "title": "PP-DocLayoutV3",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "版面",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "33M FP32",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.2",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重 127MB（3318 万参数）；加载后宿主可用内存降约 0.5G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单图 38.98→11.38ms（3.43×，GPU 4.25×）；双图 80.32→21.43ms（3.75×）；全 6 组 3.11-4.34×",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成（无 aarch64 paddlepaddle-gpu，未走 Paddle 引擎）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>AutoModelForObjectDetection（fp32）+ post_process_object_detection(threshold 0.3)<\/strong>，输入=官方 layout_demo.jpg（1654×2339，Resize 800×800）：<strong>单图 P50 51.68ms/P95 52.22ms（首请求 2.08s 预热），检出 13 框（text/paragraph_title…）<\/strong>；双图批量 114.23ms（57.1ms/图）；4 线程并发 17.56 条/s、8 线程 17.73 条/s。对照参考txt #34（单图 38.98→11.38ms、双图 80.32→21.43ms）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>AutoModelForObjectDetection（fp32）+ post_process_object_detection(threshold 0.3)<\/strong>，输入=官方 layout_demo.jpg（1654×2339，Resize 800×800）：<strong>单图 P50 51.68ms/P95 52.22ms（首请求 2.08s 预热），检出 13 框（text/paragraph_title…）<\/strong>",
   "双图批量 114.23ms（57.1ms/图）",
   "4 线程并发 17.56 条/s、8 线程 17.73 条/s",
   "对照参考txt #34（单图 38.98→11.38ms、双图 80.32→21.43ms）=跨 harness 只并排"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "pp-ocrv6": {
  "slug": "pp-ocrv6",
  "title": "PP-OCRv6",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "OCR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "7.7M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.14",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "det 9.4MB + rec 20.2MB ONNX；预热后宿主可用内存降约 5.4G（含 ORT CUDA 池）",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "Small 短图 4.50→3.91ms（1.15×，C4 449.1 张/s）；登机牌 20.84→18.72ms（1.11×，C4 76.8 张/s）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成（无 aarch64 paddlepaddle-gpu，未装 paddleocr）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（读图→检测→裁剪→批量识别→解码），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>onnxruntime-gpu 1.32.0 CUDAExecutionProvider<\/strong>，前后处理按仓库 inference.yml（det: limit 960/max、32 对齐、ImageNet 归一化、DB thresh 0.2/box 0.45/unclip 1.4 用最小外接矩形近似；rec: 48×320 等比+右补零、(x/255−0.5)/0.5）。⚠ 解码约定=blank 在第 0 类、字典整体后移一格、空格在末类（启动时用已知文本的合成图在 6 种归一化×3 种约定里自动选定，字符重合度 0.938 过闸）。<strong>短图<\/strong>（合成单行英文 900×120）：P50 3.99ms/P95 4.55ms（仅检测 2.79ms），1 框；<strong>官方样例 general_ocr_001.png<\/strong>：16.59/17.46ms（检测 13.87ms），4 框，识别「上海斯格威铂尔大酒店 / 打浦路15号 / …」；<strong>长页<\/strong> layout_demo.jpg：75.94/76.13ms（检测 25.40ms），58 框。4 线程并发：短图 253.6 条/s、样例 79.3、长页 15.1。对照参考txt #37（短图 4.50→3.91ms、登机牌 20.84→18.72ms、C4 449.1 张/s）=跨 harness 只并排（登机牌图未取到）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（读图→检测→裁剪→批量识别→解码），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>onnxruntime-gpu 1.32.0 CUDAExecutionProvider<\/strong>，前后处理按仓库 inference.yml（det: limit 960/max、32 对齐、ImageNet 归一化、DB thresh 0.2/box 0.45/unclip 1.4 用最小外接矩形近似；rec: 48×320 等比+右补零、(x/255−0.5)/0.5）",
   "⚠ 解码约定=blank 在第 0 类、字典整体后移一格、空格在末类（启动时用已知文本的合成图在 6 种归一化×3 种约定里自动选定，字符重合度 0.938 过闸）",
   "<strong>短图<\/strong>（合成单行英文 900×120）：P50 3.99ms/P95 4.55ms（仅检测 2.79ms），1 框",
   "<strong>官方样例 general_ocr_001.png<\/strong>：16.59/17.46ms（检测 13.87ms），4 框，识别「上海斯格威铂尔大酒店 / 打浦路15号 / …」",
   "<strong>长页<\/strong> layout_demo.jpg：75.94/76.13ms（检测 25.40ms），58 框"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3-asr": {
  "slug": "qwen3-asr",
  "title": "Qwen3-ASR",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "ASR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "0.6B/1.7B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.4",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 1.8G/4.5G；宿主可用内存降 63.4G/64.9G(gmu 0.5)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "0.6B 短/长音频 47.3/221.9ms（最高 1.88×）；1.7B 69.2/360.2ms（最高 2.83×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 引擎直起（vLLM 0.30.0 镜像 8a69ffad015f；非流式 /v1/chat/completions，system 提示 <code>&lt;|audio_start|&gt;ASR&lt;|audio_end|&gt;{Chinese|English}<\/code>，temperature 0、max_tokens 1024；16k/16bit 单声道 wav）。输入：asr_zh.wav 4.204s（sha256 46dbc998…）；asr_en_16k.wav 15.051s（48k/24bit 源经 3 点均值抽取转 16k/16bit，sha256 8571c94e…）。<strong>0.6B<\/strong>（Qwen/Qwen3-ASR-0.6B@5eb14417，model.safetensors sha256 79d6cbd4…）：中文 P50 92.0ms/P95 97.8ms（n=20，首请求 126ms）、RTF 0.0219；英文 P50 368.9ms/P95 371.2ms（首请求 383ms）、RTF 0.0245；并发聚合（3 轮中位）中文 C4 38.9/C8 70.9 rps，英文 C4 11.7/C8 21.8 rps；输出 11/49 token，20 次转写逐字一致。<strong>1.7B<\/strong>（Qwen/Qwen3-ASR-1.7B@7278e1e7，2 分片 sha256 对 HF）：中文 P50 227.6ms/P95 228.9ms（首请求 251ms）、RTF 0.0541；英文 P50 954.0ms/P95 959.4ms（首请求 980ms）、RTF 0.0634；中文 C4 18.8/C8 35.0 rps，英文 C4 4.84/C8 9.38 rps。启动：就绪 37s/41s（eager 权重加载 0.4s/2.0s；同机 lazy 档 0.6B 权重加载 63.5s）；KV 池 515,040/501,472 token。同条件另一次单跑（01:12）：0.6B 中文 P50 86.9ms、C4 42.5/C8 74.2 rps。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 引擎直起（vLLM 0.30.0 镜像 8a69ffad015f；非流式 /v1/chat/completions，system 提示 <code>&lt;|audio_start|&gt;ASR&lt;|audio_end|&gt;{Chinese|English}<\/code>，temperature 0、max_tokens 1024；16k/16bit 单声道 wav）",
   "输入：asr_zh.wav 4.204s（sha256 46dbc998…）",
   "asr_en_16k.wav 15.051s（48k/24bit 源经 3 点均值抽取转 16k/16bit，sha256 8571c94e…）",
   "<strong>0.6B<\/strong>（Qwen/Qwen3-ASR-0.6B@5eb14417，model.safetensors sha256 79d6cbd4…）：中文 P50 92.0ms/P95 97.8ms（n=20，首请求 126ms）、RTF 0.0219",
   "英文 P50 368.9ms/P95 371.2ms（首请求 383ms）、RTF 0.0245",
   "并发聚合（3 轮中位）中文 C4 38.9/C8 70.9 rps，英文 C4 11.7/C8 21.8 rps",
   "输出 11/49 token，20 次转写逐字一致",
   "<strong>1.7B<\/strong>（Qwen/Qwen3-ASR-1.7B@7278e1e7，2 分片 sha256 对 HF）：中文 P50 227.6ms/P95 228.9ms（首请求 251ms）、RTF 0.0541"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3-embedding": {
  "slug": "qwen3-embedding",
  "title": "Qwen3-Embedding",
  "measured": null,
  "facts": [
   {
    "k": "类别",
    "v_html": "向量",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "0.6B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.13",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "1.4G 权重(gmu.35)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单条 7.31ms（1.25×）；8 条批量 21.62ms（1.28×）；8K 长文本 178.4ms（1.64×）；冷启 36.0s（4.21×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "C8=376.7rps/批量8条 21.11ms(≈配方打平)；我方=vLLM --runner pooling/1K tok 文本",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3-forcedaligner": {
  "slug": "qwen3-forcedaligner",
  "title": "Qwen3-ForcedAligner",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "对齐",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "0.6B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 1.85G；加载后宿主可用内存降约 1.75G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "中/英短音频 25.7/26.5→8.7/9.0ms（2.95×）；10.93s 韩语 33.4→14.4ms（2.31×）；冷启 75→1.7s",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 5.17.0，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>AutoModelForTokenClassification（bf16，非自回归单次前向）+ prepare_forced_aligner_inputs/decode_forced_alignment<\/strong>，输入=音频+已知转写：中文 asr_zh.wav 4.204s（13 词）P50 22.04ms/P95 23.11ms（首请求 3.48s 预热），末词结束 3.68s；英文 asr_en_16k.wav 15.05s（25 词）30.49/31.88ms，末词结束 11.68s。4 线程并发（非批处理）22.83/C8 21.4 条/s。⚠ AutoProcessor 不认本地路径，须用 repo id（把本地目录链成 HF 缓存快照）；加载 252s=慢加载根因同款（transformers 默认 mmap）。对照参考txt #23（中/英短音频 25.7/26.5→8.7/9.0ms）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 5.17.0，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>AutoModelForTokenClassification（bf16，非自回归单次前向）+ prepare_forced_aligner_inputs/decode_forced_alignment<\/strong>，输入=音频+已知转写：中文 asr_zh.wav 4.204s（13 词）P50 22.04ms/P95 23.11ms（首请求 3.48s 预热），末词结束 3.68s",
   "英文 asr_en_16k.wav 15.05s（25 词）30.49/31.88ms，末词结束 11.68s",
   "4 线程并发（非批处理）22.83/C8 21.4 条/s",
   "⚠ AutoProcessor 不认本地路径，须用 repo id（把本地目录链成 HF 缓存快照）",
   "加载 252s=慢加载根因同款（transformers 默认 mmap）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3-tts-0.6b": {
  "slug": "qwen3-tts-0.6b",
  "title": "Qwen3-TTS-0.6B",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "TTS",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "0.6B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.1",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 2.4G（9.06 亿参数）；加载后宿主可用内存降约 3.0G，压测后降约 6.3G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "中短 918→438ms（2.10×，首音 241→101ms）；长段 2.66×；4并发 1.09→5.93 条/s（5.46×，首音 15.36×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成（原生包）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 4.57.3 + qwen-tts 0.1.1，bf16，GB10 sm_121）。口径：时延=被测函数墙钟（整段合成到拿全 24kHz 音频，不含写盘），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>Qwen3TTSModel.from_pretrained（bf16，sdpa）+ generate_custom_voice<\/strong>，音色 Vivian（中文）/ Ryan（英文）：中文短句（24 字）→ 5.92s 音频，P50 3192.5ms/P95 3756.4ms（n=15，首请求 14.8s 预热），RTF 0.539；中文长段（约 70 字）→ 12.0s，7169.4/7666.4ms，RTF 0.597；指令档（19 字＋「用特别愤怒的语气说」）→ 4.8s，2442.3/2699.0ms，RTF 0.509；英文短句（43 字符）→ 3.68s，2144.3/2911.2ms，RTF 0.583。流式接口首块与整段几乎同刻（各档只出 1 块）——该版本流式不提前出首块。4 线程并发（中文短句，非批处理）0.12 条/s（单条 29–41s）、8 线程 0.07 条/s（单条 102–117s），线程并发互相拖慢严重。⚠ 坑：包启动要系统 sox（镜像没有，apt 装 sox）；Qwen3TTSModel 是组合壳、无 .parameters；未装 flash-attn 走手写 PyTorch 注意力；加载 244.8s=transformers 默认 mmap 慢路径（2.4G 权重）。对照参考txt #31（中短 918→438ms、首音 241→101ms、4 并发 1.09→5.93 条/s）=跨 harness 只并排；我方原生包路径明显慢于配方参考。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 4.57.3 + qwen-tts 0.1.1，bf16，GB10 sm_121）",
   "口径：时延=被测函数墙钟（整段合成到拿全 24kHz 音频，不含写盘），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>Qwen3TTSModel.from_pretrained（bf16，sdpa）+ generate_custom_voice<\/strong>，音色 Vivian（中文）/ Ryan（英文）：中文短句（24 字）→ 5.92s 音频，P50 3192.5ms/P95 3756.4ms（n=15，首请求 14.8s 预热），RTF 0.539",
   "中文长段（约 70 字）→ 12.0s，7169.4/7666.4ms，RTF 0.597",
   "指令档（19 字＋「用特别愤怒的语气说」）→ 4.8s，2442.3/2699.0ms，RTF 0.509",
   "英文短句（43 字符）→ 3.68s，2144.3/2911.2ms，RTF 0.583",
   "流式接口首块与整段几乎同刻（各档只出 1 块）——该版本流式不提前出首块"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3-tts-12hz-1.7b": {
  "slug": "qwen3-tts-12hz-1.7b",
  "title": "Qwen3-TTS 12Hz-1.7B-CustomVoice",
  "measured": null,
  "facts": [
   {
    "k": "状态",
    "v_html": "在产",
    "items_html": []
   },
   {
    "k": "权重",
    "v_html": "<code>models--Qwen--Qwen3-TTS-12Hz-1.7B-CustomVoice/snapshots/753ce01c…<\/code>，16 文件 4,520,218,588B（断言过）。",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "<code>Qwen-TTS 本地镜像<\/code>（NGC pytorch:26.05 基底）；TTS_ATTN_IMPL 默认 <strong>sdpa<\/strong>（sm_110 fa2 未验证，spec env 白名单可翻）。",
    "items_html": []
   },
   {
    "k": "拓扑 / TP",
    "v_html": "1×AGX Thor，TP1。",
    "items_html": []
   },
   {
    "k": "指标",
    "v_html": "九音色+alloy 合成 10/10 HTTP 200；<strong>3.4-7.5s/句<\/strong>；首音/并发未按参考txt 口径测（缺口）。",
    "items_html": []
   },
   {
    "k": "内存",
    "v_html": "docker 帽 12G（实跑 2.14G）。",
    "items_html": []
   },
   {
    "k": "配方对位（参考）",
    "v_html": "#31 Qwen3-TTS <strong>0.6B<\/strong> v0.2.1（中短 438ms/首音 101ms/4 并发 5.93 条/s）——<strong>不同型号<\/strong>（我方 1.7B CustomVoice），指标仅口径对照不可比大小。",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "1.7B",
    "items_html": []
   }
  ],
  "highlights_html": [
   "九音色+alloy 合成 10/10 HTTP 200",
   "<strong>3.4-7.5s/句<\/strong>",
   "首音/并发未按参考txt 口径测（缺口）"
  ],
  "sections": [],
  "withheld": true
 },
 "qwen3.5-122b": {
  "slug": "qwen3.5-122b",
  "title": "Qwen3.5-122B-A10B",
  "measured": "2026-11-26",
  "facts": [
   {
    "k": "类别",
    "v_html": "extra",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "122B-A10B NVFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "NVFP4(74G)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "vLLM 实测线",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "74G 权重；峰≈103G(gmu.85)",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-26 全标准臂完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "C4 60.8；C8 84.4；prefill8K 3537.6；TTFT128 178.8ms/8192 2319.4ms<strong>；smoke ✓。单 GB10 可装的最大旗舰档；对照 35B-A3B（3B 激活）单流 70.2——10B 激活≈其 38%（激活参数比 3.3×，实际 0.38×=MoE 效率合理）。<\/strong>",
    "items_html": []
   }
  ],
  "highlights_html": [
   "C4 60.8",
   "C8 84.4",
   "prefill8K 3537.6",
   "TTFT128 178.8ms/8192 2319.4ms****",
   "smoke ✓",
   "单 GB10 可装的最大旗舰档",
   "对照 35B-A3B（3B 激活）单流 70.2——10B 激活≈其 38%（激活参数比 3.3×，实际 0.38×=MoE 效率合理）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3.5-4b": {
  "slug": "qwen3.5-4b",
  "title": "Qwen3.5-4B",
  "measured": "2026-11-25",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "4B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "bf16(8.7GiB 2片)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.16 / vLLM 实测线",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "8.7G 权重；峰≈54G(gmu.45)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单流 95.81→119.16（+24.4%）；1.6K TTFT 823→414.7ms（-49.6%）；/completions +17.8%~+27.7%",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-25 vLLM 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "C4 聚合 106.8；C8 聚合 201.1；prefill8K 冷 8179；TTFT128 52.1ms/TTFT8192 1005.4ms<strong>；smoke ✓。⚠ 与 pi-H3 smoke(45G) 共栖；对照参考txt #11（单流 119.2）差距大=跨 harness 只报对照（vLLM bf16 vs 配方引擎档）。原配方未复现=双轨记账；<\/strong>",
    "items_html": []
   }
  ],
  "highlights_html": [
   "C4 聚合 106.8",
   "C8 聚合 201.1",
   "prefill8K 冷 8179",
   "TTFT128 52.1ms/TTFT8192 1005.4ms****",
   "smoke ✓",
   "⚠ 与 pi-H3 smoke(45G) 共栖",
   "对照参考txt #11（单流 119.2）差距大=跨 harness 只报对照（vLLM bf16 vs 配方引擎档）",
   "原配方未复现=双轨记账"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3.6-35b-a3b": {
  "slug": "qwen3.6-35b-a3b",
  "title": "Qwen3.6-35B-A3B",
  "measured": "2026-11-26",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "35B-A3B NVFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "NVFP4(26.5G,首选)/FP8(35G,对照)",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.3 / vLLM 实测线",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "26.5G/35G 权重；峰≈60G(gmu.5)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单流 135.45→139.30（+2.8%）；8并发 289.02→360.66（+24.8%）；4K prefill 3347.4→4572.6（+36.6%）；TTFT 160→109ms",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "x-023（1×Spark vLLM NVFP4：单 95/8会话 317）；text-056~060（sparkinfer/DSpark/FreeToken NVFP4 多线）",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-26 vLLM 双臂实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "C4 167.3；C8 239.0；prefill8K 8716；TTFT128 68.9ms/TTFT8192 942.0ms<strong>。FP8 臂（35G，42 片）：单流 56.4；C4 129.3；C8 170.7；prefill8K 7385；TTFT128 91.5ms/8192 1111.7ms——<\/strong>NVFP4 全轴优（单流 +24.6%/C8 +40%）<strong>。⚠ 与 pi-H3 smoke 共栖；对照参考txt #7（单流 139.3/C8 360.7）=跨 harness 只报对照。原配方未复现=双轨记账；<\/strong>11-26 补 ctx decay 四点（NVFP4，util0.5/无前缀缓存）：8.7K=69.6→69K=57.5(82.6%)→138K=49.0(70.5%)→259K=39.0(56.0%)<strong>——深窗衰减显著快于配方线（262K 保持 91.1%，TF 引擎级差距）；<\/strong>",
    "items_html": []
   }
  ],
  "highlights_html": [
   "C4 167.3",
   "C8 239.0",
   "prefill8K 8716",
   "TTFT128 68.9ms/TTFT8192 942.0ms****",
   "FP8 臂（35G，42 片）：单流 56.4",
   "C4 129.3",
   "C8 170.7",
   "prefill8K 7385"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3.8-27b": {
  "slug": "qwen3.8-27b",
  "title": "Qwen3.8-27B",
  "measured": null,
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "27B NVFP4",
    "items_html": []
   }
  ],
  "highlights_html": [],
  "sections": [
   {
    "h_html": "综述",
    "level": 2,
    "blocks": [
     {
      "t": "table",
      "head": [
       "引擎",
       "配置",
       "单流",
       "C4",
       "C8",
       "prefill8K",
       "内存"
      ],
      "rows": [
       [
        "TensorFold",
        "DGX Spark 代码档 NVFP4+MTP p2",
        "<strong>92.31<\/strong>（全模型最优单流）",
        "—（缺口）",
        "—",
        "994（全量标定）",
        "48.2G@262K 单会话"
       ],
       [
        "TensorFold",
        "DGX Spark MLX-4bit+DFlash2",
        "47.7",
        "125.2",
        "<strong>186.3<\/strong>",
        "1412.5",
        "峰值≈29-35G"
       ],
       [
        "TensorFold",
        "DGX Spark EXL3-3.5bpw+DFlash2",
        "<strong>51.2<\/strong>",
        "94.8",
        "100.5",
        "915.7",
        "15G 权重"
       ],
       [
        "vLLM",
        "DGX Spark +MTP 基线",
        "84.65",
        "—",
        "—",
        "—",
        "—"
       ],
       [
        "vLLM",
        "DGX Spark NVFP4",
        "11.9",
        "44.7",
        "83.3",
        "3045",
        "22G(gmu.5)"
       ],
       [
        "vLLM",
        "DGX Spark FP8",
        "8.1",
        "31.8",
        "60.4",
        "2210",
        "—"
       ],
       [
        "sglang",
        "Jetson AGX Thor Q8（历史已清）",
        "11-19 bench",
        "—",
        "—",
        "—",
        "43.6G 权重"
       ],
       [
        "参考 DSpine",
        "参考#6（跨 harness 对照）",
        "202.64",
        "—",
        "725.07",
        "3203.5(4K)",
        "—"
       ]
      ]
     }
    ]
   }
  ],
  "withheld": true
 },
 "qwen3.8-flash-next": {
  "slug": "qwen3.8-flash-next",
  "title": "Qwen3.8-Flash-Next",
  "measured": null,
  "facts": [
   {
    "k": "状态",
    "v_html": "在产",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "125B-A6B-N51B-MTP4B NVFP4",
    "items_html": []
   },
   {
    "k": "权重",
    "v_html": "<code>nvidia/Qwen3.8-Flash-Next-FP4-Local@b9ce18a6<\/code>，21 分片 95.1GiB（HF cache 真身文件，symlink 不行）。⚠Mia-AiLab MS 旧包装（qwen3_8_flash_next）TF 不认；11-17 后另有 QAD 新仓未评估。",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "TensorFold v1.1.4（镜像 eab8582，digest 5c6c42b9，patch 0001-0017）；",
    "items_html": []
   },
   {
    "k": "拓扑 / TP",
    "v_html": "1×GB10，TP1。",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "262144（⚠YaRN 已被 TF 移除，&gt;262K 不可用）。",
    "items_html": []
   },
   {
    "k": "吞吐",
    "v_html": "C1 code greedy <strong>81.7<\/strong>（medium 档复测 81.3）/ prose README 同题 <strong>64.4<\/strong> / chat sampled 52.7-52.9；4×192K decode 聚合 126.3 + prefill 聚合 2192 tok/s。",
    "items_html": []
   },
   {
    "k": "MTP 分档",
    "v_html": "on{code 81.7 / prose 64.4 / chat 52.7-52.9}；off{code ≈25.5（x-087 口径）/ prose 未测 / chat 未测}；TF_FLASHNEXT_DRAFTS=6。",
    "items_html": []
   },
   {
    "k": "内存",
    "v_html": "权重 75.92G（engram 含内，盘上 96G≠常驻）+ KV 流池 19.12G 帽 + prompt-cache 2.1G + 引擎保留 9.0G ≈106G + OS 13.5G。⚠docker stats RSS=UMA 假象。",
    "items_html": []
   },
   {
    "k": "加载",
    "v_html": "83.4s（48/48 层）；配置 CONTEXT=262144/KV fp8/CONFIDENCE=-0.4（仓库自调，+14% vs stock）/reasoning-effort=medium。",
    "items_html": []
   },
   {
    "k": "基准对照",
    "v_html": "同机 sparkDash code 1流 110.5 / 4流 192.9（单流差=harness 口径，跨 harness 不可比）；MIA#85 他人同配方 63.2（跨机方差真实）。recipes.json 对位：x-087/x-019/x-020/x-021/x-046/comm-102。",
    "items_html": []
   },
   {
    "k": "质量",
    "v_html": "unified55 三轮均值 91.5%（第 3）；真稳定失败仅 T4/4+T8/12；T4 族可用 per-request xhigh 补。",
    "items_html": []
   },
   {
    "k": "已知 issue",
    "v_html": "MIA#85（跑分不可复现，open）/#76（思考中途截断）/#89（YaRN 移除）/#81（深上下文 resume TTFT 25-27s）。",
    "items_html": []
   },
   {
    "k": "历史版本",
    "v_html": "INT4-AutoRound 122G：单流 35.02/C4 149.39/C8 234.80/70.6G；",
    "items_html": []
   }
  ],
  "highlights_html": [
   "C1 code greedy <strong>81.7<\/strong>（medium 档复测 81.3）/ prose README 同题 <strong>64.4<\/strong> / chat sampled 52.7-52.9",
   "4×192K decode 聚合 126.3 + prefill 聚合 2192 tok/s"
  ],
  "sections": [],
  "withheld": true
 },
 "qwen4-35b-a3b-aldrise": {
  "slug": "qwen4-35b-a3b-aldrise",
  "title": "Qwen4-35B-A3B-NVFP4 · ALDRISE V8.2",
  "measured": "2026-12-25",
  "highlights_html": [
   "2026-12-25 1× Spark 77.35 实测（ALDRISE V8.2.0 原生 C++17、NVFP4 46.9G + V8 sidecar 34.3G、KV=fp8、osaq295/topk12、ctx 1M、快速基准口径）：<strong>贪心单流 289.3 中位（381.7 最好）/ C4 聚合 463.5 / TTFT128 78ms / prefill8K 11,435 tok/s</strong>；needle 96K 命中（3.9s，58,945 tok）。",
   "官方自报（不同 harness 勿混比）：TP1 code decode 414.9 tok/s、64K 冷 prefill 15,828 / 1M 11,555 tok/s。",
   "🔴 加载行为：冷启 13–14 分钟（半热 5.5 分钟）；反复重启会触发 GPU 分配 wedge（仅重启可恢复）——常驻运行规避（systemd qwen4-aldrise.service）。",
   "raytone-models 不纳管（原生双进程非容器引擎）；API 兼容 OpenAI + Anthropic /v1/messages + cache_salt。"
  ],
  "sections": [
   {"h_html": "总览", "level": 2, "blocks": [
    {"t": "quote", "html": "⚠ 快速基准口径（非 bench3）：单轮 chat 计时含 HTTP 往返；跨 harness 对照先核口径。加载慢与重启 wedge 详见配方卡。"}
   ]}
  ],
  "withheld": false,
  "facts": [
   {"k": "类别", "v_html": "llm（文本+图像入）", "items_html": []},
   {"k": "参数 / 架构", "v_html": "35B-A3B-N20B-MTP2B NVFP4", "items_html": []},
   {"k": "量化", "v_html": "NVFP4 权重 46.9G（RadixArk）+ ALDRISE V8 sidecar 34.3G（PLE 4bit + osaq295 专家对 + 4×DSpark-16 草稿）", "items_html": []},
   {"k": "推理引擎", "v_html": "ALDRISE Engine V8.2.0（纯 C++17/CUDA 13 原生双进程，Apache-2.0；宿主 make 构建，零 Docker/零 Python）", "items_html": []},
   {"k": "上下文", "v_html": "1048576（1M，/v1/models 自报）", "items_html": []},
   {"k": "内存占用", "v_html": "起服后宿主 MemAvailable ≈53.4G（总 120G）", "items_html": []},
   {"k": "起服时长", "v_html": "冷启 13–14 分钟（半热 5.5 分钟）；🔴 反复重启会触发 GPU 分配 wedge，仅重启可恢复——常驻运行规避（systemd qwen4-aldrise.service）", "items_html": []},
   {"k": "协议兼容", "v_html": "OpenAI /v1/chat/completions（stream/logprobs）+ /v1/completions + Anthropic /v1/messages + /tokenize + cache_salt", "items_html": []},
   {"k": "raytone-models", "v_html": "不纳管（原生双进程非容器引擎）；独立 systemd 路线", "items_html": []}
  ]
 },
 "qwen4-35b-a3b": {
  "slug": "qwen4-35b-a3b",
  "title": "Qwen4-35B-A3B-NVFP4",
  "measured": "2026-12-05",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "35B-A3B-N20B-MTP2B NVFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "NVFP4 W4A4 专家（46.9G，含 FP8 N-gram 表 20.5G）+ DFlash2 草稿（0.74G 权重 / 1.3G 常驻）",
    "items_html": []
   },
   {
    "k": "推理引擎",
    "v_html": "SGLang 0.5.24 + DFlash2（block 8＋块验证）",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "32768（测档；原生 1M）",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重常驻 48.9G（含 FP8 N-gram 表）+ 草稿 1.3G；util 0.65 静态池约 79G（KV ≈ 29G）；bench 全程宿主可用内存最低 24.4G",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-12-05 1× Spark 实测（SGLang 0.5.24 + DFlash2 block 8＋块验证、ReplaySSM 验证、BF16 KV、NVFP4 46.9G（含 20.5G N-gram 表）、util 0.65、ctx 32K）：<strong>贪心档单流 197.9（141.3–203.1）/ C4 聚合 543.7 / C8 聚合 830.7<\/strong>；采样档（temp 1.0/top_p 0.95/top_k 20）单流 64.1 / C4 183.4 / C8 245.1——贪心使草稿几乎全中，是 DFlash2 的最佳档",
   "贪心档复测一轮（独立启停）：单流 197.1（192.5–199.9）/ C4 539.4 / C8 822.8；code 口径单流 183.7（178.6–188.9）——单流两轮差 ≤0.5%，C4/C8 差 ≤1%",
   "prefill8K 4294 tok/s（TTFT 口径）；TTFT128 105.0ms / TTFT8192 1907.7ms——预填比 vLLM 对照低约两成",
   "vLLM day-0 对照（MTP=1）：单流 52.6 / C4 129.5 / C8 209.1 / prefill 5483；同栈无草稿：31.3 / 106.6 / 172.9 / 4483",
   "smoke 17×23=391 ✓；首次启动 560s（权重装载 174s）——GB10 上 safetensors mmap 首页访问仅 ~5MB/s，起服需加 <code>--weight-loader-disable-mmap<\/code>（否则装载可拖到 30 分钟以上）",
   "社区对照（同为贪心、400tok、code 提示）：社区单流 181.9 / C4 531.9；本机 code 口径单流 185.2（+1.8%）、C4 392.1；本机 prose 口径 C4 543.7——不同提示集下 C4 差异明显，只作量级对照",
   "同机同口径对照站内 Qwen3.6-35B-A3B 条目（11-26 口径：单流 70.2 / C8 239.0 / prefill8K 8716；同机复测 76.9 / 278.5 / 7787）：本模型采样档单流 64.1（低 9–17%）、C8 245.1（持平，+2.6%）、prefill8K 4411（低 43–49%）；贪心+DFlash2 档单流 197.9 显著反超",
   "内存口径（统一内存，读 MemAvailable）：装载后可用 100.96G→50.73G，bench 全程宿主可用内存最低 24.4G；util 0.65 为 GB10 NVFP4 官方推荐档（0.80 档只剩约 8G 余量，易触发整机冻结）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-12-05；"
     }
    ]
   }
  ],
  "withheld": false
 },
 "sensevoice-small": {
  "slug": "sensevoice-small",
  "title": "SenseVoiceSmall",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "ASR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "234M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.20",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重（936MB model.pt）；加载后宿主可用内存降约 3.0G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "5.55s WAV 49.97→4.63ms（10.8×，1200 倍实时）；22s WAV 159.4→9.18ms（17.4×）；8并发 20.6→388.3 rps（18.9×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 funasr 原生路径实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）。口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>funasr 1.4.29 AutoModel（GPU，fp32，无 VAD，language 指定 zh/en）<\/strong>：自备 asr_zh.wav 4.204s → P50 27.08ms/P95 27.22ms（首请求 16.07s=一次性 CUDA 预热）、RTF 0.0064；asr_en_16k.wav 15.05s → 41.93/42.96ms、RTF 0.0028；英文拼接 20.6s（含一段内容未核对的片段，仅计时）→ 48.02/48.61ms。官方示例 mp3：zh 5.62s 25.61ms、en 7.18s 27.63ms、ja 7.23s 29.11ms、ko 4.65s 23.41ms、yue 5.21s 23.83ms，转写均正确（中/英/日/韩/粤）。<strong>批处理吞吐<\/strong>（generate 一次喂 n 条，batch_size=n，15 次中位）：4.2s 中文 b4 58.09ms（68.9 条/s）→ b8 93.34ms（85.7）→ b16 173.26ms（92.4）→ b32 345.01ms（92.8）；15s 英文 b4 117.09ms（34.2 条/s）→ b8 226.88（35.3）→ b32 1026.05ms（31.2）；批内转写与单条一致。线程并发（非批处理）仅作参考：4.2s 中文 C4 10.98/C8 12.31 rps。对照参考txt #18（5.55s 4.63ms、22s 9.18ms、8 并发 388.3 rps）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作 PyTorch 底座：torch 2.13.0+cu130，GB10 sm_121）",
   "口径：时延=被测函数墙钟（预处理+推理+后处理，前后 cuda 同步），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>funasr 1.4.29 AutoModel（GPU，fp32，无 VAD，language 指定 zh/en）<\/strong>：自备 asr_zh.wav 4.204s → P50 27.08ms/P95 27.22ms（首请求 16.07s=一次性 CUDA 预热）、RTF 0.0064",
   "asr_en_16k.wav 15.05s → 41.93/42.96ms、RTF 0.0028",
   "英文拼接 20.6s（含一段内容未核对的片段，仅计时）→ 48.02/48.61ms",
   "官方示例 mp3：zh 5.62s 25.61ms、en 7.18s 27.63ms、ja 7.23s 29.11ms、ko 4.65s 23.41ms、yue 5.21s 23.83ms，转写均正确（中/英/日/韩/粤）",
   "<strong>批处理吞吐<\/strong>（generate 一次喂 n 条，batch_size=n，15 次中位）：4.2s 中文 b4 58.09ms（68.9 条/s）→ b8 93.34ms（85.7）→ b16 173.26ms（92.4）→ b32 345.01ms（92.8）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "sophon-rt-32b": {
  "slug": "sophon-rt-32b",
  "title": "Sophon-Realtime-32B",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "RT-TTS",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "32B FP8",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 39G（thinker 34.05GiB 离线 FP8 + talker 3.9GiB + VAD 0.22GiB）；1gpu 配置 KV 池 stage0 117,856/stage1 60,992 token；就绪后宿主可用内存 25.7G(/125G)，压测最低 21.3G",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单路首音 3.63→2.12s（1.71×）；首字 0.43→0.18s（2.46×）；RTF 1.248→0.533（2.34×）；双路吞吐 1.32×→2.91×",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 引擎批：官方 flash 栈原样——隔离 venv（--system-site-packages：系统 torch 2.13.0+cu130 + 自建 vLLM 0.30）内 vllm-omni 0.30.0 / duplexjev-vllm 0.4.0 / transformers 5.14.1 + 官方仓 flash/plugin 的 sophon-realtime-flash 1.6.3，官方 start.sh 的等价命令 <code>vllm serve &lt;model&gt; --omni --trust-remote-code --deploy-config &lt;官方 yaml&gt;<\/code>（三阶段同卡，MPS 开，权重 lazy 加载=官方默认），镜像 vllm-ext:0.30；输入：hello_zh.wav 6.28s（官方示例，sha256 fcc09993…）、asr_zh.wav 4.20s（46dbc998…）、asr_en_16k.wav 15.05s（8571c94e…）。配置=官方 <code>sophon_realtime_flash_1gpu.yaml<\/code>（按单张 80GB 卡写：stage0/1/2 的 gmu 0.55/0.1/0.05、max_num_seqs 64/64/32，GB10 上原样可用）。<strong>启动<\/strong>：就绪 1285s（thinker lazy 权重加载 758s/34.05GiB；talker 阶段 6.5 分钟含 init 61.7s；init engine 72.7/61.7/3.1s；首轮 turn-check 预热超时一次，首句预热 16.4s）。<strong>单路<\/strong>（n=20，首音 p50/p90/p95）：官方示例 1.369/1.412/1.414s，e2e 4.024/6.334/6.548s，1.01× 实时，输出音频均值 4.59s ⇒ e2e/输出时长 p50 0.88；中文 4.2s 语音→1.374/1.442/1.450s，e2e 4.200/5.428/5.593s，1.14×；英文 15.1s 语音→1.383/1.449/1.453s，e2e 8.372/11.290/11.469s，1.02×。<strong>并发<\/strong>（audio s/s）：官方示例 C2 1.28×（首音 2.209/2.364/2.424s）；中文 C2 1.54×（首音 2.183/2.372/2.414s，e2e 6.934/8.849/9.214s）、C4 2.00×（n=80，首音 2.463/2.620/2.680s，e2e 10.216/14.938/15.422s，stall p95 7.67s）；英文 C2 1.34×（首音 2.211/2.344/2.380s）。成功率 340/340，errors={}。⚠ 坑：① PyPI <code>sophon-realtime<\/code> 1.6.3 是 32B-Tag 线插件（要 CosyVoice-BlankEN talker），Flash 系必须装官方仓 flash/plugin；② 官方 start.sh 靠 hidden_size==2560 识别 4B，ModelScope 4B 快照 hidden=4096 ⇒ 须显式指定 4b 配置；③ ⚠ 给各阶段加 <code>safetensors_load_strategy: eager<\/code> 会在 talker 阶段报 CodePredictor missing fused parameters 起不来——官方 lazy 配置能起，但 GB10 上 lazy 加载慢；④ vllm-omni 须用 <code>vllm-omni serve … --omni<\/code> 入口，且钉 transformers 5.14.1/tokenizers 0.22.2（vllm-omni 0.30 要求 transformers&lt;5.15）；⑤ 日志里 prettytable 缺 wcwidth 会刷 ModuleNotFoundError（非致命）。 未做人工听音。对照参考txt #32（首音 3.63→2.12s、首字 0.43→0.18s、RTF 1.248→0.533、双路 1.32×→2.91×）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 引擎批：官方 flash 栈原样——隔离 venv（--system-site-packages：系统 torch 2.13.0+cu130 + 自建 vLLM 0.30）内 vllm-omni 0.30.0 / duplexjev-vllm 0.4.0 / transformers 5.14.1 + 官方仓 flash/plugin 的 sophon-realtime-flash 1.6.3，官方 start.sh 的等价命令 <code>vllm serve &lt;model&gt; --omni --trust-remote-code --deploy-config &lt;官方 yaml&gt;<\/code>（三阶段同卡，MPS 开，权重 lazy 加载=官方默认），镜像 vllm-ext:0.30",
   "输入：hello_zh.wav 6.28s（官方示例，sha256 fcc09993…）、asr_zh.wav 4.20s（46dbc998…）、asr_en_16k.wav 15.05s（8571c94e…）",
   "配置=官方 <code>sophon_realtime_flash_1gpu.yaml<\/code>（按单张 80GB 卡写：stage0/1/2 的 gmu 0.55/0.1/0.05、max_num_seqs 64/64/32，GB10 上原样可用）",
   "<strong>启动<\/strong>：就绪 1285s（thinker lazy 权重加载 758s/34.05GiB；talker 阶段 6.5 分钟含 init 61.7s；init engine 72.7/61.7/3.1s；首轮 turn-check 预热超时一次，首句预热 16.4s）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "sophon-rt-4b-flash": {
  "slug": "sophon-rt-4b-flash",
  "title": "Sophon-Realtime-4B-Flash",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "RT-TTS",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "4B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.1",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 13G（thinker 7.92GiB bf16 + talker 3.94GiB + VAD 0.22GiB）；官方 4b 配置 KV 池 stage0 409,360/stage1 174,560 token；就绪后宿主可用内存 11.8G(/125G)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单路首音 0.67→0.31s（2.20×）；首字 0.13→0.07s（2.00×）；RTF 0.625→0.285（2.19×）；双路吞吐 2.30×→5.56×",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 引擎批：官方 flash 栈原样——隔离 venv（--system-site-packages：系统 torch 2.13.0+cu130 + 自建 vLLM 0.30）内 vllm-omni 0.30.0 / duplexjev-vllm 0.4.0 / transformers 5.14.1 + 官方仓 flash/plugin 的 sophon-realtime-flash 1.6.3，官方 start.sh 的等价命令 <code>vllm serve &lt;model&gt; --omni --trust-remote-code --deploy-config &lt;官方 yaml&gt;<\/code>（三阶段同卡，MPS 开，权重 lazy 加载=官方默认），镜像 vllm-ext:0.30；输入：hello_zh.wav 6.28s（官方示例，sha256 fcc09993…）、asr_zh.wav 4.20s（46dbc998…）、asr_en_16k.wav 15.05s（8571c94e…）。<strong>启动<\/strong>：就绪 1044s（thinker lazy 权重加载 567s、talker 336s；init engine 15.4/70.3/5.7s；首请求预热 10.5s）。<strong>单路<\/strong>（n=20，首音=first_audio_received p50/p90/p95）：官方示例 0.673/0.790/0.799s，e2e 2.937/4.606/5.444s，1.71× 实时（audio s/s），输出音频均值 5.77s ⇒ e2e/输出时长 p50 0.51；中文 4.2s 语音→0.692/0.698/0.705s，e2e 4.219/4.978/5.270s，1.77×；英文 15.1s 语音→0.672/0.702/0.705s，e2e 5.688/7.027/7.142s，1.69×。<strong>并发<\/strong>（audio s/s，实时倍数）：中文 C2 2.66×（n=40，首音 1.258/1.413/1.429s，e2e 5.510/7.205/7.598s）、C4 3.84×（n=80，首音 1.272/1.518/1.548s，e2e 7.399/11.224/12.442s，stall p95 3.54s）；英文 C2 2.35×（首音 1.350/1.500/1.527s）；官方示例 C2 2.47×。成功率 340/340，errors={}。⚠ 坑：① PyPI <code>sophon-realtime<\/code> 1.6.3 是 32B-Tag 线插件（要 CosyVoice-BlankEN talker），Flash 系必须装官方仓 flash/plugin；② 官方 start.sh 靠 hidden_size==2560 识别 4B，ModelScope 4B 快照 hidden=4096 ⇒ 须显式指定 4b 配置；③ ⚠ 给各阶段加 <code>safetensors_load_strategy: eager<\/code> 会在 talker 阶段报 CodePredictor missing fused parameters 起不来——官方 lazy 配置能起，但 GB10 上 lazy 加载慢；④ vllm-omni 须用 <code>vllm-omni serve … --omni<\/code> 入口，且钉 transformers 5.14.1/tokenizers 0.22.2（vllm-omni 0.30 要求 transformers&lt;5.15）；⑤ 日志里 prettytable 缺 wcwidth 会刷 ModuleNotFoundError（非致命）。 未做人工听音。对照参考txt #33（首音 0.67→0.31s、首字 0.13→0.07s、RTF 0.625→0.285、双路 2.30×→5.56×）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 引擎批：官方 flash 栈原样——隔离 venv（--system-site-packages：系统 torch 2.13.0+cu130 + 自建 vLLM 0.30）内 vllm-omni 0.30.0 / duplexjev-vllm 0.4.0 / transformers 5.14.1 + 官方仓 flash/plugin 的 sophon-realtime-flash 1.6.3，官方 start.sh 的等价命令 <code>vllm serve &lt;model&gt; --omni --trust-remote-code --deploy-config &lt;官方 yaml&gt;<\/code>（三阶段同卡，MPS 开，权重 lazy 加载=官方默认），镜像 vllm-ext:0.30",
   "输入：hello_zh.wav 6.28s（官方示例，sha256 fcc09993…）、asr_zh.wav 4.20s（46dbc998…）、asr_en_16k.wav 15.05s（8571c94e…）",
   "<strong>启动<\/strong>：就绪 1044s（thinker lazy 权重加载 567s、talker 336s；init engine 15.4/70.3/5.7s；首请求预热 10.5s）",
   "<strong>单路<\/strong>（n=20，首音=first_audio_received p50/p90/p95）：官方示例 0.673/0.790/0.799s，e2e 2.937/4.606/5.444s，1.71× 实时（audio s/s），输出音频均值 5.77s ⇒ e2e/输出时长 p50 0.51"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "unlimited-ocr": {
  "slug": "unlimited-ocr",
  "title": "Unlimited-OCR",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "OCR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "3.34B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 6.67GB（33.4 亿参数，单片 sha256 2bc48a7a…）；加载后宿主占用 13.7G（pread 读入）",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "短图 0.35→0.21s（1.69×）；长页 4.68→2.61s（1.79×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 Transformers 原生路径实测完成（v2 见 unlimited-ocr-2.md）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "提示 <code>&lt;image&gt;document parsing.<\/code>，gundam，ngram 35/128，max_length 32768；权重经 os.pread 读入匿名内存后以 state_dict 载入（pread 1.0s＋加载 1.0s，绕开 safetensors mmap 首访慢路径）。时延=整页识别墙钟（含前后处理），热态 P50/P95：<strong>短文字页<\/strong>（1654×584，官方版面样例顶部 1/4 裁切，sha256 d0dabcb6…）5105.9/5106.0ms（n=5，首请求 6136ms），输出 430 字；<strong>长页<\/strong>（1654×2339，官方版面样例，sha256 785b7d19…）12724.8/12802.1ms（n=5，首请求 12771ms），输出 1969 字；短页文字在长页输出中的命中率 0.993。输出结构 <code>&lt;|det|&gt;text [x1,y1,x2,y2]&lt;|/det|&gt;文字…<\/code>。⚠ 街景招牌照片（720×1150）用同一 document parsing 提示只输出一个整图 image 检出框（798.1/813.9ms，n=20），<strong>未出文字，不作 OCR 有效样本<\/strong>——通用 OCR 提示档未测。对照参考txt #35（短图 0.35→0.21s、长页 4.68→2.61s）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "提示 <code>&lt;image&gt;document parsing.<\/code>，gundam，ngram 35/128，max_length 32768",
   "权重经 os.pread 读入匿名内存后以 state_dict 载入（pread 1.0s＋加载 1.0s，绕开 safetensors mmap 首访慢路径）",
   "时延=整页识别墙钟（含前后处理），热态 P50/P95：<strong>短文字页<\/strong>（1654×584，官方版面样例顶部 1/4 裁切，sha256 d0dabcb6…）5105.9/5106.0ms（n=5，首请求 6136ms），输出 430 字",
   "<strong>长页<\/strong>（1654×2339，官方版面样例，sha256 785b7d19…）12724.8/12802.1ms（n=5，首请求 12771ms），输出 1969 字",
   "短页文字在长页输出中的命中率 0.993",
   "输出结构 <code>&lt;|det|&gt;text [x1,y1,x2,y2]&lt;|/det|&gt;文字…<\/code>",
   "⚠ 街景招牌照片（720×1150）用同一 document parsing 提示只输出一个整图 image 检出框（798.1/813.9ms，n=20），<strong>未出文字，不作 OCR 有效样本<\/strong>——通用 OCR 提示档未测",
   "对照参考txt #35（短图 0.35→0.21s、长页 4.68→2.61s）=跨 harness 只并排"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "unlimited-ocr-2": {
  "slug": "unlimited-ocr-2",
  "title": "Unlimited-OCR-2",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "OCR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "3.34B",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.2.2",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 6.5G/2 片（33.4 亿参数）；加载后宿主可用内存降约 13.7G（含读入的 state_dict 副本）",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "短图 0.39→0.32s（1.24×）；长页 5.92→4.67s（1.27×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成（Transformers 原生路径）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 4.52.1（README 同款 torch 版本），bf16，GB10 sm_121）。口径：时延=被测函数墙钟（读图→切片→贪心生成→解码，<code>model.infer<\/code> 调用墙钟，不落盘），热态=串行 30 次的 P50/P95/min；并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）。<strong>AutoModel + 仓内远端代码（trust_remote_code）+ <code>model.infer(tokenizer, image_file=…, eval_mode=True, save_results=False)<\/code><\/strong>，其余取仓内默认（gundam 切片、贪心、max_length 131072）。<strong>短文本页<\/strong>（官方 layout_demo.jpg 顶部 1/4 裁切，1654×584，输出 430 字）：P50 5882.1ms/P95 5907.2ms（n=5，首请求 10.9s）；<strong>长页<\/strong>（layout_demo.jpg 1654×2339，输出 1930 字）：22003.9/23072.2ms（n=5，首请求 24.0s），输出形如「&lt;PAGE&gt;&lt;BLOCK&gt;text[…]…味着有25%的商险公司劳动力将在未来10年内退休…」；<strong>街景招牌照片<\/strong>（general_ocr_001.png 720×1150）：843.5/865.2ms（n=20，首请求 0.88s），输出「&lt;PAGE&gt;&lt;BLOCK&gt;image[0, 0, 999, 999]&lt;FORK&gt;」（整页判为图像块，不出文字）。一致性自检：短文本页识别出的汉字 98.7% 出现在长页结果里。加载 1.9s（权重另用 1.0s 经 os.pread 读入，绕开 mmap 慢路径）；缺失/多余键均为 0。⚠",
    "items_html": []
   },
   {
    "k": "vLLM 路径在 GB10 不可行",
    "v_html": "① 仓的 auto_map 指向按 transformers 4.x 写的远端代码，镜像内 5.17 缺 <code>is_torch_fx_available<\/code>（垫片后可过）；② vLLM 0.30 的原生钩子读 <code>hf_config.text_config<\/code>，本仓配置是扁平的 <code>language_config<\/code>；③ 视觉塔被钉死 FlashAttention，aarch64 无此实现。对照参考txt #36（短图 0.39→0.32s、长页 5.92→4.67s，vLLM）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 4.52.1（README 同款 torch 版本），bf16，GB10 sm_121）",
   "口径：时延=被测函数墙钟（读图→切片→贪心生成→解码，<code>model.infer<\/code> 调用墙钟，不落盘），热态=串行 30 次的 P50/P95/min",
   "并发=线程 Barrier 同起聚合 rps（<strong>非引擎批处理<\/strong>）",
   "<strong>AutoModel + 仓内远端代码（trust_remote_code）+ <code>model.infer(tokenizer, image_file=…, eval_mode=True, save_results=False)<\/code><\/strong>，其余取仓内默认（gundam 切片、贪心、max_length 131072）",
   "<strong>短文本页<\/strong>（官方 layout_demo.jpg 顶部 1/4 裁切，1654×584，输出 430 字）：P50 5882.1ms/P95 5907.2ms（n=5，首请求 10.9s）",
   "<strong>长页<\/strong>（layout_demo.jpg 1654×2339，输出 1930 字）：22003.9/23072.2ms（n=5，首请求 24.0s），输出形如「&lt;PAGE&gt;&lt;BLOCK&gt;text[…]…味着有25%的商险公司劳动力将在未来10年内退休…」",
   "<strong>街景招牌照片<\/strong>（general_ocr_001.png 720×1150）：843.5/865.2ms（n=20，首请求 0.88s），输出「&lt;PAGE&gt;&lt;BLOCK&gt;image[0, 0, 999, 999]&lt;FORK&gt;」（整页判为图像块，不出文字）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "whisper-lv3-turbo": {
  "slug": "whisper-lv3-turbo",
  "title": "Whisper-Large-V3-Turbo",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "ASR",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "809M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.1.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 1.51GiB；宿主可用内存降 65.4G(gmu 0.5)",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "短音频 46.2/48.3ms（1.49×）；长音频 1.69-1.73×；整体 66.5×→109.4× 实时；4并发 171.0× 实时",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 引擎直起（vLLM 0.30.0 镜像 8a69ffad015f；非流式 /v1/chat/completions，system 提示 <code>&lt;|audio_start|&gt;ASR&lt;|audio_end|&gt;{Chinese|English}<\/code>，temperature 0、max_tokens 1024；16k/16bit 单声道 wav）。输入：asr_zh.wav 4.204s（sha256 46dbc998…）；asr_en_16k.wav 15.051s（48k/24bit 源经 3 点均值抽取转 16k/16bit，sha256 8571c94e…）。端点=<code>/v1/audio/transcriptions<\/code>（multipart，language=zh/en）。⚠ 两个坑：① 配方镜像缺 soundfile（端点报 vllm[audio]）——用同镜像+<code>pip install soundfile-0.14.0<\/code> 派生（派生镜像，id 7fc4541f299c，不动推理路径）；② language 只收 ISO 码（传 Chinese 报 Unsupported language）。<strong>中文 4.204s<\/strong>：P50 120.6ms/P95 126.5ms（n=20，首请求 148ms）、RTF 0.0287（≈34.9× 实时），C4 11.25/C8 12.16 rps，转写「甚至出现交易几乎停滞的情况。」；<strong>英文 15.051s<\/strong>：P50 197.2ms/P95 198.8ms（首请求 192ms）、RTF 0.0131（≈76.3× 实时），C4 9.26/C8 10.67 rps，转写「Mm-hmm. Oh, yeah, yeah. He wasn't even that big when I started listening to him…」。第三个自备片段（5.55s，内容未经核对）输出「Welcome to the D'Ammorium.」，不计入。启动就绪 29s（eager 权重加载 0.49s）；KV 池 548,630 token。对照参考txt #21（整体 109.4×RT、4 并发 171×RT）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 引擎直起（vLLM 0.30.0 镜像 8a69ffad015f；非流式 /v1/chat/completions，system 提示 <code>&lt;|audio_start|&gt;ASR&lt;|audio_end|&gt;{Chinese|English}<\/code>，temperature 0、max_tokens 1024；16k/16bit 单声道 wav）",
   "输入：asr_zh.wav 4.204s（sha256 46dbc998…）",
   "asr_en_16k.wav 15.051s（48k/24bit 源经 3 点均值抽取转 16k/16bit，sha256 8571c94e…）",
   "端点=<code>/v1/audio/transcriptions<\/code>（multipart，language=zh/en）",
   "⚠ 两个坑：① 配方镜像缺 soundfile（端点报 vllm[audio]）——用同镜像+<code>pip install soundfile-0.14.0<\/code> 派生（派生镜像，id 7fc4541f299c，不动推理路径）",
   "② language 只收 ISO 码（传 Chinese 报 Unsupported language）",
   "<strong>中文 4.204s<\/strong>：P50 120.6ms/P95 126.5ms（n=20，首请求 148ms）、RTF 0.0287（≈34.9× 实时），C4 11.25/C8 12.16 rps，转写「甚至出现交易几乎停滞的情况",
   "」"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "zh-clip": {
  "slug": "zh-clip",
  "title": "ZH-CLIP",
  "measured": "2026-11-29",
  "facts": [
   {
    "k": "类别",
    "v_html": "向量",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "631M",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "配方v0.3.3",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重 2.5G（6.31 亿参数）；加载后宿主可用内存降约 5.1G（fp32）/2.7G（fp16）",
    "items_html": []
   },
   {
    "k": "配方参考指标（上游 harness）",
    "v_html": "单文 3.99ms（1.28×）；单图 10.07ms（1.17×）；8 图 29.60ms（1.24×）；32 图 84.16ms（1.58×）",
    "items_html": []
   },
   {
    "k": "配方对位",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "11-29 实测完成",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 4.57.1，GB10 sm_121）。口径：时延=被测函数墙钟（模型前向；分词与 224² 裁切预处理在计时外；批量=一次前向的张数），热态=串行 30 次的 P50/P95/min；<strong>ZhCLIPModel（官方 models/zhclip，RoBERTa-wwm-ext-large 文本塔 + ViT-L/14 视觉塔，输出 768 维）<\/strong>，BertTokenizer + CLIPImageProcessor（官方处理器同款）。<strong>fp16<\/strong>：单条文本 P50 5.47ms/P95 6.87ms（首请求 7.43s 为半精度核预热）；8 条文本批量 5.30/6.42ms（0.66ms/条）；单图 6.04/6.86ms（首请求 1.43s）；8 图批量 42.60/43.42ms（5.33ms/图）；32 图批量 97.68/99.73ms（3.05ms/图，n=10）。<strong>fp32<\/strong>：单条文本 9.90/10.97ms（首请求 142ms）；8 条 16.52/17.64ms；单图 20.82/21.01ms（首请求 308ms）；8 图 116.36/117.80ms（14.54ms/图）；32 图 463.45/466.71ms（14.48ms/图）。图文匹配自检（3 图 × 3 文）：沙滩女人与狗照片→对应描述 1.000 ✓、版面文档→「扫描件」0.984 ✓、街景招牌照片→无正确候选（判给「路边红汽车」0.954，不计）。⚠ 坑：① 官方配置类要求两个位置参数，transformers 5.x 会无参实例化它求默认值→置 <code>has_no_defaults_at_init=True<\/code>；② 官方图像分支把 return_dict 传给 <code>CLIPVisionTransformer<\/code>（4.5x 起无此参数）→垫片按官方同序调用不传该参；③ model_type=zhclip 不在 AutoConfig 映射里，分词器须直接用 BertTokenizer；④ 检查点无 visual_projection.bias（官方 <code>_init_weights<\/code> 即置零）；⑤ 权重经 os.pread 读入再以 state_dict 载入（加载 0.5s；3 个投影权重与 safetensors 原值逐位相等）。对照参考txt #42（单文 3.99ms、单图 10.07ms、8 图 29.60ms、32 图 84.16ms）=跨 harness 只并排。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "2026-11-29 DGX Spark 容器内原生 Python 路径（vLLM 0.30 镜像 8a69ffad 作底座：torch 2.13.0+cu130，transformers 4.57.1，GB10 sm_121）",
   "口径：时延=被测函数墙钟（模型前向；分词与 224² 裁切预处理在计时外；批量=一次前向的张数），热态=串行 30 次的 P50/P95/min",
   "<strong>ZhCLIPModel（官方 models/zhclip，RoBERTa-wwm-ext-large 文本塔 + ViT-L/14 视觉塔，输出 768 维）<\/strong>，BertTokenizer + CLIPImageProcessor（官方处理器同款）",
   "<strong>fp16<\/strong>：单条文本 P50 5.47ms/P95 6.87ms（首请求 7.43s 为半精度核预热）",
   "8 条文本批量 5.30/6.42ms（0.66ms/条）",
   "单图 6.04/6.86ms（首请求 1.43s）",
   "8 图批量 42.60/43.42ms（5.33ms/图）",
   "32 图批量 97.68/99.73ms（3.05ms/图，n=10）"
  ],
  "sections": [
   {
    "h_html": "总览",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "⚠ 配方数字=上游/他人 harness 口径，与我方实测跨 harness 不可比（先核 prompt/采样/thinking/MTP/计时口径再对照）。<br>生成于 2026-11-25；"
     }
    ]
   }
  ],
  "withheld": true
 },
 "z-image-turbo": {
  "slug": "z-image-turbo",
  "title": "Z-Image Turbo",
  "measured": "2026-12-07",
  "facts": [
   {
    "k": "类别",
    "v_html": "图像",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "6B NVFP4",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "DiT NVFP4（4.5G）+ 文本编码器 FP8-mixed（5.6G）+ AE VAE（0.34G）",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "ComfyUI 0.37.0（官方 Z-Image Turbo 工作流）",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "容器内存帽 24GiB；宿主可用内存最低 74.0G（1080p 档）",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "权重 Comfy-Org/Z-Image-Turbo（split_files 三件，合计 9.8GiB）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-12-07 1× Spark 实测（ComfyUI 0.37.0；UNETLoader NVFP4 + CLIPLoader(type lumina2)+Qwen3-4B FP8 + AE VAE；KSampler 8 步 / CFG 1 / res_multistep / simple / denoise 1；短提示词）：<strong>480p 1.70s<\/strong>（1.62–1.73，n=10）、720p 4.18s（4.08–4.22）、1080p 11.00s（10.89–11.05）；计时=execution_start→execution_success（文本编码+采样+VAE 解码，不含 HTTP 与排队），墙钟 P50 480p 2.03s / 720p 4.46s / 1080p 11.36s。<strong>并发<\/strong>：8 路 480p 同时提交全部成功，ComfyUI 队列串行（总墙钟 14.24s；4 路 7.08s）；2 路 1080p 总 22.69s；单作业 batch=4 480p 6.70s（1.67s/张）。首图含权重加载 17.6s，此后稳定。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "480p（854×480，输出 848×480）P50 <strong>1.70s<\/strong>（1.62–1.73，n=10）；720p 4.18s；1080p 11.00s——8 步蒸馏档，短提示词",
   "计时口径=ComfyUI execution_start→execution_success（文本编码+采样+VAE 解码，不含 HTTP 与排队）；墙钟比该值多约 0.3s",
   "并发：8 路 480p 同时提交全部成功，队列串行（总 14.24s；4 路 7.08s）；2 路 1080p 22.69s；单作业 batch=4 6.70s（1.67s/张）",
   "内存：容器内存帽 24GiB；宿主可用内存最低 74.0G（1080p 档）；首图含权重加载 17.6s",
   "图像生成类本条最优指标=480p 单张生成时间；与其他分辨率口径的条目比较时按注记对照"
  ],
  "sections": [
   {
    "h_html": "实测记录",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "口径：ComfyUI 0.37.0 + 官方 Z-Image Turbo 工作流（UNETLoader NVFP4 / CLIPLoader lumina2 + Qwen3-4B FP8 / AE VAE / KSampler 8 步 / CFG 1 / res_multistep / simple）。每档 5 次独立种子；480p 请求 854×480（ComfyUI 按 8 像素对齐输出 848×480）。4 路并发=同时提交 4 个 480p 作业；batch=4=单作业一次生成 4 张。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "ace-step1-5": {
  "slug": "ace-step1-5",
  "title": "Ace-Step 1.5",
  "measured": "2026-12-07",
  "facts": [
   {
    "k": "类别",
    "v_html": "音频",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "2.4B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "bf16（权重 9.4G）",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "Ace-Step 1.5（/v1/music）",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "容器帽 16G；权重 9.4G",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "AceStep/Ace-Step1.5（bf16）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-12-07 1× Spark 实测（RM 配方 ace-step1-5，bf16；POST /v1/music）：<strong>180s（3 分钟）歌曲 P50 4.42s<\/strong>（4.36–4.42，n=3，墙钟=POST 到完整接收 WAV）；60s 1.43s；10s 暖态 0.40s。输出 48 kHz 立体声 16-bit WAV（180s=34,560,044 B）。<strong>并发<\/strong>：4 路 180s 同时提交全部成功，总墙钟 17.53s（≈0.86s/首，引擎批处理）。响度校验 mean −19.4 dB / max −1.0 dB（180s 样本，非静音）；主观音质未评。",
    "items_html": []
   },
   {
    "k": "复核（2026-12-12）",
    "v_html": "2026-12-12 在 77.35（RTX Spark N1X）用移动硬盘 raytone-models-kit 的同一镜像复跑：180s 歌曲 n=3 = 4.51 / 4.44 / 4.43s（P50 4.44s），输出 34,560,044 B，与 147 上原始记录（4.36/4.42/4.42）一致。与 ACE Music 不可直接比较（5 Hz 规划 + turbo DiT vs 25 Hz 自回归 token）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "180s（3 分钟）歌曲 P50 <strong>4.42s<\/strong>（4.36–4.42，n=3，墙钟含 HTTP 与写盘）；60s 1.43s；10s 暖态 0.40s",
   "输出 48 kHz 立体声 16-bit WAV（180s = 34,560,044 B）；响度 mean −19.4 dB / max −1.0 dB，非静音；主观音质未评",
   "并发：4 路 180s 同时提交全部成功，总墙钟 17.53s（批处理，≈0.86s/首）",
   "单次最长 600s；请求字段 prompt / lyrics / duration / bpm / keyscale / timesignature / vocal_language / seed"
  ],
  "sections": [
   {
    "h_html": "实测记录",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "口径：147 单机，RM 配方 ace-step1-5（bf16）；每档 3 次不同种子；墙钟=POST 到完整接收 WAV；并发=4 线程同时提交 180s 请求。音频质量为主观项，未做评审。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "yue2-3b": {
  "slug": "yue2-3b",
  "title": "YuE2-3B",
  "measured": "2026-12-07",
  "facts": [
   {
    "k": "类别",
    "v_html": "音频",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "3.6B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "bf16（权重 6.8G + VAE 507M）",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "yue2_infer 0.1.5（torch backend / CUDA graph）",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—（曲长由歌词决定，不是入参）",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 7.3G；147 容器直跑（raytone/comfyui:local + /deps）",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "m-a-p/YuE2-3B + m-a-p/YuE2-Vae；官方 wheel yue2_infer 0.1.5；许可 CC BY-NC 4.0（非商用）；Raytone Models 配方 yue2-3b（engine=yue2，raytone/media，已签名）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-12-07 1× RTX Spark N1X（147，容器直跑，CUDA graph + flash attention）：<strong>180s 歌曲 183.9s<\/strong>（暖态，曲长 179.8s）；暖态 4 首 <strong>150.6 / 157.6 / 163.3 / 183.9 s<\/strong>（曲长 151.6–179.8s，RTF 0.98–1.02）；加载 4.5–6.0s。分段：规划 24–33s、语义 LM 94–112s（40.5–42.7 tok/s）、NAR 25–32s、VAE 5.4–11.5s。<strong>首跑含一次性初始化 1189/1419 s<\/strong>（两次独立进程，不计入）。输出 48 kHz 立体声 WAV；引擎单实例串行，无批处理/并发增益。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "180s（3 分钟）歌曲暖态 <strong>183.9s<\/strong>（曲长 179.8s）；暖态 4 首 150.6–183.9s，RTF ≈ 1.0×实时",
   "分段：规划 24–33s · 语义 LM 94–112s（40.5–42.7 tok/s） · NAR 25–32s · VAE 5.4–11.5s；加载 4.5–6.0s",
   "曲长由歌词决定（不是入参）；输出 48 kHz 立体声 WAV；单实例串行，无并发增益",
   "首跑含一次性初始化 1189/1419 s（独立进程各一次）；许可 CC BY-NC 4.0，仅限非商用"
  ],
  "sections": [
   {
    "h_html": "实测记录",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "口径：147 单机，容器 raytone/comfyui:local + /deps（diffusers 0.39.0 / accelerate 1.14.0 / yue2_infer 0.1.5 / tiktoken），device=cuda，backend=torch（CUDA graph），memory_budget 110G；墙钟=pipe() 调用返回；每首不同种子；曲长由模型按歌词规划，非入参。暖态统计剔除每个进程的首跑。音质为主观项，未做评审。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "moss-image": {
  "slug": "moss-image",
  "title": "MOSS-Image-SFT",
  "measured": "2026-12-07",
  "facts": [
   {
    "k": "类别",
    "v_html": "图像",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "5B BF16",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "bf16（权重 25G，VAE fp32）",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "diffusers 0.39.0（custom_pipeline pipeline_moss_image）+ accelerate 1.14.0",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "—（分辨率须为 16 的倍数；50 步 / CFG 3.0 / uncond_skip_layers [22]）",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "峰值 30.3G（864×480–1024²）；权重 25G",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "OpenMOSS/MOSS-Image-SFT；许可 Apache-2.0；Raytone Models 配方 moss-image（engine=moss，raytone/media，已签名）",
    "items_html": []
   },
   {
    "k": "我方实测",
    "v_html": "2026-12-07 1× RTX Spark N1X（147，容器直跑，CUDA）：<strong>480p（864×480）49.1 s<\/strong>（暖态两张 49.14/49.15；进程首张 55.8–56.1）；<strong>720p（1280×720）123.0 s<\/strong>；<strong>1024² 139.5 s<\/strong>（各 n=2）。加载 = from_pretrained 3.7–4.1 s + 预触页 1.6 s + 搬卡 1.1–1.4 s（25G）；峰值 28.5–30.3G。50 步 / CFG 3.0 / uncond_skip_layers [22]；输出 PNG 尺寸 σ 65–72（非空图）。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "480p（864×480）<strong>49.1 s<\/strong>（暖态；进程首张 55.8–56.1 s）；720p 123.0 s；1024² 139.5 s（50 步）",
   "加载：from_pretrained 3.7–4.1 s + 预触页 1.6 s + 搬卡 1.1–1.4 s；峰值显存 28.5–30.3 GB",
   "🔴搬卡前必须逐 tensor CPU 预触页：safetensors mmap 首次 CUDA pin 仅 ~5 MB/s（25G ≈ 90 分钟，假死）",
   "许可 Apache-2.0；分辨率须为 16 的倍数；单 worker 串行"
  ],
  "sections": [
   {
    "h_html": "实测记录",
    "level": 2,
    "blocks": [
     {
      "t": "quote",
      "html": "口径：147 单机，容器 raytone/comfyui:local + /deps（diffusers 0.39.0 / accelerate 1.14.0 / safetensors 加载 custom_pipeline），torch_dtype={default: bf16, vae: fp32}；常驻加载口径（只计生成，不计加载）；50 步、CFG 3.0、uncond_skip_layers [22]；墙钟=pipe() 返回；每档不同种子 n=2。图像质量为主观项，未做评审。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "medgemma-2-26b-a4b-7735": {
  "slug": "medgemma-2-26b-a4b-7735",
  "title": "MedGemma-2-26B-A4B-it",
  "measured": "2026-12-11",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm / vision",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "26B-A4B（Gemma 4 多模态）",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "Q4_K_XL GGUF 16.95G + mmproj-F16 1.19G",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "llama.cpp iso-lite-v0.1.18（raytone-models，aarch64 / CUDA sm_110）",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "32K 总 / 4 槽 × 8K（单槽 8K）",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "权重 18.2G；容器帽 90G",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "mac17 同权重的 GB10 侧验证；ModelScope unsloth Q4_K_XL + mmproj-F16，sha256 对 mac17 一致。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "单流中位 60.1 tok/s",
   "C4 164.9 tok/s 聚合",
   "图像通路 ✓（圆形/正方形）",
   "77.35 RTX Spark N1X / 20 核 / 120G"
  ],
  "sections": [
   {
    "h_html": "实测",
    "level": 2,
    "blocks": [
     {
      "t": "table",
      "head": [
       "用例",
       "输出",
       "decode",
       "口径"
      ],
      "rows": [
       [
        "中文文本 ×3（128 tok）",
        "384 tok",
        "60.07（中位）",
        "temp 0，thinking off；单流 59.19/60.07/60.15"
       ],
       [
        "C4（4×128 tok）",
        "512 tok",
        "164.93 agg",
        "墙钟 3.10 s；单请求 43.7–44.2"
       ],
       [
        "图像理解（合成图）",
        "5 tok",
        "53.76",
        "红圆+蓝方 → 「圆形，正方形」；117 prompt tok"
       ]
      ]
     }
    ]
   },
   {
    "h_html": "配置",
    "level": 2,
    "blocks": [
     {
      "t": "code",
      "text": "raytone-models start unsloth/medgemma-2-26b-a4b-it-GGUF --engine llamacpp --name medgemma-2-26b-a4b --port 18080 --role vision --memory-gib 90 --arg model-file=medgemma-2-26B-A4B-it-UD-Q4_K_XL.gguf --arg mmproj-file=mmproj-F16.gguf --arg ctx-size=32768 --arg n-gpu-layers=999 --arg jinja --arg flash-attn=on --arg parallel=4"
     },
     {
      "t": "p",
      "html": "SSH 下 pkexec 不可用，需 <code>RAYTONE_MODELS_ELEVATE=sudo</code> 并走 root/sudo；服务自报 n_slots=4 / n_ctx_slot=8192 / kv_unified=false。"
     }
    ]
   },
   {
    "h_html": "口径与边界",
    "level": 2,
    "blocks": [
     {
      "t": "p",
      "html": "Q4_K_XL 质量未与 BF16 或医学基准对照；图像验证是合成色块，不是临床影像。MedGemma 定位研究/辅助，不用于诊断。32K 是 4 槽总量，单请求 >8K 需改 parallel=1 或提高总 ctx。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "nemochonk-nano-95b-a7b": {
  "slug": "nemochonk-nano-95b-a7b",
  "title": "Mistral 5 Nano · NemoChonk 95B-A7B（单机 N1X）",
  "measured": "2026-12-19",
  "facts": [
   {
    "k": "类别",
    "v_html": "llm / vision",
    "items_html": []
   },
   {
    "k": "参数 / 架构",
    "v_html": "95.2B 总参 / 6.7B 激活（MoE：72 sublayer = 32 GDP linear-attn + 8 sparse-MQA + 28 MoE(512 routed, top-10 + shared)）",
    "items_html": []
   },
   {
    "k": "量化",
    "v_html": "原生 MXFP4 59G（4 shards，63.3GB）+ E32 在线 INT4-g32（GDP/FFN/shared/MTP/lm_head）+ SparseMQA/latent MXFP8",
    "items_html": []
   },
   {
    "k": "引擎",
    "v_html": "vLLM（vllm-omni nightly f6e0087 + mistral fork 16916ca8 + tonyd2wild patches）",
    "items_html": []
   },
   {
    "k": "TP",
    "v_html": "1",
    "items_html": []
   },
   {
    "k": "上下文",
    "v_html": "1,048,576（1M；/v1/models 自报 max_model_len）",
    "items_html": []
   },
   {
    "k": "内存占用",
    "v_html": "GMU 0.75（预算 90.16 GiB）；起服后 MemAvailable ≈18 GiB",
    "items_html": []
   },
   {
    "k": "来源与关系",
    "v_html": "mistralai/NemoChonk-Nano-95B-A7B-Preview（10 文件 59.0 GiB，sha256 对配方 weights.sha256 全一致）；tonyd2wild/Mistral5-NemoChonk-Nano-DGX-Spark 配方，VARIANT=E32 最高 C1。",
    "items_html": []
   }
  ],
  "highlights_html": [
   "单流贪心 80.5 tok/s（英文代码 512 tok 稳态解码；默认采样中文 41–49）",
   "并发聚合 c4 153 / c8 192 / c16 256 tok/s（与作者曲线一致）",
   "compass v20.22 score100 96.68（11 模型第 1；主池 96.31）",
   "1M 上下文 · MTP3（acceptance ~45%）· max_num_seqs 24",
   "77.35 RTX Spark N1X / 120G"
  ],
  "sections": [
   {
    "h_html": "实测",
    "level": 2,
    "blocks": [
     {
      "t": "table",
      "head": [
       "用例",
       "输出",
       "吞吐",
       "口径"
      ],
      "rows": [
       [
        "单流 贪心（512 tok 英文代码）",
        "512 tok",
        "80.5 tok/s",
        "temperature 0；稳态解码不含 TTFT（墙钟 76.4）；3 次 83.1/78.4/80.0"
       ],
       [
        "单流 贪心（1024 tok 英文代码）",
        "1024 tok",
        "76.3 tok/s",
        "temperature 0；墙钟 74.3"
       ],
       [
        "单流 贪心（512 tok 英文散文）",
        "512 tok",
        "65.3 tok/s",
        "temperature 0；60.7/69.9"
       ],
       [
        "单流 默认采样（512 tok 中文散文）",
        "512 tok",
        "43.2 tok/s",
        "无 temperature；41.3/45.2（早先 64.3 为默认口径另一 prompt，复测 41–49）"
       ],
       [
        "并发 4",
        "2048 tok",
        "153.0 agg",
        "512 tok/req，墙钟 13.4s"
       ],
       [
        "并发 8",
        "4096 tok",
        "192.3 agg",
        "墙钟 21.3s"
       ],
       [
        "并发 16",
        "8192 tok",
        "256.4 agg",
        "墙钟 31.9s；MTP acceptance ~42–45%"
       ]
      ]
     },
     {
      "t": "p",
      "html": "冒烟：chat 正常（reasoning 字段 <code>message.reasoning</code>）；tools 返回 tool_calls + finish_reason=tool_calls；streaming + include_usage 正常；thinking 无 off 档，<code>reasoning_effort</code> 可选 low/high/max（默认 high）。"
     }
    ]
   },
   {
    "h_html": "配置",
    "level": 2,
    "blocks": [
     {
      "t": "code",
      "text": "NEMO_HOME=~/nemochonk MODEL_DIR=~/models/NemoChonk-Nano-95B-A7B-Preview PORT=18010 MAXSEQS=24 ./scripts/start.sh\nVARIANT=E32 · vLLM: --tokenizer-mode mistral --config-format mistral --load-format mistral --reasoning-parser mistral --tool-call-parser mistral --enable-auto-tool-choice --max-model-len 1048576 --max-num-seqs 24 --max-num-batched-tokens 8192 --gpu-memory-utilization 0.75 --speculative-config '{\"method\":\"mtp\",\"num_speculative_tokens\":3}'"
     }
    ]
   },
   {
    "h_html": "质量 · compass v20.22",
    "level": 2,
    "blocks": [
     {
      "t": "table",
      "head": [
       "层",
       "得分",
       "明细"
      ],
      "rows": [
       [
        "主池 score100_55",
        "96.31",
        "main 37/38；thin 0 / transport 0"
       ],
       [
        "agent",
        "0.810",
        "T8 6/7 题（17/21 格）"
       ],
       [
        "code",
        "1.000",
        "T1–T4 21/21"
       ],
       [
        "long",
        "1.000",
        "T9 5/5"
       ],
       [
        "reason",
        "1.000",
        "T7 5/5"
       ],
       [
        "rt",
        "0.978",
        "44/45"
       ],
       [
        "覆盖层 S_lh",
        "1.000",
        "T-L1/T-L2 各 1 个有效 rep"
       ],
       [
        "合成 score100_v2022",
        "96.68",
        "11 模型第 1（90/10）"
       ]
      ]
     },
     {
      "t": "p",
      "html": "口径：8 并发、超时 900/600/900、恒思考单臂（无 off）、reasoning 字段；RT 4 个 transport 格（NFS/14 ×3、NFS/13 rep3）以 2 workers + 900s read timeout 补测 12/12 通过；引擎空 assistant 消息修复后重跑。"
     }
    ]
   },
   {
    "h_html": "口径与边界",
    "level": 2,
    "blocks": [
     {
      "t": "p",
      "html": "作者自报 E32 C1 71.5 tok/s（temp 0）；我方贪心（temp 0）英文代码 512-token 单流稳态解码 <b>80.5 tok/s</b>（墙钟 76.4），已超作者口径；默认采样 + 中文散文只有 41–49（MTP 平均接受 1.3–1.6 vs 贪心代码 2.5–2.7），说明 C1 强依赖采样与内容。并发曲线与作者公开数据一致（作者 c8 168 / c16 220）。KV cache 使用率 c16 仅 7.9%，不是容量瓶颈。质量：compass v20.22 score100 96.68（11 模型第 1）。"
     }
    ]
   }
  ],
  "withheld": false
 },
 "deepseek-v4.1-flash-1214-mia155": {
 "slug": "deepseek-v4.1-flash-1214-mia155",
 "title": "DeepSeek-V4.1-Flash-1214 / Mia EXL3 1.55bpw（单机 N1X）",
 "measured": "2026-12-19",
 "facts": [
  {
   "k": "类别",
   "v_html": "llm",
   "items_html": []
  },
  {
   "k": "参数 / 架构",
   "v_html": "DeepSeek-V4.1-Flash-1214 MoE（552B 骨干 + Engram 表）",
   "items_html": []
  },
  {
   "k": "量化",
   "v_html": "EXL3 1.7.1 mul1 1.55bpw（108.6 GiB，116 文件：routed-* 35×2.47G + dense-00..40 4.47G + mtp 2.86G + native 1.53G + vision 0.90G）+ 外部 Engram 47/48（203,073,077,576 B → packed 189G）",
   "items_html": []
  },
  {
   "k": "引擎",
   "v_html": "TensorFold dsv41-serve（ashhart/TensorFold @83b5b7f1；镜像 tensorfold-dsv41:dsv41-mul1-tp2-3304323c2bfe 40GB）",
   "items_html": []
  },
  {
   "k": "TP",
   "v_html": "1（1× RTX Spark N1X 120 GiB UMA）",
   "items_html": []
  },
  {
   "k": "上下文",
   "v_html": "1,048,576（1M；/v1/models context_length=max_model_len=1048576）",
   "items_html": []
  },
  {
   "k": "内存占用",
   "v_html": "boot end MemAvailable 4.70 GiB（device 108.56 GiB）；after-load 4.4 GiB；serving ≈4.3 GiB；worst serving point 3.70 GiB；docker 110.9/120.2 GiB；memguard floor 1.5 GiB",
   "items_html": []
  },
  {
   "k": "启动",
   "v_html": "start.sh 515 s 就绪（loaded in 513.6s）；prepare-tp1.sh：engram pack 189G（~10min）+ assets（AOT cubin 编译 ~1.3min）",
   "items_html": []
  },
  {
   "k": "来源与关系",
   "v_html": "Mia-AiLab/DeepSeek-V4.1-Flash-1214-One-DGX-Spark（rev 79cfc0c795b7…，108.6 GiB）+ deepseek-ai/DeepSeek-V4.1-Flash-1214 Engram 47/48；社区 1×DGX Spark 自报 C1 34.0 / C2 49.0 / C4 59.8",
   "items_html": []
  }
 ],
 "highlights_html": [
  "单流解码 46.4 tok/s（最优；短 prompt 贪心 38.0/46.4，2K 35.9/37.9；采样 38.5–43.3）",
  "C2 71.6 / C4 118.3 tok/s 聚合（4×186 tok 6.29 s）",
  "1M 上下文起服成功（1,048,576；KV pool 1,048,576 tokens = 1.75 GiB，4 slots · DSpark）",
  "MemAvailable 起服后 ≈4.3 GiB（boot end 4.70）· 启动 515 s",
  "prefill 2.3K 冷态 ≈1262 tok/s（TTFT 1.845 s）· 质量 5/5",
  "77.35 RTX Spark N1X / 120G"
 ],
 "sections": [
  {
   "h_html": "实测",
   "level": 2,
   "blocks": [
    {
     "t": "table",
     "head": [
      "用例",
      "输出",
      "吞吐",
      "口径"
     ],
     "rows": [
      [
       "单流 贪心 短 prompt（19 tok）",
       "186 tok",
       "38.0 / 46.4 tok/s",
       "temp 0；两次（5.25s / 4.18s）"
      ],
      [
       "单流 采样 短 prompt",
       "198 / 172 tok",
       "41.7 / 43.3 tok/s",
       "temp 1.0；两次"
      ],
      [
       "单流 贪心 2K prompt（2323 tok）",
       "176 tok",
       "35.9 / 37.9 tok/s",
       "temp 0；两次"
      ],
      [
       "单流 采样 2K prompt",
       "184 / 209 tok",
       "38.5 / 38.7 tok/s",
       "temp 1.0；两次"
      ],
      [
       "prefill 2.3K",
       "2323 tok",
       "1262 tok/s",
       "冷态 1.841 s（TTFT 1.845）；同 prompt 热 0.244 s（prefix cache）"
      ],
      [
       "并发 2",
       "2×186 tok",
       "71.6 agg",
       "墙钟 5.19 s；单请求 37.4 / 38.9 tok/s"
      ],
      [
       "并发 4",
       "4×186 tok",
       "118.3 agg",
       "墙钟 6.29 s；单请求 31.0–33.7 tok/s"
      ],
      [
       "质量抽样 5 题",
       "—",
       "5/5",
       "17×23=391 · sum(range(1,11))=55 · is_palindrome ✓ · 120km/1.5h=80 · 序列→42"
      ]
     ]
    },
    {
     "t": "p",
     "html": "冒烟：17*23 → 391；<code>/v1/chat/completions</code> 响应带 <code>tensorfold</code> 计时块（tokens_per_second / time_to_first_token / prefill_seconds）；<code>enable_thinking=false</code>；Anthropic <code>/v1/messages</code> 兼容；/v1/models 自报 context_length=max_model_len=1048576。"
    }
   ]
  },
  {
   "h_html": "前置与配置",
   "level": 2,
   "blocks": [
    {
     "t": "p",
     "html": "headless：multi-user.target + <code>/proc/cmdline</code> kho=off；spark-attic 0.1.9（mode heap，atticd ready 4,094 MiB；start.sh ATTIC_MIB=2044）；<code>vm.watermark_boost_factor=0</code> + compact_memory；prepare-tp1.sh（AUTO_DOWNLOAD=0，TP=1；git insteadOf 指 ~/localrepos，image hash 3304323c2bfe 不变）→ PREP_EXIT=0；start.sh → :8888。"
    },
    {
     "t": "code",
     "text": "./start.sh  (~/mia-one-spark; port 8888, model DeepSeek-V4.1-Flash-1214)\n# 关键参数: CONTEXT=1048576 POOL_TOKENS=1048576 SLOTS=4 DRAFTS=1(DSpark) TP=1\n# 准备: AUTO_DOWNLOAD=0 ./scripts/prepare-tp1.sh\n# 镜像: tensorfold-dsv41:dsv41-mul1-tp2-3304323c2bfe (40GB)"
    }
   ]
  },
  {
   "h_html": "口径与对照",
   "level": 2,
   "blocks": [
    {
     "t": "p",
     "html": "社区（1× DGX Spark，1.55bpw + DSpark + Vision）自报 C1 34.0（TTFT 322ms）/ C2 49.0 / C3 56.7 / C4 59.8 聚合、prefill 4K~256K 2058→1750 tok/s、DRAFTS=0 C1≈29。我方 C1 38–46 > 34；C2 71.6 / C4 118.3 明显高于 49/59.8（口径偏乐观：256 tok 短答）；prefill 2.3K 冷态 1262 低于社区 4K 2058。对照 YoungAi 单机 60.4 tok/s / 512K：Mia C1 约 6 成，但 1M ctx + C4 聚合更高。"
    }
   ]
  }
 ],
 "withheld": false
},
"muse-glimmer-15-30b": {
 "slug": "muse-glimmer-15-30b",
 "title": "Muse-Glimmer 1.5-30B / NVFP4 + DFlash-2（单机 N1X）",
 "measured": "2026-12-20",
 "facts": [
  {
   "k": "类别",
   "v_html": "llm / vision（文本+图像+视频入，文本出）",
   "items_html": []
  },
  {
   "k": "参数 / 架构",
   "v_html": "~29.6B dense（52 层、hidden 6656、32Q/2KV GQA、head_dim 128、滑窗 2048 [L,L,L,G]、FFN 19968、vocab 202048）+ ~1.8B ViT-G/14 perception encoder；1M+ ctx",
   "items_html": []
  },
  {
   "k": "量化",
   "v_html": "ModelOpt QAD NVFP4 17G（5 shards；4-bit packed embedding、MLP/attn NVFP4/W4A16、vision MXFP8）+ DFlash-2 assistant 1.8G（NVFP4）",
   "items_html": []
  },
  {
   "k": "引擎",
   "v_html": "SGLang（lmsysorg/sglang:dev-muse-glimmer-15）（arm64 manifest sha256:cb274be0…；60.8GB）",
   "items_html": []
  },
  {
   "k": "TP",
   "v_html": "1（1× RTX Spark N1X 120 GiB UMA）",
   "items_html": []
  },
  {
   "k": "上下文",
   "v_html": "1,048,576（1M；/v1/models 自报 max_model_len）",
   "items_html": []
  },
  {
   "k": "内存占用",
   "v_html": "mem-fraction-static 0.5；起服后 MemAvailable ≈31.9 GiB（33.45 GB）；KV max_total_num_tokens 565,954（full 565,954 bf16 + SWA 452,763 bf16）；available_gpu_mem 32.27 GB",
   "items_html": []
  },
  {
   "k": "启动",
   "v_html": "docker run → ready 83.7 s（GB10 prefault 补丁 + 持久化 SGLang 缓存；主权重 2.20 s + draft 0.18 s + CUDA graph capture ≈29 s）；未优化 34 min",
   "items_html": []
  },
  {
   "k": "质量 · compass v20.22",
   "v_html": "score100 94.57（12 模型第 2；90/10 合成）；主池 93.97（逐轮 95.28/95.28/91.36，sd 2.26；agent 0.714 / code 0.984 / long 1.000 / reason 0.944 / rt 1.000）；覆盖层 S_lh 1.000 · 2026-12-20",
   "items_html": []
  },
  {
   "k": "来源与关系",
   "v_html": "ModelScope meta-models/Muse-Glimmer-1.5-30B（HF meta-models/Muse-Glimmer-1.5-30B-NVFP4 + -assistant）；SGLang dev-muse-glimmer-15 镜像；GETTING_STARTED 推荐 DFLASH 配方",
   "items_html": []
  }
 ],
 "highlights_html": [
  "2K prompt 贪心 92.7 tok/s（短 prompt 贪心 57.3/59.3；默认采样 62.2–63.8）",
  "C4 210.2 / C2 113.9 tok/s 聚合（短 prompt 各 192 tok）",
  "起服 83.7 s（prefault 补丁：34 min → 83.7 s；主权重 2.20 s）",
  "1M 上下文（max_total_num_tokens 565,954 · full + SWA）· DFLASH draft16",
  "MemAvailable 起服后 ≈31.9 GiB · 质量抽样 3/3",
  "compass v20.22 score100 94.57（12 模型第 2；主池 93.97）",
  "77.35 RTX Spark N1X / 120G"
 ],
 "sections": [
  {
   "h_html": "实测",
   "level": 2,
   "blocks": [
    {
     "t": "table",
     "head": [
      "用例",
      "输出",
      "吞吐",
      "口径"
     ],
     "rows": [
      [
       "短 prompt 贪心（161 tok）",
       "256 tok",
       "57.3 / 59.3 tok/s",
       "temperature 0；TTFT 0.215–0.262 s；墙钟 4.71/4.51 s"
      ],
      [
       "短 prompt 默认采样",
       "256 tok",
       "62.2 / 63.8 tok/s",
       "temp 1.0 / top_p 0.95 / top_k 64；TTFT 0.22–1.28 s"
      ],
      [
       "2K prompt 贪心（1963 tok）",
       "128 tok",
       "92.5 / 92.7 tok/s",
       "temperature 0；TTFT 冷 1.484 s / 暖 0.220 s（前缀缓存）；prefill ≈1323 tok/s"
      ],
      [
       "并发 2",
       "384 tok",
       "113.9 agg",
       "短 prompt 各 192 tok；wall 3.37 s"
      ],
      [
       "并发 4",
       "768 tok",
       "210.2 agg",
       "短 prompt 各 192 tok；wall 3.65 s；每请求 56–59 tok/s"
      ],
      [
       "质量抽样（reasoning_effort=low）",
       "—",
       "3/3 ✓",
       "17×23=391；is_palindrome；60 km/h×2.5 h=150 km"
      ]
     ]
    },
    {
     "t": "p",
     "html": "API：OpenAI <code>/v1/chat/completions</code> 流式+include_usage 正常；<code>--reasoning-parser muse</code> 分离 <code>reasoning_content</code>/<code>content</code>；默认采样 temp 1.0 / top_p 0.95 / top_k 64；<code>reasoning_effort</code> low/medium/high/xhigh（默认 xhigh）；model id <code>muse-glimmer-1.5-30b</code>；端口 8888。"
    }
   ]
  },
  {
   "h_html": "配置",
   "level": 2,
   "blocks": [
    {
     "t": "code",
     "text": "docker run -d --name muse-glimmer --gpus all --ipc=host --shm-size 32g --network host \\\n  -v /home/raytone/models:/models:ro \\\n  -v /home/raytone/muse_patch/weight_utils.py:/sgl-workspace/sglang/python/sglang/srt/model_loader/weight_utils.py:ro \\\n  -v /home/raytone/muse_cache:/root/.cache/sglang \\\n  docker.m.daocloud.io/lmsysorg/sglang:dev-muse-glimmer-15 \\\n  python3 -m sglang.launch_server --model-path /models/Muse-Glimmer-1.5-30B-NVFP4 \\\n    --served-model-name muse-glimmer-1.5-30b --host 0.0.0.0 --port 8888 \\\n    --kv-cache-dtype bf16 --reasoning-parser muse --tool-call-parser muse \\\n    --speculative-algorithm DFLASH --speculative-draft-model-path /models/Muse-Glimmer-1.5-30B-NVFP4-assistant \\\n    --speculative-draft-model-quantization modelopt_fp4 --speculative-draft-kv-cache-dtype bf16 \\\n    --speculative-num-draft-tokens 16 --mem-fraction-static 0.5"
    }
   ]
  },
  {
   "h_html": "质量 · compass v20.22",
   "level": 2,
   "blocks": [
    {
     "t": "table",
     "head": [
      "层",
      "得分",
      "明细"
     ],
     "rows": [
      [
       "主池 score100_55",
       "93.97",
       "逐轮 95.28 / 95.28 / 91.36；sd 2.26；thin 0 / transport 0"
      ],
      [
       "agent",
       "0.714",
       "T8 5/7（失败 8 格：T8/10 r2、T8/11 r1+r3、T8/12 r1/r2/r3 均 max_turns=60）"
      ],
      [
       "code",
       "0.984",
       "T4/1 r3 IndentationError"
      ],
      [
       "long",
       "1.000",
       ""
      ],
      [
       "reason",
       "0.944",
       "T7/06 r3 no FINAL"
      ],
      [
       "rt",
       "1.000",
       "17/17"
      ],
      [
       "覆盖层 S_lh",
       "1.000",
       "T-L1 rep3 1.0（1683s；rep1/rep2 1800s item_deadline 删失）；T-L2 3/3（1109/873/797s）"
      ],
      [
       "合成 score100_v2022",
       "94.57",
       "12 模型第 2（90/10）；逐轮合成分仅 rep3=92.22"
      ]
     ]
    },
    {
     "t": "p",
     "html": "口径：peer compass 跑 3 轮完整 v20.22（主池 55×3 → RT 17×3 → 覆盖层 2×3），盐 20261211v2020calib、8 并发（item-workers 8 / nested 2 / RT 8）、超时 900/600/900、--no-stream --no-temperature、默认 reasoning_effort=xhigh（单臂，无 off）。0 API error / 0 transport。"
    }
   ]
  },
  {
   "h_html": "口径与边界",
   "level": 2,
   "blocks": [
    {
     "t": "p",
     "html": "数字为 OpenAI API 端到端单请求口径（流式；解码=(comp−1)/(wall−ttft)）。未测：图像/视频输入、tools 实测、1M 长上下文压力、nvfp4 KV 档。旧镜像 <code>dev-muse-glimmer</code>（2026-08-10）加载报 embed_tokens 维度错（不支持 4-bit embedding），必须用 <code>dev-muse-glimmer-15</code>。"
    }
   ]
  }
 ],
 "withheld": false
},
"qwen4-35b-a3b-thor-pico": {
 "slug": "qwen4-35b-a3b-thor-pico",
 "title": "Qwen4-35B-A3B · Thor · pico-thor-qwen4 + DFlash2-Agent（单机 77.32）",
 "measured": "2026-12-19",
 "facts": [
  {
   "k": "类别",
   "v_html": "llm / vision（多模态 text+image；capabilities vision/tools/reasoning）",
   "items_html": []
  },
  {
   "k": "参数 / 架构",
   "v_html": "Qwen4-35B-A3B（35B 总参 / 3B 激活 MoE；dense fp8；Vision Encoder BF16 27 层 ViT + Merger 851.8 MiB）",
   "items_html": []
  },
  {
   "k": "量化",
   "v_html": "NVFP4 44G（11 safetensors，46,877,915,780 B）+ DFlash2-Agent 草稿 754 MB（790,326,352 B；dari-ai/Qwen4-35B-A3B-DFlash2-Agent）",
   "items_html": []
  },
  {
   "k": "引擎",
   "v_html": "pico-thor-qwen4 v0.10.0（tu95/pico-thor-qwen4；C++20/CUDA 单二进制，内嵌 HTTP/Web UI；自带 CUDA 13.5.1 兼容运行时 + cuBLAS 13.11）",
   "items_html": []
  },
  {
   "k": "硬件",
   "v_html": "1× NVIDIA Thor（Jetson AGX Thor，sm_110a，122.80 GiB 统一内存，driver 595.78/CUDA 13.2）",
   "items_html": []
  },
  {
   "k": "上下文",
   "v_html": "262,144（max_model_len）；4 slots × 262K 甜点档；KV fp8 E4M3",
   "items_html": []
  },
  {
   "k": "内存占用",
   "v_html": "起服后稳态 MemAvailable ≈29.9 GiB（29–32）；HUGEPAGES 21760×2MiB=42.50 GiB；权重 21.34 GiB GPU VRAM；slots 12.50 GiB；PLE 2-way cache 2048 MiB",
   "items_html": []
  },
  {
   "k": "启动",
   "v_html": "systemd qwen4.service → ready ≈7 s（热）/ ~19 s（冷些）；通常 10–20 s 到 /health 200",
   "items_html": []
  },
  {
   "k": "部署",
   "v_html": "77.32 /home/raytone/pico-thor-qwen4，systemd qwen4.service，http://192.168.77.32:8000/v1，model id qwen4-35b-a3b",
   "items_html": []
  }
 ],
 "highlights_html": [
  "贪心单流 399.0 tok/s（bench3 口径；code 418.9；采样 136.6）",
  "C4 聚合 755.2 tok/s（code 695.4；采样 209.5）；C8 未测（4 slots）",
  "prefill8K 5494 tok/s · TTFT128 64.3 ms · TTFT8192 1493.5 ms",
  "chat 口径 code_1x 196.1 / code_4x 317.3 agg / prefill_96k 5417.2",
  "起服 ~7–19 s · MemAvailable ≈29.9 GiB · 4 slots × 262K fp8 KV",
  "1× Jetson AGX Thor（sm_110a）/ 122 GiB · pico-thor-qwen4 v0.10.0"
 ],
 "sections": [
  {
   "h_html": "实测",
   "level": 2,
   "blocks": [
    {
     "t": "table",
     "head": [
      "用例",
      "输出",
      "吞吐",
      "口径"
     ],
     "rows": [
      [
       "bench3 贪心 单流",
       "256 tok",
       "399.0 tok/s",
       "TEMP=0, top_p .95, top_k 20；8 topics×256；range 392.7–407.5；code 418.9"
      ],
      [
       "bench3 贪心 C4",
       "1024 tok",
       "755.2 agg",
       "code 口径 695.4；C8 未测（max_slots=4）"
      ],
      [
       "bench3 贪心 prefill/TTFT",
       "8K / 128 tok",
       "prefill8K 5494 tok/s",
       "TTFT128 64.3 ms（code 70.2）；TTFT8192 1493.5 ms（code 1503.4）"
      ],
      [
       "bench3 采样 单流",
       "256 tok",
       "136.6 tok/s",
       "TEMP=1.0, top_p .95, top_k 20；range 87.3–366.6；C4 209.5；prefill8K 5383；TTFT128 63.8 ms；TTFT8192 1522.5 ms"
      ],
      [
       "thor_bench chat code_1x",
       "—",
       "196.1 tok/s",
       "TTFT 0.12 s；prose_1x 112.0；struct_1x 216.9；code_4x 317.3 agg；prefill_24k 5740.5；prefill_96k 5417.2（代码不同口径，勿与 bench3 混比）"
      ]
     ]
    },
    {
     "t": "p",
     "html": "验收：<code>--test-kernels</code> 79/79 PASS；<code>--test-parity</code> 100% BIT-EXACT（DFlash2 ON vs OFF）；needle 24k=<code>ALPHA-9042-THOR</code>、96k=<code>OMEGA-7731-BLACKWELL</code> 命中；compass v20.22 未测。启动：systemd qwen4.service → ready ≈7 s（热）/ ~19 s（冷些）；MemAvailable 稳态 ≈29.9 GiB。"
    }
   ]
  },
  {
   "h_html": "配置",
   "level": 2,
   "blocks": [
    {
     "t": "code",
     "text": "77.32 1× NVIDIA Thor (sm_110a, 122.80 GiB) · pico-thor-qwen4 v0.10.0 (tu95/pico-thor-qwen4)\n系统: systemd qwen4.service (root) · http://192.168.77.32:8000/v1 · model id qwen4-35b-a3b\n档位: PICO_MAX_SLOTS=4 · PICO_MAX_CONTEXT=262144 · HUGEPAGES=21760 · PLE_CACHE=2048\ndense=fp8 · kv=fp8 E4M3 · vision=bf16 (27L ViT+Merger 851.8 MiB) · DFlash2-Agent 754MB\n权重: RadixArk/Qwen4-35B-A3B-NVFP4 44G (11 shards, 46,877,915,780 B) · 草稿 dari-ai/Qwen4-35B-A3B-DFlash2-Agent 754MB\n引擎自带 ./cuda13/：CUDA 13.5.1 用户态兼容 libcuda 620.81 + cuBLAS 13.11.0.59 + libcudart 13.5.76"
    }
   ]
  },
  {
   "h_html": "口径与边界",
   "level": 2,
   "blocks": [
    {
     "t": "p",
     "html": "bench3 prompt 为重复句式，greedy 下 DFlash2 接受率高（399.0 与 chat 口径 code_1x 196.1 差异大，不可混比）；采样档 T>0 时服务端默认 anti-loop guardrail（presence_penalty/dry）生效。同机 77.32 对照 sglang+DFlash2 适配版：pico 单流 +133%（399.0 vs 171.5）、C4 +59%、TTFT128 快一倍；跨机 147 Spark sglang 197.9/543.7。77.35（sm_121a）起 pico 不可行（tcgen05.mma 不支持 sm_121a）。"
    }
   ]
  }
 ],
 "withheld": false
}
};
