/* spark/site/js/data/recipes.js — 由 tools/build.py 生成，勿手改。mode=public schema=1 generated=2026-12-03T11:34:24+0800 */
window.RZ_DATA = window.RZ_DATA || {};
window.RZ_DATA.recipes = [
 {
 id:  "qwen4-35b-a3b-aldrise",
 board:  "decode",
 name:  "Qwen4-35B-A3B",
 variant:  "ALDRISE V8.2",
 sub:  "35B-A3B-N20B-MTP2B NVFP4",
 task:  "llm",
 hardware:  "spark",
 sparks:  1,
 tp:  1,
 engine:  "aldrise",
 headline:  {
  value:  289.3,
  text:  "289.3",
  unit:  "tok/s"
 },
 caption:  "单流解码 · 最优口径（贪心）",
 sort_value:  289.3,
 config:  {
  engine_html:  "ALDRISE V8.2 · 原生 C++",
  setup_html:  " · NVFP4 46.9G + V8 sidecar 34.3G · DSpark×4 草稿",
  detail_html:  "贪心 · KV=fp8 · osaq295/topk12 · ctx 1M · 512tok · 2026-12-25"
 },
 notes_html:  [],
 date:  "2026-12-25",
 card:  "qwen4-35b-a3b-aldrise",
 facts:  [
  {
   k:  "参数 / 架构",
   v_html:  "35B-A3B-N20B-MTP2B NVFP4"
  },
  {
   k:  "量化",
   v_html:  "NVFP4 权重 46.9G（RadixArk）+ ALDRISE V8 sidecar 34.3G（PLE 4bit + osaq295 专家对 + 4×DSpark-16 草稿）"
  },
  {
   k:  "推理引擎",
   v_html:  "ALDRISE Engine V8.2.0（纯 C++17/CUDA 13 原生双进程，Apache-2.0 开源；本机 make 构建）"
  },
  {
   k:  "上下文",
   v_html:  "1048576（1M，/v1/models 自报）"
  },
  {
   k:  "内存占用",
   v_html:  "起服后宿主 MemAvailable ≈53.4G（总 120G）"
  },
  {
   k:  "慢加载警示",
   v_html:  "🔴 冷启 13–14 分钟；反复重启会触发 GPU 分配 wedge（仅重启可恢复）——常驻运行规避（systemd qwen4-aldrise.service）"
  }
 ],
 index:  {
  c1_html:  "289.3(贪心中位)/381.7(最好)",
  c4_html:  "463.5 agg(每流 112–124)",
  c8_html:  "",
  prefill_html:  "11,435（needle 96K 口径 15,274）",
  ttft_html:  "78ms"
 },
 setups:  [
  {
   id:  "main",
   sparks:  1,
   tp:  1,
   hardware:  "spark",
   engine:  "aldrise",
   engine_label_html:  "ALDRISE V8.2 · 原生 C++",
   setup_html:  " · NVFP4 46.9G + V8 sidecar 34.3G · DSpark×4 草稿",
   detail_html:  "贪心 · KV=fp8 · osaq295/topk12 · ctx 1M · 512tok · 2026-12-25",
   date:  null,
   headline:  {
    value:  289.3,
    text:  "289.3",
    unit:  "tok/s"
   }
  }
 ]
},
 {
  "id": "qwen4-35b-a3b",
  "board": "decode",
  "name": "Qwen4-35B-A3B",
  "variant": "",
  "sub": "35B-A3B-N20B-MTP2B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "sglang",
  "headline": {
   "value": 197.9,
   "text": "197.9",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径（贪心）",
  "sort_value": 197.9,
  "config": {
   "engine_html": "SGLang 0.5.24 · DFlash2",
   "setup_html": " · NVFP4 46.9G（含 N-gram 表）+ DFlash2 草稿 0.74G",
   "detail_html": "贪心 · DFlash2 block 8＋块验证/ReplaySSM · BF16 KV · util 0.65 / ctx 32K / 256tok · 2026-12-05"
  },
  "notes_html": [],
  "date": "2026-12-05",
  "card": "qwen4-35b-a3b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "35B-A3B-N20B-MTP2B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4 W4A4 专家（46.9G，含 FP8 N-gram 表 20.5G）+ DFlash2 草稿（0.74G 权重 / 1.3G 常驻）"
   },
   {
    "k": "推理引擎",
    "v_html": "SGLang 0.5.24 + DFlash2（block 8＋块验证）"
   },
   {
    "k": "上下文",
    "v_html": "32768（测档；原生 1M）"
   },
   {
    "k": "内存占用",
    "v_html": "bench 全程宿主可用内存最低 24.4G（util 0.65 静态池约 79G，KV ≈ 29G）"
   }
  ],
  "index": {
   "c1_html": "197.9(贪心)/64.1(采样)",
   "c4_html": "543.7(贪心)/183.4(采样)",
   "c8_html": "830.7(贪心)/245.1(采样)",
   "prefill_html": "4294",
   "ttft_html": "105.0ms",
    "c1nm_html": "31.3"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "sglang",
    "engine_label_html": "SGLang 0.5.24 · DFlash2",
    "setup_html": " · NVFP4 46.9G（含 N-gram 表）+ DFlash2 草稿 0.74G",
    "detail_html": "贪心 · DFlash2 block 8＋块验证/ReplaySSM · BF16 KV · util 0.65 / ctx 32K / 256tok · 2026-12-05",
    "date": null,
    "headline": {
     "value": 197.9,
     "text": "197.9",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "nemotron-3.5-lightning",
  "board": "decode",
  "name": "Nemotron-3.5-Lightning",
  "variant": "",
  "sub": "30B-A3B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "sglang",
  "headline": {
   "value": 152.6,
   "text": "152.6",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 152.6,
  "config": {
   "engine_html": "sglang a04d9a1a",
   "setup_html": " · NVFP4 21.58G + DSpark 草稿",
   "detail_html": "贪心 · accept≈3.9 · gmu 0.6 / mamba float16 / ctx 1M / cuda-graph-bs 4 · 2026-11-28"
  },
  "notes_html": [],
  "date": "2026-11-28",
  "card": "nemotron-3.5-lightning",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "30B-A3B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4(21.58G)+DSpark 草稿(1.35G)"
   },
   {
    "k": "推理引擎",
    "v_html": "sglang 配方镜像 a04d9a1a+DSPARK"
   },
   {
    "k": "上下文",
    "v_html": "1048576"
   },
   {
    "k": "内存占用",
    "v_html": "22.9G 权重；gmu.6；宿主可用内存最低 39.6G"
   }
  ],
  "index": {
   "c1_html": "110.1(我方,采样)/152.6(我方,贪心补测)",
   "c4_html": "209.6(我方)",
   "c8_html": "298.0",
   "prefill_html": "5192",
   "ttft_html": "103.8ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "sglang",
    "engine_label_html": "sglang a04d9a1a",
    "setup_html": " · NVFP4 21.58G + DSpark 草稿",
    "detail_html": "贪心 · accept≈3.9 · gmu 0.6 / mamba float16 / ctx 1M / cuda-graph-bs 4 · 2026-11-28",
    "date": null,
    "headline": {
     "value": 152.6,
     "text": "152.6",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "minicpm5-2b-nvfp4",
  "board": "decode",
  "name": "MiniCPM5-2B",
  "variant": "NVFP4",
  "sub": "2B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "llamacpp",
  "headline": {
   "value": 144.9,
   "text": "144.9",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 144.9,
  "config": {
   "engine_html": "llama.cpp b11221",
   "setup_html": " · WhiskyAKM NVFP4 GGUF 1.49G · c8 合计 626 / prefill 11.1k tok/s",
   "detail_html": "⚠不推荐档：compass v20.18 仅 7/55（质量崩，同机 Q8_0=16/55） · 详见 <a href=\"#board-small\" data-board=\"small\">1B–2B 小模型线<\/a> · 2026-11-29"
  },
  "notes_html": [
   " ⚠不推荐档：compass v20.18 仅 7/55（质量崩，同机 Q8_0=16/55）"
  ],
  "date": "2026-11-29",
  "card": "minicpm5-2b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "2B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "BF16（4.7GiB 单片）；GGUF Q8/Q4_K_M/NVFP4"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.8 / vLLM 实测线；llama.cpp b11221"
   },
   {
    "k": "内存占用",
    "v_html": "4.7G 权重；峰≈54G(gmu.45)"
   }
  ],
  "index": {
   "c1_html": "39.9(我方vLLM)",
   "c4_html": "",
   "c8_html": "391.0(我方vLLM)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "llamacpp",
    "engine_label_html": "llama.cpp b11221",
    "setup_html": " · WhiskyAKM NVFP4 GGUF 1.49G · c8 合计 626 / prefill 11.1k tok/s",
    "detail_html": "⚠不推荐档：compass v20.18 仅 7/55（质量崩，同机 Q8_0=16/55） · 详见 <a href=\"#board-small\" data-board=\"small\">1B–2B 小模型线<\/a> · 2026-11-29",
    "date": null,
    "headline": {
     "value": 144.9,
     "text": "144.9",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "muse-glimmer-30b",
  "board": "decode",
  "name": "Muse-Glimmer-30B",
  "variant": "",
  "sub": "30B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 139.5,
   "text": "139.5",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 139.5,
  "config": {
   "engine_html": "vllm-openai@8a69ffad",
   "setup_html": " · NVFP4 23.4G + DFlash16 草稿",
   "detail_html": "贪心单流（134.9–144.2） · gmu 0.42 / ctx 131072 · 2026-11-29 · ⚠合成提示接受率 98% 偏高（真实对话 21.7–35.2）"
  },
  "notes_html": [
   "⚠合成提示接受率 98% 偏高（真实对话 21.7–35.2）"
  ],
  "date": "2026-11-29",
  "card": "muse-glimmer-30b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "30B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4(23.4G)+草稿(5.1G)"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 0.30.0 配方镜像 8a69ffad+DFlash16"
   },
   {
    "k": "上下文",
    "v_html": "131072"
   },
   {
    "k": "内存占用",
    "v_html": "27.1GiB 加载；gmu.42；宿主可用内存最低 58.1G"
   }
  ],
  "index": {
   "c1_html": "139.5(我方,贪心)/131.7(我方,采样)",
   "c4_html": "370.4–425.2(我方,合成提示)",
   "c8_html": "150.8(中位)/715.6(最佳)",
   "prefill_html": "3171",
   "ttft_html": "243.8ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vllm-openai@8a69ffad",
    "setup_html": " · NVFP4 23.4G + DFlash16 草稿",
    "detail_html": "贪心单流（134.9–144.2） · gmu 0.42 / ctx 131072 · 2026-11-29 · ⚠合成提示接受率 98% 偏高（真实对话 21.7–35.2）",
    "date": null,
    "headline": {
     "value": 139.5,
     "text": "139.5",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "minicpm5-2b-q4-k-m",
  "board": "decode",
  "name": "MiniCPM5-2B",
  "variant": "Q4_K_M",
  "sub": "2B Q4_K_M",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "llamacpp",
  "headline": {
   "value": 129.1,
   "text": "129.1",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 129.1,
  "config": {
   "engine_html": "llama.cpp b11221",
   "setup_html": " · openbmb 官方 Q4_K_M GGUF 1.56G@8ad02b78",
   "detail_html": "备选档：v20.18 10/55 · 快测 38/47 · c8 合计 564 / prefill 8.6k · 2026-11-29"
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "minicpm5-2b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "2B Q4_K_M"
   },
   {
    "k": "量化",
    "v_html": "BF16（4.7GiB 单片）；GGUF Q8/Q4_K_M/NVFP4"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.8 / vLLM 实测线；llama.cpp b11221"
   },
   {
    "k": "内存占用",
    "v_html": "4.7G 权重；峰≈54G(gmu.45)"
   }
  ],
  "index": {
   "c1_html": "39.9(我方vLLM)",
   "c4_html": "",
   "c8_html": "391.0(我方vLLM)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "llamacpp",
    "engine_label_html": "llama.cpp b11221",
    "setup_html": " · openbmb 官方 Q4_K_M GGUF 1.56G@8ad02b78",
    "detail_html": "备选档：v20.18 10/55 · 快测 38/47 · c8 合计 564 / prefill 8.6k · 2026-11-29",
    "date": null,
    "headline": {
     "value": 129.1,
     "text": "129.1",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "flint",
  "board": "decode",
  "name": "Flint",
  "variant": "",
  "sub": "40B-A2.5B INT4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 123.3,
   "text": "123.3",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 123.3,
  "config": {
   "engine_html": "vLLM dev 镜像+overlay",
   "setup_html": "（他方栈采收 A/B） · int4 22G + fast-head 头压缩",
   "detail_html": "他方 bench.py temp1.0 / 256tok · 与 pi-H3 共栖 · 2026-11-25 · stock 臂 95.4"
  },
  "notes_html": [],
  "date": "2026-11-25",
  "card": "flint",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "40B-A2.5B INT4"
   },
   {
    "k": "量化",
    "v_html": "int4(22G 盘占,config 无 quant 字段=整档文件)"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.6 / vLLM dev 实测线"
   },
   {
    "k": "内存占用",
    "v_html": "22G 权重（他方栈未记峰）"
   }
  ],
  "index": {
   "c1_html": "123.3(我方vLLM fast-head)",
   "c4_html": "—",
   "c8_html": "412.54(配方)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM dev 镜像+overlay",
    "setup_html": "（他方栈采收 A/B） · int4 22G + fast-head 头压缩",
    "detail_html": "他方 bench.py temp1.0 / 256tok · 与 pi-H3 共栖 · 2026-11-25 · stock 臂 95.4",
    "date": null,
    "headline": {
     "value": 123.3,
     "text": "123.3",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "inkling-2-mini",
  "board": "decode",
  "name": "Inkling-2-Mini",
  "variant": "",
  "sub": "26.4B-A3.4B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "tf",
  "headline": {
   "value": 106.4,
   "text": "106.4",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 106.4,
  "config": {
   "engine_html": "TensorFold c4-dc2ca8a",
   "setup_html": "（本地 build） · 官方 NVFP4+MXFP8 + DFlash2 草稿",
   "detail_html": "贪心 · code · 单发最高（median 81.6 / prose 66.1） · temp0 / 1024tok / token 级计数 · 2026-11-27"
  },
  "notes_html": [],
  "date": "2026-11-27",
  "card": "inkling-2-mini",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "26.4B-A3.4B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "HF NVFP4+MXFP8(官方)+DFlash2 草稿"
   },
   {
    "k": "推理引擎",
    "v_html": "TensorFold c4-dc2ca8a(本地 build) / sglang PR#51926 专用镜像"
   },
   {
    "k": "上下文",
    "v_html": "262144"
   }
  ],
  "index": {
   "c1_html": "<strong>106.4(TF 贪心code 单发；median 81.6/prose 66.1)<\/strong>/~44(sglang DSpark)",
   "c4_html": "—",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "tf",
    "engine_label_html": "TensorFold c4-dc2ca8a",
    "setup_html": "（本地 build） · 官方 NVFP4+MXFP8 + DFlash2 草稿",
    "detail_html": "贪心 · code · 单发最高（median 81.6 / prose 66.1） · temp0 / 1024tok / token 级计数 · 2026-11-27",
    "date": null,
    "headline": {
     "value": 106.4,
     "text": "106.4",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "qwen3.8-27b",
  "board": "decode",
  "name": "Qwen3.8-27B",
  "variant": "",
  "sub": "27B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "tf",
  "headline": {
   "value": 92.3,
   "text": "92.3",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 92.3,
  "config": {
   "engine_html": "TensorFold 代码档",
   "setup_html": " · NVFP4 + MTP(modelopt) · --parallel 2",
   "detail_html": "单条 n=5 中位 · ctx 262144 · 复测（vLLM 基线 84.65；TF EXL3-3.5bpw 51.2）"
  },
  "notes_html": [],
  "date": null,
  "card": "qwen3.8-27b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "27B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM+MTP→TensorFold 代码档"
   },
   {
    "k": "上下文",
    "v_html": "262144"
   },
   {
    "k": "内存占用",
    "v_html": "48.2G@262K 单会话(实测,TF)；A轨 TF MLX4+草稿峰≈29-35G；vLLM=22G权重(gmu.5)；68 实测 vLLM coder 262K(gmu0.6)：权重22.35G+KV 44.44G(1.23M tok)+graph2.71G → 宿主 used 106.8 GiB/120.2 GiB, avail 13.5 GiB"
   }
  ],
  "index": {
   "c1_html": "92.31(复测)/84.65(基线)",
   "c4_html": "—",
   "c8_html": "",
   "prefill_html": "2323",
   "ttft_html": "250ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "tf",
    "engine_label_html": "TensorFold 代码档",
    "setup_html": " · NVFP4 + MTP(modelopt) · --parallel 2",
    "detail_html": "单条 n=5 中位 · ctx 262144 · 复测（vLLM 基线 84.65；TF EXL3-3.5bpw 51.2）",
    "date": null,
    "headline": {
     "value": 92.3,
     "text": "92.3",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "minicpm5-2b-q8-0",
  "board": "decode",
  "name": "MiniCPM5-2B",
  "variant": "Q8",
  "sub": "2B Q8",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "llamacpp",
  "headline": {
   "value": 89.4,
   "text": "89.4",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 89.4,
  "config": {
   "engine_html": "llama.cpp b11221",
   "setup_html": " · openbmb 官方 Q8_0 GGUF 2.68G",
   "detail_html": "首选档：v20.18 16/55（T4 轨 19/55） · 快测 37/47 · c8 合计 434 · 2026-11-29"
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "minicpm5-2b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "2B Q8"
   },
   {
    "k": "量化",
    "v_html": "BF16（4.7GiB 单片）；GGUF Q8/Q4_K_M/NVFP4"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.8 / vLLM 实测线；llama.cpp b11221"
   },
   {
    "k": "内存占用",
    "v_html": "4.7G 权重；峰≈54G(gmu.45)"
   }
  ],
  "index": {
   "c1_html": "39.9(我方vLLM)",
   "c4_html": "",
   "c8_html": "391.0(我方vLLM)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "llamacpp",
    "engine_label_html": "llama.cpp b11221",
    "setup_html": " · openbmb 官方 Q8_0 GGUF 2.68G",
    "detail_html": "首选档：v20.18 16/55（T4 轨 19/55） · 快测 37/47 · c8 合计 434 · 2026-11-29",
    "date": null,
    "headline": {
     "value": 89.4,
     "text": "89.4",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "gemma-4-26b-a4b",
  "board": "decode",
  "name": "Gemma-4-26B-A4B-IT",
  "variant": "",
  "sub": "26B-A4B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 85.3,
   "text": "85.3",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 85.3,
  "config": {
   "engine_html": "裸 vLLM 0.32.0",
   "setup_html": "（uv venv + py3.12 + cu130） · capyctl r3 NVFP4 17.9G 无草稿",
   "detail_html": "temp1.0 / 256tok / uniq 文本 · 2026-11-27 · C4 205.8 / C8 388.4 agg"
  },
  "notes_html": [],
  "date": "2026-11-27",
  "card": "gemma-4-26b-a4b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "26B-A4B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "capyctl r3 NVFP4(17.9G)"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 0.32.0 裸 venv(uv+py3.12+cu130)"
   }
  ],
  "index": {
   "c1_html": "85.3(我方,无草稿)",
   "c4_html": "205.8(我方)",
   "c8_html": "388.4 agg",
   "prefill_html": "",
   "ttft_html": "",
   "c1nm_html": "85.3"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "裸 vLLM 0.32.0",
    "setup_html": "（uv venv + py3.12 + cu130） · capyctl r3 NVFP4 17.9G 无草稿",
    "detail_html": "temp1.0 / 256tok / uniq 文本 · 2026-11-27 · C4 205.8 / C8 388.4 agg",
    "date": null,
    "headline": {
     "value": 85.3,
     "text": "85.3",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "qwen3.8-flash-next",
  "board": "decode",
  "name": "Qwen3.8-Flash-Next",
  "variant": "",
  "sub": "125B-A6B-N51B-MTP4B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "tf",
  "headline": {
   "value": 81.7,
   "text": "81.7",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 81.7,
  "config": {
   "engine_html": "TensorFold v1.1.4",
   "setup_html": "（TP1） · FP4 95.1G + Engram",
   "detail_html": "C1 code greedy（prose 64.4 / chat 52.7） · ctx 262144 / KV fp8 / 6 drafts / medium 档"
  },
  "notes_html": [],
  "date": null,
  "card": "qwen3.8-flash-next",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "125B-A6B-N51B-MTP4B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4(FP4-Local@b9ce18a6)"
   },
   {
    "k": "推理引擎",
    "v_html": "TensorFold v1.1.4"
   },
   {
    "k": "上下文",
    "v_html": "262144"
   },
   {
    "k": "内存占用",
    "v_html": "≈70G 权重；55G 预算(medium 档)"
   }
  ],
  "index": {
   "c1_html": "81.7(code greedy)",
   "c4_html": "197.1(聚合)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": "",
   "c1nm_html": "≈25.5（社区自报）"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "tf",
    "engine_label_html": "TensorFold v1.1.4",
    "setup_html": "（TP1） · FP4 95.1G + Engram",
    "detail_html": "C1 code greedy（prose 64.4 / chat 52.7） · ctx 262144 / KV fp8 / 6 drafts / medium 档",
    "date": null,
    "headline": {
     "value": 81.7,
     "text": "81.7",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "deepseek-v4.1-flash-1017-tp2",
  "board": "decode",
  "name": "DeepSeek-V4.1-Flash-1017",
  "variant": "TP2 · EXL3-2.9bpw",
  "sub": "552B-A8B/16B-N196B · EXL3-EAQv1 2.9bpw",
  "task": "llm",
  "hardware": "spark",
  "sparks": 2,
  "tp": 2,
  "engine": "tf",
  "headline": {
   "value": 79.5,
   "text": "79.5",
   "unit": "tok/s",
   "caption": "单流解码 · fresh 口径"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 79.5,
  "config": {
   "engine_html": "TensorFold 双机 TP2",
   "setup_html": " · EXL3-EAQv1 2.9bpw + DSpark（量化权重）",
   "detail_html": "贪心 · fresh 口径（短提示 60.4 / 45K 续写 55.7） · 窗 512K"
  },
  "notes_html": [],
  "date": "2026-11-30",
  "card": "deepseek-v4.1-flash-1017-tp2",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "552B-A8B/16B-N196B"
   },
   {
    "k": "量化",
    "v_html": "EXL3-EAQv1 2.9bpw + Engram（Mia-AiLab）"
   },
   {
    "k": "推理引擎",
    "v_html": "TensorFold"
   },
   {
    "k": "上下文",
    "v_html": "524288窗/2.1M池"
   }
  ],
  "index": {
   "c1_html": "79.45(fresh)",
   "c4_html": "135.8(≈C5 133.76)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "tp2",
    "sparks": 2,
    "tp": 2,
    "engine": "tf",
    "engine_label_html": "TensorFold 双机 TP2",
    "setup_html": " · EXL3-EAQv1 2.9bpw + DSpark（量化权重）",
    "headline": {
     "value": 79.5,
     "text": "79.5",
     "unit": "tok/s",
     "caption": "单流解码 · fresh 口径"
    },
    "detail_html": "贪心 · fresh 口径（短提示 60.4 / 45K 续写 55.7） · 窗 512K",
    "date": null,
    "hardware": "spark"
   }
  ]
 },
 {
  "id": "deepseek-v4.1-flash-1017-tp3",
  "board": "decode",
  "name": "DeepSeek-V4.1-Flash-1017",
  "variant": "TP3 · 原生 MXFP8",
  "sub": "552B-A8B/16B-N196B · 原生 MXFP8",
  "task": "llm",
  "hardware": "spark",
  "sparks": 3,
  "tp": 3,
  "engine": "sglang",
  "headline": {
   "value": 61.1,
   "text": "61.1",
   "unit": "tok/s",
   "caption": "code 单流（prose 44.8）"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 61.1,
  "config": {
   "engine_html": "sglang 三机 TP3",
   "setup_html": " · 原生权重 MXFP8（MiaAI 配方 64b02dea / dev-dsv41）",
   "detail_html": "code c1 61.0 / prose c1 44.8 · code c4 聚合 119.9 / prose c4 87.3 · prefill 1.4–1.9k tok/s · ctx 262144 · 并发上限 4"
  },
  "notes_html": [],
  "date": "2026-11-30",
  "card": "deepseek-v4.1-flash-1017-tp3",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "552B-A8B/16B-N196B"
   },
   {
    "k": "量化",
    "v_html": "原生权重 MXFP8（官方发布件，未量化）"
   },
   {
    "k": "推理引擎",
    "v_html": "sglang dev-dsv41（MiaAI 配方 64b02dea）"
   },
   {
    "k": "上下文",
    "v_html": "262144 窗 / KV 1,661,184 tok"
   }
  ],
  "index": {
   "c1_html": "61.0(code) / 44.8(prose)",
   "c4_html": "119.9(code) / 87.3(prose)",
   "c8_html": "",
   "prefill_html": "1.4–1.9k tok/s",
   "ttft_html": "220ms"
  },
  "setups": [
   {
    "id": "tp3",
    "sparks": 3,
    "tp": 3,
    "engine": "sglang",
    "engine_label_html": "sglang 三机 TP3",
    "setup_html": " · 原生权重 MXFP8（MiaAI 配方 64b02dea / dev-dsv41）",
    "headline": {
     "value": 61.1,
     "text": "61.1",
     "unit": "tok/s",
     "caption": "code 单流（prose 44.8）"
    },
    "detail_html": "prose c1 44.8 / prose c4 聚合 87.3 / code c4 聚合 119.9 · prefill 1.4–1.9k tok/s · ctx 262144 · 并发上限 4",
    "date": "2026-11-30",
    "hardware": "spark"
   }
  ]
 },
 {
  "id": "deepseek-v4.1-flash-1017-youngai",
  "board": "decode",
  "name": "DeepSeek-V4.1-Flash-1017",
  "variant": "单机 · YoungAi vq8sh14",
  "sub": "552B-A8B/16B-N196B · YoungAi vq8sh14 GGUF",
  "task": "llm",
  "hardware": "n1x",
  "sparks": 1,
  "tp": 1,
  "engine": "ds4",
  "headline": {
   "value": 60.4,
   "text": "60.4",
   "unit": "tok/s",
   "caption": "数学 200 tok 单流"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 60.4,
  "config": {
   "engine_html": "YoungAi ds4-server 单机（N1X）",
   "setup_html": " · YoungAi vq8sh14 GGUF 113.6G + Engram 110.6G",
   "detail_html": "greedy · 全驻留 105.76G/0 映射（DS4_AVAIL_FLOOR_GB=4 + pinned 补丁）· 数学 200 tok 60.4（草稿接受 164/176） · q-math1 47.2 / q-code1 49.6 / q-code2 49.5 / q-reason 35.0 / short 19.8 · ctx 512K（GGUF 元数据补丁）· 加载 293s · 2026-12-16"
  },
  "notes_html": [
   "2026-12-16 · 单机 RTX Spark N1X · 全驻留 105.76G / 0 映射（DS4_AVAIL_FLOOR_GB=4）· 数学 200 tok 60.4 tok/s（接受 164/176）· code/math 47.2–60.4 · q-reason 35.0 · short 19.8 · ctx 512K（原 1M）· 加载 293s"
  ],
  "date": "2026-12-16",
  "card": "deepseek-v4.1-flash-1017-youngai",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "552B-A8B/16B-N196B"
   },
   {
    "k": "量化",
    "v_html": "YoungAi vq8sh14 GGUF 113.6G + Engram 110.6G + zchain/vision"
   },
   {
    "k": "推理引擎",
    "v_html": "YoungAi ds4-server（CUDA）"
   },
   {
    "k": "上下文",
    "v_html": "524288（GGUF 元数据补丁 deepseek4.context_length；原 1048576）"
   },
   {
    "k": "内存占用",
    "v_html": "全驻留：设备副本 105.76G + 主机映射 0；MemAvailable 起服 ~4.4G"
   },
   {
    "k": "单机实测",
    "v_html": "60.4 tok/s（最优，数学 200 tok）· code/math 47.2–60.4 · q-reason 35.0 · short 19.8 · prefill 665 tok/s · 2026-12-16"
   }
  ],
  "index": {
   "c1_html": "60.4(最优) / 19.8–49.6(典型)",
   "c4_html": "",
   "c8_html": "",
   "prefill_html": "665(31K)",
   "ttft_html": "250ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "n1x",
    "engine": "ds4",
    "engine_label_html": "YoungAi ds4-server 单机（N1X）",
    "setup_html": " · YoungAi vq8sh14 GGUF 113.6G + Engram 110.6G",
    "detail_html": "greedy · 全驻留 105.76G/0 映射（DS4_AVAIL_FLOOR_GB=4 + pinned 补丁）· 数学 200 tok 60.4（草稿接受 164/176） · q-math1 47.2 / q-code1 49.6 / q-code2 49.5 / q-reason 35.0 / short 19.8 · ctx 512K（GGUF 元数据补丁）· 加载 293s · 2026-12-16",
    "date": null,
    "headline": {
     "value": 60.4,
     "text": "60.4",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "qwen3.6-35b-a3b",
  "board": "decode",
  "name": "Qwen3.6-35B-A3B",
  "variant": "",
  "sub": "35B-A3B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 70.2,
   "text": "70.2",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 70.2,
  "config": {
   "engine_html": "vLLM",
   "setup_html": "（复用镜像） · NVFP4 26.5G（FP8 臂 56.4）",
   "detail_html": "len 32768 / seqs 8 · 2026-11-26 · 深窗衰减 259K→39.0"
  },
  "notes_html": [],
  "date": "2026-11-26",
  "card": "qwen3.6-35b-a3b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "35B-A3B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4(26.5G,首选)/FP8(35G,对照)"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.3 / vLLM 实测线"
   },
   {
    "k": "内存占用",
    "v_html": "26.5G/35G 权重；峰≈60G(gmu.5)"
   }
  ],
  "index": {
   "c1_html": "70.2(我方vLLM NVFP4)",
   "c4_html": "167.3(我方vLLM NVFP4)",
   "c8_html": "239.0(NVFP4)/170.7(FP8)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM",
    "setup_html": "（复用镜像） · NVFP4 26.5G（FP8 臂 56.4）",
    "detail_html": "len 32768 / seqs 8 · 2026-11-26 · 深窗衰减 259K→39.0",
    "date": null,
    "headline": {
     "value": 70.2,
     "text": "70.2",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "glm-5.3-flash",
  "board": "decode",
  "name": "GLM-5.3-Flash",
  "variant": "",
  "sub": "320B-A18B EXL3-4bpw",
  "task": "llm",
  "hardware": "spark",
  "sparks": 2,
  "tp": 2,
  "engine": "tf",
  "headline": {
   "value": 59.1,
   "text": "59.1",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 59.1,
  "config": {
   "engine_html": "TensorFold v0.6.0 双机 TP2",
   "setup_html": "（单缆双轨 MTU 9000） · EXL3 4bpw + MTP",
   "detail_html": "greedy 关思考 512tok · code（三次 59.1/56.4/59.1；prose 44.5） · 窗 1M · 2026-11-28"
  },
  "notes_html": ["2026-12-12 · 单机 TP1（N1X）：44.3 tok/s、TTFT 236 ms、prefill 1865 tok/s；引擎启动余量 <2 GiB 会静默降至 ~30"],
  "date": "2026-11-28",
  "card": "glm-5.3-flash",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "320B-A18B EXL3-4bpw"
   },
   {
    "k": "量化",
    "v_html": "EXL3:4bpw-TF(164G,双机)/SAGE 2.49bpw(104.5G,单机)"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.5.28（双机）/TF v0.6.0 单机尝试"
   },
   {
    "k": "上下文",
    "v_html": "1048576窗"
   },
   {
    "k": "内存占用",
    "v_html": "104.5G(SAGE)/164G(4bpw,双机)；起服后 head 可用余 ~13G"
   },
   {
    "k": "单机 TP1 实测",
    "v_html": "44.3 tok/s（42.9/44.3/45.3）· TTFT 236 ms · prefill 1865 tok/s · 2026-12-12"
   }
  ],
  "index": {
   "c1_html": "59.1(code,MTP greedy 512tok,三次 59.1/56.4/59.1)/44.5(prose,MTP)",
   "c4_html": "73.1(code)/73.4(prose)(无草稿聚合)(我方)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": "183ms",
   "c1nm_html": "37.4"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 2,
    "tp": 2,
    "hardware": "spark",
    "engine": "tf",
    "engine_label_html": "TensorFold v0.6.0 双机 TP2",
    "setup_html": "（单缆双轨 MTU 9000） · EXL3 4bpw + MTP",
    "detail_html": "greedy 关思考 512tok · code（三次 59.1/56.4/59.1；prose 44.5） · 窗 1M · 2026-11-28",
    "date": null,
    "headline": {
     "value": 59.1,
     "text": "59.1",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "glm-5.3-flash-tp1",
  "board": "decode",
  "name": "GLM-5.3-Flash",
  "variant": "TP1",
  "sub": "320B-A18B EXL3-2.5bpw",
  "task": "llm",
  "hardware": "n1x",
  "sparks": 1,
  "tp": 1,
  "engine": "tf",
  "headline": {
   "value": 44.3,
   "text": "44.3",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 44.3,
  "config": {
   "engine_html": "TensorFold 1.3.0 单机 TP1（N1X）",
   "setup_html": "EXL3 2.5bpw + DFlash2 4bit · KV fp8 页池 · L2PF",
   "detail_html": "prose T=1 · thinking on · top_k 20 · 400 tok（三次 42.9/44.3/45.3） · 32K · 2026-12-12"
  },
  "notes_html": ["2026-12-12 · 单机 TP1（N1X）：44.3 tok/s、TTFT 236 ms、prefill 1865 tok/s；引擎启动余量 <2 GiB 会静默降至 ~30"],
  "date": "2026-12-12",
  "card": "glm-5.3-flash",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "320B-A18B EXL3-2.5bpw"
   },
   {
    "k": "量化",
    "v_html": "EXL3 2.5bpw(96.8G,单机)"
   },
   {
    "k": "推理引擎",
    "v_html": "TensorFold 1.3.0 单机 TP1（N1X）"
   },
   {
    "k": "上下文",
    "v_html": "32768窗"
   },
   {
    "k": "内存占用",
    "v_html": "运行需求 ≈102G（模型 97.65 + 草稿 0.6 + 固定 ~1.4 + KV 176页 ~0.5 + 余量闸 2.0）；起服后 MemAvailable ≈2.0G；起服前宿主需 ≥106G"
   },
   {
    "k": "单机 TP1 实测",
    "v_html": "44.3 tok/s（42.9/44.3/45.3）· TTFT 236 ms · prefill 1865 tok/s · 2026-12-12"
   }
  ],
  "index": {
   "c1_html": "44.3(我方TP1 prose)",
   "c4_html": "",
   "c8_html": "",
   "prefill_html": "1865",
   "ttft_html": "236ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "n1x",
    "engine": "tf",
    "engine_label_html": "TensorFold 1.3.0 单机 TP1（N1X）",
    "setup_html": "EXL3 2.5bpw + DFlash2 4bit · KV fp8 页池 · L2PF",
    "detail_html": "prose T=1 · thinking on · top_k 20 · 400 tok（三次 42.9/44.3/45.3） · 32K · 2026-12-12",
    "date": null,
    "headline": {
     "value": 44.3,
     "text": "44.3",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "lfm2.5-24b",
  "board": "decode",
  "name": "LFM2.5-24B-A2B",
  "variant": "",
  "sub": "24B-A2.45B BF16",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 41.3,
   "text": "41.3",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 41.3,
  "config": {
   "engine_html": "vLLM 原生",
   "setup_html": "",
   "detail_html": "全标准臂 · gmu 0.45 · 2026-11-26 · C4 96.9 / C8 149.4"
  },
  "notes_html": [],
  "date": "2026-11-26",
  "card": "lfm2.5-24b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "24B-A2.45B BF16"
   },
   {
    "k": "量化",
    "v_html": "bf16(45G)"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 实测线"
   },
   {
    "k": "内存占用",
    "v_html": "45G 权重(gmu.45)"
   }
  ],
  "index": {
   "c1_html": "41.3(我方vLLM)",
   "c4_html": "96.9(我方vLLM)",
   "c8_html": "149.4",
   "prefill_html": "7181.6",
   "ttft_html": "136.8ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM 原生",
    "setup_html": "",
    "detail_html": "全标准臂 · gmu 0.45 · 2026-11-26 · C4 96.9 / C8 149.4",
    "date": null,
    "headline": {
     "value": 41.3,
     "text": "41.3",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "minicpm5-2b",
  "board": "decode",
  "name": "MiniCPM5-2B",
  "variant": "",
  "sub": "2B BF16",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 39.9,
   "text": "39.9",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 39.9,
  "config": {
   "engine_html": "vLLM（复用镜像）",
   "setup_html": " · bf16 · len 32768 / seqs 8 / no-prefix-cache",
   "detail_html": "median8×256tok · 2026-11-25 · 同模型 llama.cpp GB10 量化线见上（89.4–144.9）"
  },
  "notes_html": [],
  "date": "2026-11-25",
  "card": "minicpm5-2b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "2B BF16"
   },
   {
    "k": "量化",
    "v_html": "BF16（4.7GiB 单片）；GGUF Q8/Q4_K_M/NVFP4"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.8 / vLLM 实测线；llama.cpp b11221"
   },
   {
    "k": "内存占用",
    "v_html": "4.7G 权重；峰≈54G(gmu.45)"
   }
  ],
  "index": {
   "c1_html": "39.9(我方vLLM)",
   "c4_html": "",
   "c8_html": "391.0(我方vLLM)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM（复用镜像）",
    "setup_html": " · bf16 · len 32768 / seqs 8 / no-prefix-cache",
    "detail_html": "median8×256tok · 2026-11-25 · 同模型 llama.cpp GB10 量化线见上（89.4–144.9）",
    "date": null,
    "headline": {
     "value": 39.9,
     "text": "39.9",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "gpt-oss-120b",
  "board": "decode",
  "name": "gpt-oss-120b",
  "variant": "",
  "sub": "120B-A5.1B MXFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 35.5,
   "text": "35.5",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 35.5,
  "config": {
   "engine_html": "vLLM 实测线",
   "setup_html": " · MXFP4 原生 61G · gmu 0.78（峰≈94G）",
   "detail_html": "model-00014 坏片定位修复后全臂复测 · 2026-11-26 · C4 82.4 / C8 111.5"
  },
  "notes_html": [],
  "date": "2026-11-26",
  "card": "gpt-oss-120b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "120B-A5.1B MXFP4"
   },
   {
    "k": "量化",
    "v_html": "MXFP4 原生(61G)"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 实测线"
   },
   {
    "k": "内存占用",
    "v_html": "61G 权重；峰≈94G(gmu.78)"
   }
  ],
  "index": {
   "c1_html": "35.5(修复后真值)",
   "c4_html": "82.4(修复后真值)",
   "c8_html": "111.5",
   "prefill_html": "4843.9",
   "ttft_html": "163.2ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM 实测线",
    "setup_html": " · MXFP4 原生 61G · gmu 0.78（峰≈94G）",
    "detail_html": "model-00014 坏片定位修复后全臂复测 · 2026-11-26 · C4 82.4 / C8 111.5",
    "date": null,
    "headline": {
     "value": 35.5,
     "text": "35.5",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "qwen3.5-122b",
  "board": "decode",
  "name": "Qwen3.5-122B-A10B",
  "variant": "",
  "sub": "122B-A10B NVFP4",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 26.9,
   "text": "26.9",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 26.9,
  "config": {
   "engine_html": "vLLM（复用镜像）",
   "setup_html": " · NVFP4 74G · gmu 0.85",
   "detail_html": "单 GB10 最大旗舰档 · 2026-11-26 · C4 60.8 / C8 84.4"
  },
  "notes_html": [],
  "date": "2026-11-26",
  "card": "qwen3.5-122b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "122B-A10B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "NVFP4(74G)"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 实测线"
   },
   {
    "k": "内存占用",
    "v_html": "74G 权重；峰≈103G(gmu.85)"
   }
  ],
  "index": {
   "c1_html": "26.9(我方vLLM)",
   "c4_html": "60.8(我方vLLM)",
   "c8_html": "84.4",
   "prefill_html": "3537.6",
   "ttft_html": "178.8ms"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM（复用镜像）",
    "setup_html": " · NVFP4 74G · gmu 0.85",
    "detail_html": "单 GB10 最大旗舰档 · 2026-11-26 · C4 60.8 / C8 84.4",
    "date": null,
    "headline": {
     "value": 26.9,
     "text": "26.9",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "qwen3.5-4b",
  "board": "decode",
  "name": "Qwen3.5-4B",
  "variant": "",
  "sub": "4B BF16",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 22.4,
   "text": "22.4",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 22.4,
  "config": {
   "engine_html": "vLLM（复用镜像）",
   "setup_html": " · bf16 8.7G · gmu 0.45",
   "detail_html": "2026-11-25 · C4 106.8 / C8 201.1"
  },
  "notes_html": [],
  "date": "2026-11-25",
  "card": "qwen3.5-4b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "4B BF16"
   },
   {
    "k": "量化",
    "v_html": "bf16(8.7GiB 2片)"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.16 / vLLM 实测线"
   },
   {
    "k": "内存占用",
    "v_html": "8.7G 权重；峰≈54G(gmu.45)"
   }
  ],
  "index": {
   "c1_html": "22.4(我方vLLM)",
   "c4_html": "106.8(我方vLLM)",
   "c8_html": "201.1(我方vLLM)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM（复用镜像）",
    "setup_html": " · bf16 8.7G · gmu 0.45",
    "detail_html": "2026-11-25 · C4 106.8 / C8 201.1",
    "date": null,
    "headline": {
     "value": 22.4,
     "text": "22.4",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "nemotron-3.5-bolt",
  "board": "decode",
  "name": "Nemotron-3.5-Bolt",
  "variant": "",
  "sub": "E4B IQ2",
  "task": "llm",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 20.6,
   "text": "20.6",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径",
  "sort_value": 20.6,
  "config": {
   "engine_html": "vLLM",
   "setup_html": "（复用镜像） · bf16 15G · len 32768 / gmu 0.5",
   "detail_html": "与 pi-H3 共栖 · 2026-11-26 · C4 94.7 / C8 185.2 · 外部 80.4（text-142）未采"
  },
  "notes_html": [],
  "date": "2026-11-26",
  "card": "nemotron-3.5-bolt",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "E4B IQ2"
   },
   {
    "k": "量化",
    "v_html": "bf16 15G / 官方 IQ2/GGUF 线"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM(复用镜像,DGX Spark) / Jetson AGX Thor sglang0.4"
   },
   {
    "k": "上下文",
    "v_html": "32768(我方)/262144(配方)"
   },
   {
    "k": "内存占用",
    "v_html": "15G 权重 bf16(gmu.5)"
   }
  ],
  "index": {
   "c1_html": "<strong>20.6(我方 DGX Spark vLLM,与 pi-H3 共栖)<\/strong>",
   "c4_html": "94.7(我方)",
   "c8_html": "185.2(我方)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM",
    "setup_html": "（复用镜像） · bf16 15G · len 32768 / gmu 0.5",
    "detail_html": "与 pi-H3 共栖 · 2026-11-26 · C4 94.7 / C8 185.2 · 外部 80.4（text-142）未采",
    "date": null,
    "headline": {
     "value": 20.6,
     "text": "20.6",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "pp-ocrv6",
  "board": "latency",
  "name": "PP-OCRv6 Small",
  "variant": "",
  "sub": "7.7M",
  "task": "ocr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "onnx",
  "headline": {
   "value": 4.0,
   "text": "4.0",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 4.0,
  "config": {
   "engine_html": "ONNX + onnxruntime-gpu 1.32（CUDA EP）",
   "setup_html": " + 自写 DB/CTC 前后处理 · 短图 P50（检测 2.79ms）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "pp-ocrv6",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "7.7M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.14"
   },
   {
    "k": "内存占用",
    "v_html": "det 9.4MB + rec 20.2MB ONNX；预热后宿主可用内存降约 5.4G（含 ORT CUDA 池）"
   }
  ],
  "index": {
   "c1_html": "4.0ms(短图)/17ms(官方样例)(我方)",
   "c4_html": "254rps(短图)/79rps(样例)(我方C4线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "onnx",
    "engine_label_html": "ONNX + onnxruntime-gpu 1.32（CUDA EP）",
    "setup_html": " + 自写 DB/CTC 前后处理 · 短图 P50（检测 2.79ms）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 4.0,
     "text": "4.0",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "decision-3.0",
  "board": "latency",
  "name": "Decision-3.0",
  "variant": "",
  "sub": "0.6B",
  "task": "vision",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 7.3,
   "text": "7.3",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 7.3,
  "config": {
   "engine_html": "transformers 5.17 system_one",
   "setup_html": "（trust_remote_code 参考实现） · 文本 1 问 P50（图 3 问 273.9ms）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "decision-3.0",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "0.6B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "BF16 主干+FP32 readout（参考称峰值 5.2GiB）"
   }
  ],
  "index": {
   "c1_html": "7.3ms(文本1问)/274ms(图3问)(我方)",
   "c4_html": "35.4rps(我方C8线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "transformers 5.17 system_one",
    "setup_html": "（trust_remote_code 参考实现） · 文本 1 问 P50（图 3 问 273.9ms）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 7.3,
     "text": "7.3",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "nemotron-3-diarization",
  "board": "latency",
  "name": "Nemotron-3-Diarization",
  "variant": "",
  "sub": "678M",
  "task": "voice",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 7.2,
   "text": "7.2",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 7.2,
  "config": {
   "engine_html": "transformers 5.24.1 原生",
   "setup_html": " · 5s P50（60s 55ms / 300s 275ms） · ≈699× 实时",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "nemotron-3-diarization",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "678M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "权重 678M；加载后宿主可用内存降约 0.9G"
   }
  ],
  "index": {
   "c1_html": "7ms(5s)/55ms(60s)/275ms(300s)(我方)",
   "c4_html": "46.5rps(我方C4线程,25s)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "transformers 5.24.1 原生",
    "setup_html": " · 5s P50（60s 55ms / 300s 275ms） · ≈699× 实时",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 7.2,
     "text": "7.2",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "bge-m3",
  "board": "latency",
  "name": "BGE-M3",
  "variant": "",
  "sub": "568M",
  "task": "embed",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 8.4,
   "text": "8.4",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 8.4,
  "config": {
   "engine_html": "vLLM --runner pooling",
   "setup_html": " · gmu 0.35 · 单条中位 · C4 211.3 rps / C8 149.8 rps",
   "detail_html": ""
  },
  "notes_html": [],
  "date": null,
  "card": "bge-m3",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "568M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.10"
   },
   {
    "k": "内存占用",
    "v_html": "4.3G 权重(gmu.35)"
   }
  ],
  "index": {
   "c1_html": "8.39ms(我方vLLM实测)",
   "c4_html": "—",
   "c8_html": "149.8rps/C4=211.3rps(我方)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM --runner pooling",
    "setup_html": " · gmu 0.35 · 单条中位 · C4 211.3 rps / C8 149.8 rps",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 8.4,
     "text": "8.4",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "qwen3-embedding",
  "board": "latency",
  "name": "Qwen3-Embedding-0.6B",
  "variant": "",
  "sub": "0.6B",
  "task": "embed",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 10.0,
   "text": "10.0",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 10.0,
  "config": {
   "engine_html": "vLLM --runner pooling",
   "setup_html": " · 1K tok 文本 · gmu 0.35 · C8 376.7 rps · 批量 8 条 21.11ms",
   "detail_html": ""
  },
  "notes_html": [],
  "date": null,
  "card": "qwen3-embedding",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "0.6B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.13"
   },
   {
    "k": "内存占用",
    "v_html": "1.4G 权重(gmu.35)"
   }
  ],
  "index": {
   "c1_html": "9.99ms(我方vLLM实测)",
   "c4_html": "—",
   "c8_html": "376.7rps/批量8条 21.11ms(≈配方打平)",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM --runner pooling",
    "setup_html": " · 1K tok 文本 · gmu 0.35 · C8 376.7 rps · 批量 8 条 21.11ms",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 10.0,
     "text": "10.0",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "bge-reranker-v2-m3",
  "board": "latency",
  "name": "BGE-Reranker-v2-M3",
  "variant": "",
  "sub": "568M",
  "task": "embed",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 12.4,
   "text": "12.4",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 12.4,
  "config": {
   "engine_html": "vLLM /v1/rerank",
   "setup_html": " · query+3 文档 · 暖态中位 · 排序正确 top 0.970 · 冷启 2.06s",
   "detail_html": ""
  },
  "notes_html": [],
  "date": null,
  "card": "bge-reranker-v2-m3",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "568M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.12"
   },
   {
    "k": "内存占用",
    "v_html": "2.2G 权重(gmu.35)"
   }
  ],
  "index": {
   "c1_html": "12.4ms(我方vLLM暖态中位)",
   "c4_html": "8并发 402req/s(配方)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM /v1/rerank",
    "setup_html": " · query+3 文档 · 暖态中位 · 排序正确 top 0.970 · 冷启 2.06s",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 12.4,
     "text": "12.4",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "campp",
  "board": "latency",
  "name": "CAM++",
  "variant": "",
  "sub": "7.2M",
  "task": "voice",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "funasr",
  "headline": {
   "value": 13.2,
   "text": "13.2",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 13.2,
  "config": {
   "engine_html": "funasr 1.4.29 GPU fp32",
   "setup_html": "（685 万参数，192 维向量） · 3s P50（10s 16.4ms） · 批4×10s 96.0 条/s",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "campp",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "7.2M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   }
  ],
  "index": {
   "c1_html": "13ms(3s)/16ms(10s)/25ms(30s)/45ms(60s)(我方)",
   "c4_html": "96.0rps(我方,批4×10s)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "funasr",
    "engine_label_html": "funasr 1.4.29 GPU fp32",
    "setup_html": "（685 万参数，192 维向量） · 3s P50（10s 16.4ms） · 批4×10s 96.0 条/s",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 13.2,
     "text": "13.2",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "embeddinggemma-2",
  "board": "latency",
  "name": "EmbeddingGemma-2",
  "variant": "",
  "sub": "744M",
  "task": "embed",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 14.1,
   "text": "14.1",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 14.1,
  "config": {
   "engine_html": "sentence-transformers 6.3.0 + transformers 5.24.1",
   "setup_html": " bf16 · 文本 P50（图 78.9 / 音频 33.4 / 视频 130.7ms）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "embeddinggemma-2",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "744M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 1.42GiB（7.44 亿参数）；加载后宿主可用内存降约 3.1G"
   }
  ],
  "index": {
   "c1_html": "14ms(文本)/79ms(图)/33ms(音频)/131ms(视频)(我方)",
   "c4_html": "28.4rps(我方C4线程,文本)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "sentence-transformers 6.3.0 + transformers 5.24.1",
    "setup_html": " bf16 · 文本 P50（图 78.9 / 音频 33.4 / 视频 130.7ms）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 14.1,
     "text": "14.1",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "qwen3-forcedaligner",
  "board": "latency",
  "name": "Qwen3-ForcedAligner-0.6B",
  "variant": "",
  "sub": "0.6B",
  "task": "asr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 22.0,
   "text": "22.0",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 22.0,
  "config": {
   "engine_html": "transformers 5.17 原生",
   "setup_html": "（-hf 仓，单次前向）bf16 · 4.2s 中文 P50（英文 30.5ms）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "qwen3-forcedaligner",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "0.6B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 1.85G；加载后宿主可用内存降约 1.75G"
   }
  ],
  "index": {
   "c1_html": "22ms(我方,4.2s中文)/30ms(15s英文)",
   "c4_html": "22.8rps(我方C4线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "transformers 5.17 原生",
    "setup_html": "（-hf 仓，单次前向）bf16 · 4.2s 中文 P50（英文 30.5ms）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 22.0,
     "text": "22.0",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "sensevoice-small",
  "board": "latency",
  "name": "SenseVoiceSmall",
  "variant": "",
  "sub": "234M",
  "task": "asr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "funasr",
  "headline": {
   "value": 27.0,
   "text": "27",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 27.0,
  "config": {
   "engine_html": "funasr 1.4.29 AutoModel GPU",
   "setup_html": " fp32 无 VAD · 4.2s 中文 P50（RTF 0.0064） · 批32×4.2s 92.8 条/s",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "sensevoice-small",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "234M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.20"
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重（936MB model.pt）；加载后宿主可用内存降约 3.0G"
   }
  ],
  "index": {
   "c1_html": "27ms(我方,4.2s中文)/42ms(15s英文)",
   "c4_html": "92.8rps(我方,批32×4.2s)/35rps(批8×15s)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "funasr",
    "engine_label_html": "funasr 1.4.29 AutoModel GPU",
    "setup_html": " fp32 无 VAD · 4.2s 中文 P50（RTF 0.0064） · 批32×4.2s 92.8 条/s",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 27.0,
     "text": "27",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "qwen3-asr",
  "board": "latency",
  "name": "Qwen3-ASR-0.6B",
  "variant": "",
  "sub": "0.6B/1.7B",
  "task": "asr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 92.0,
   "text": "92",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 92.0,
  "config": {
   "engine_html": "vLLM 0.30 @8a69ffad",
   "setup_html": " · 非流式 chat ASR 提示 · 4.2s 中文 P50（RTF 0.022） · 1.7B 臂 227.6ms",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "qwen3-asr",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "0.6B/1.7B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.4"
   },
   {
    "k": "内存占用",
    "v_html": "权重 1.8G/4.5G；宿主可用内存降 63.4G/64.9G(gmu 0.5)"
   }
  ],
  "index": {
   "c1_html": "92ms(我方0.6B,4.2s语音)/369ms(15.1s)",
   "c4_html": "38.9rps(我方C4)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM 0.30 @8a69ffad",
    "setup_html": " · 非流式 chat ASR 提示 · 4.2s 中文 P50（RTF 0.022） · 1.7B 臂 227.6ms",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 92.0,
     "text": "92",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "zh-clip",
  "board": "latency",
  "name": "ZH-CLIP",
  "variant": "",
  "sub": "631M",
  "task": "embed",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 5.5,
   "text": "5.5",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 5.5,
  "config": {
   "engine_html": "官方 thu-ml/zh-clip + transformers 4.57.1",
   "setup_html": "（两处垫片）fp16 · 单文 P50（单图 6.0ms） · 32 图批量 3.05ms/图",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "zh-clip",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "631M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.3.3"
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重 2.5G（6.31 亿参数）；加载后宿主可用内存降约 5.1G（fp32）/2.7G（fp16）"
   }
  ],
  "index": {
   "c1_html": "5.5ms(我方,fp16,单文)/6.0ms(我方,fp16,单图)",
   "c4_html": "3.05ms/图(我方,fp16,32图批量)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "官方 thu-ml/zh-clip + transformers 4.57.1",
    "setup_html": "（两处垫片）fp16 · 单文 P50（单图 6.0ms） · 32 图批量 3.05ms/图",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 5.5,
     "text": "5.5",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "whisper-lv3-turbo",
  "board": "latency",
  "name": "Whisper-Large-V3-Turbo",
  "variant": "",
  "sub": "809M",
  "task": "asr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 121.0,
   "text": "121",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 121.0,
  "config": {
   "engine_html": "vLLM 0.30 派生镜像",
   "setup_html": "（补 soundfile） · 4.2s 中文 P50（34.9× 实时；英文 197.2ms）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "whisper-lv3-turbo",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "809M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.3"
   },
   {
    "k": "内存占用",
    "v_html": "权重 1.51GiB；宿主可用内存降 65.4G(gmu 0.5)"
   }
  ],
  "index": {
   "c1_html": "121ms(我方,4.2s中文)/197ms(15s英文)",
   "c4_html": "11.25rps(我方C4)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM 0.30 派生镜像",
    "setup_html": "（补 soundfile） · 4.2s 中文 P50（34.9× 实时；英文 197.2ms）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 121.0,
     "text": "121",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "confucius4-r2t2",
  "board": "latency",
  "name": "Confucius4-R2T2",
  "variant": "",
  "sub": "1.7B",
  "task": "asr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 229.0,
   "text": "229",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 229.0,
  "config": {
   "engine_html": "vLLM 0.30 原生 qwen3_asr",
   "setup_html": " · 非流式 · 4.2s 中文 P50（英文 911.3ms） · C4 18.6 rps",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "confucius4-r2t2",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "1.7B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.17"
   },
   {
    "k": "内存占用",
    "v_html": "权重 3.9GiB；宿主可用内存降 65.1G(gmu 0.5)"
   }
  ],
  "index": {
   "c1_html": "229ms(我方,4.2s中文)/911ms(15s英文)",
   "c4_html": "18.6rps(我方C4)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "vllm",
    "engine_label_html": "vLLM 0.30 原生 qwen3_asr",
    "setup_html": " · 非流式 · 4.2s 中文 P50（英文 911.3ms） · C4 18.6 rps",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 229.0,
     "text": "229",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "blip",
  "board": "latency",
  "name": "BLIP base",
  "variant": "",
  "sub": "223M/470M",
  "task": "vision",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 51.0,
   "text": "51",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 51.0,
  "config": {
   "engine_html": "transformers 5.17",
   "setup_html": " 无条件描述 max_length 20 · fp16 臂 P50（fp32 63.4 / large fp16 68.6ms）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "blip",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "223M/470M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   }
  ],
  "index": {
   "c1_html": "51ms(base fp16)/63ms(base fp32)/69ms(large fp16)(我方)",
   "c4_html": "10.1rps(我方C4线程,base)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "transformers 5.17",
    "setup_html": " 无条件描述 max_length 20 · fp16 臂 P50（fp32 63.4 / large fp16 68.6ms）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 51.0,
     "text": "51",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "pp-doclayoutv3",
  "board": "latency",
  "name": "PP-DocLayoutV3",
  "variant": "",
  "sub": "33M FP32",
  "task": "ocr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 52.0,
   "text": "52",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 52.0,
  "config": {
   "engine_html": "transformers 5.17 原生",
   "setup_html": "（safetensors）fp32 · 单图 P50（检出 13 框） · C4 17.6 条/s",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "pp-doclayoutv3",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "33M FP32"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.2"
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重 127MB（3318 万参数）；加载后宿主可用内存降约 0.5G"
   }
  ],
  "index": {
   "c1_html": "52ms(我方,单图)",
   "c4_html": "17.6rps(我方C4线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "transformers 5.17 原生",
    "setup_html": "（safetensors）fp32 · 单图 P50（检出 13 框） · C4 17.6 条/s",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 52.0,
     "text": "52",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "kokoro-82m-zh",
  "board": "latency",
  "name": "Kokoro-82M-v1.1-zh",
  "variant": "",
  "sub": "82M",
  "task": "tts",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "native",
  "headline": {
   "value": 51.0,
   "text": "51",
   "unit": "ms"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 51.0,
  "config": {
   "engine_html": "KPipeline GPU fp32 24kHz",
   "setup_html": "（kokoro 0.9.4 + misaki[zh]） · 中文短句→4.92s 音频 P50（RTF 0.010） · 英文 41.4ms",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "kokoro-82m-zh",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "82M"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.2"
   },
   {
    "k": "内存占用",
    "v_html": "fp32 权重 312MB（8181 万参数）；加载后宿主可用内存降约 2.5G"
   }
  ],
  "index": {
   "c1_html": "51ms(我方,中文短句→4.9s音频)/41ms(我方,英文短句→3.5s)",
   "c4_html": "13.1rps(我方C4线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "native",
    "engine_label_html": "KPipeline GPU fp32 24kHz",
    "setup_html": "（kokoro 0.9.4 + misaki[zh]） · 中文短句→4.92s 音频 P50（RTF 0.010） · 英文 41.4ms",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 51.0,
     "text": "51",
     "unit": "ms"
    }
   }
  ]
 },
 {
  "id": "sophon-rt-4b-flash",
  "board": "latency",
  "name": "Sophon-Realtime-4B-Flash",
  "variant": "",
  "sub": "4B BF16",
  "task": "tts",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "native",
  "headline": {
   "value": 0.67,
   "text": "0.67",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 670.0,
  "config": {
   "engine_html": "官方 flash 栈原样",
   "setup_html": "（vllm-omni 0.30 / duplexjev 0.4 / sophon-realtime 1.6.3） · 首音 P50 / e2e 2.94s（1.71× 实时） · C4 3.84×",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "sophon-rt-4b-flash",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "4B BF16"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.1.1"
   },
   {
    "k": "内存占用",
    "v_html": "权重 13G（thinker 7.92GiB bf16 + talker 3.94GiB + VAD 0.22GiB）；官方 4b 配置 KV 池 stage0 409,360/stage1 174,560 token；就绪后宿主可用内存 11.8G(/125G)"
   }
  ],
  "index": {
   "c1_html": "首音0.67s(我方,官方示例6.28s,p50)/e2e 2.94s",
   "c4_html": "C2 2.35–2.66×实时/C4 3.84×(我方,audio s/s)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "native",
    "engine_label_html": "官方 flash 栈原样",
    "setup_html": "（vllm-omni 0.30 / duplexjev 0.4 / sophon-realtime 1.6.3） · 首音 P50 / e2e 2.94s（1.71× 实时） · C4 3.84×",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 0.67,
     "text": "0.67",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "sophon-rt-32b",
  "board": "latency",
  "name": "Sophon-Realtime-32B",
  "variant": "",
  "sub": "32B FP8",
  "task": "tts",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "native",
  "headline": {
   "value": 1.37,
   "text": "1.37",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 1370.0,
  "config": {
   "engine_html": "官方 1gpu yaml 三阶段同卡",
   "setup_html": "（gmu 0.55/0.1/0.05） · 首音 P50 / e2e 4.02s（1.01× 实时） · C4 2.0×",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "sophon-rt-32b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "32B FP8"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "权重 39G（thinker 34.05GiB 离线 FP8 + talker 3.9GiB + VAD 0.22GiB）；1gpu 配置 KV 池 stage0 117,856/stage1 60,992 token；就绪后宿主可用内存 25.7G(/125G)，压测最低 21.3G"
   }
  ],
  "index": {
   "c1_html": "首音1.37s(我方,官方示例6.28s,p50)/e2e 4.02s",
   "c4_html": "C2 1.28–1.54×实时/C4 2.00×(我方,audio s/s)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "native",
    "engine_label_html": "官方 1gpu yaml 三阶段同卡",
    "setup_html": "（gmu 0.55/0.1/0.05） · 首音 P50 / e2e 4.02s（1.01× 实时） · C4 2.0×",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 1.37,
     "text": "1.37",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "indextts-2.5",
  "board": "latency",
  "name": "IndexTTS-2.5",
  "variant": "",
  "sub": "0.8B",
  "task": "tts",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "native",
  "headline": {
   "value": 1.58,
   "text": "1.58",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 1580.0,
  "config": {
   "engine_html": "官方 PyPI indextts==2.0.0",
   "setup_html": "（transformers 4.52.1，bf16） · 中文短句→4.23s 音频 P50（RTF 0.37） · 英文 1.17s",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "indextts-2.5",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "0.8B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "主权重 5.2G + w2v-bert 2.3G + BigVGAN 3.4G；bf16；加载后宿主可用内存降约 7.3G，CUDA 峰值分配 4.98G"
   }
  ],
  "index": {
   "c1_html": "1.58s(我方,中文短句→4.2s音频,RTF0.37)",
   "c4_html": "0.51条/s(我方C4线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "native",
    "engine_label_html": "官方 PyPI indextts==2.0.0",
    "setup_html": "（transformers 4.52.1，bf16） · 中文短句→4.23s 音频 P50（RTF 0.37） · 英文 1.17s",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 1.58,
     "text": "1.58",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "unlimited-ocr",
  "board": "latency",
  "name": "Unlimited-OCR",
  "variant": "",
  "sub": "3.34B",
  "task": "ocr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 5.11,
   "text": "5.11",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 5110.0,
  "config": {
   "engine_html": "README Transformers 原生路径",
   "setup_html": "（4.57.1，pread 读入） · 短文字页 430 字 P50 · 长页 12.7s",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "unlimited-ocr",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "3.34B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.3"
   },
   {
    "k": "内存占用",
    "v_html": "权重 6.67GB（33.4 亿参数，单片 sha256 2bc48a7a…）；加载后宿主占用 13.7G（pread 读入）"
   }
  ],
  "index": {
   "c1_html": "5.11s(我方,短文字页430字)/12.72s(长页1969字)",
   "c4_html": "—",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "README Transformers 原生路径",
    "setup_html": "（4.57.1，pread 读入） · 短文字页 430 字 P50 · 长页 12.7s",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 5.11,
     "text": "5.11",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "unlimited-ocr-2",
  "board": "latency",
  "name": "Unlimited-OCR-2",
  "variant": "",
  "sub": "3.34B",
  "task": "ocr",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "transformers",
  "headline": {
   "value": 5.9,
   "text": "5.9",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 5900.0,
  "config": {
   "engine_html": "transformers 4.52.1 隔离 venv",
   "setup_html": " · 短文本页 430 字 P50 · 长页 22.0s · vLLM 路径 GB10 不可行",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "unlimited-ocr-2",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "3.34B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.2"
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 6.5G/2 片（33.4 亿参数）；加载后宿主可用内存降约 13.7G（含读入的 state_dict 副本）"
   }
  ],
  "index": {
   "c1_html": "5.9s(我方,短文本页430字)/22.0s(我方,长页1930字)(Transformers路径)",
   "c4_html": "未测(原生路径非线程安全)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "transformers",
    "engine_label_html": "transformers 4.52.1 隔离 venv",
    "setup_html": " · 短文本页 430 字 P50 · 长页 22.0s · vLLM 路径 GB10 不可行",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 5.9,
     "text": "5.9",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "qwen3-tts-0.6b",
  "board": "latency",
  "name": "Qwen3-TTS-0.6B",
  "variant": "",
  "sub": "0.6B",
  "task": "tts",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "native",
  "headline": {
   "value": 3.19,
   "text": "3.19",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 3190.0,
  "config": {
   "engine_html": "qwen-tts 0.1.1 + transformers 4.57.3",
   "setup_html": "（隔离 venv，bf16+sdpa） · 中文短句→5.92s 音频 P50（RTF 0.54）",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-11-29",
  "card": "qwen3-tts-0.6b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "0.6B"
   },
   {
    "k": "推理引擎",
    "v_html": "配方v0.2.1"
   },
   {
    "k": "内存占用",
    "v_html": "bf16 权重 2.4G（9.06 亿参数）；加载后宿主可用内存降约 3.0G，压测后降约 6.3G"
   }
  ],
  "index": {
   "c1_html": "3.19s(我方,中文短句→5.9s音频,RTF0.54)",
   "c4_html": "0.12条/s(我方C4线程)",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "native",
    "engine_label_html": "qwen-tts 0.1.1 + transformers 4.57.3",
    "setup_html": "（隔离 venv，bf16+sdpa） · 中文短句→5.92s 音频 P50（RTF 0.54）",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 3.19,
     "text": "3.19",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "funasr-zh-stack",
  "board": "latency",
  "name": "FunASR-zh-stack",
  "variant": "",
  "sub": "四模型 1.33G",
  "task": "asr",
  "hardware": "thor",
  "sparks": 1,
  "tp": 1,
  "engine": "funasr",
  "headline": {
   "value": 1.2,
   "text": "1.2–1.4",
   "unit": "s"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 1200.0,
  "config": {
   "engine_html": "FunASR 本地镜像",
   "setup_html": " · torch 2.6.0 <b>CPU<\/b> · 暖请求 · RTF/并发口径待补",
   "detail_html": ""
  },
  "notes_html": [],
  "date": null,
  "card": "funasr-zh-stack",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "四模型 1.33G"
   },
   {
    "k": "推理引擎",
    "v_html": "FunASR 本地镜像(CPU)"
   }
  ],
  "index": {
   "c1_html": "暖请求 1.2-1.4s",
   "c4_html": "—",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "thor",
    "engine": "funasr",
    "engine_label_html": "FunASR 本地镜像",
    "setup_html": " · torch 2.6.0 <b>CPU<\/b> · 暖请求 · RTF/并发口径待补",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 1.2,
     "text": "1.2–1.4",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "qwen3-tts-12hz-1.7b",
  "board": "latency",
  "name": "Qwen3-TTS-12Hz-1.7B",
  "variant": "",
  "sub": "1.7B",
  "task": "tts",
  "hardware": "thor",
  "sparks": 1,
  "tp": 1,
  "engine": "native",
  "headline": {
   "value": 3.4,
   "text": "3.4–7.5",
   "unit": "s/句"
  },
  "caption": "单流时延 · 最优口径",
  "sort_value": 3400.0,
  "config": {
   "engine_html": "Qwen-TTS 本地镜像",
   "setup_html": "（NGC pytorch:26.05 基底）TTS_ATTN_IMPL=sdpa · 九音色+alloy 10/10 · 首音/并发待补",
   "detail_html": ""
  },
  "notes_html": [],
  "date": null,
  "card": "qwen3-tts-12hz-1.7b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "1.7B"
   },
   {
    "k": "推理引擎",
    "v_html": "Qwen-TTS 本地镜像"
   }
  ],
  "index": {
   "c1_html": "3.4-7.5s/句",
   "c4_html": "—",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "thor",
    "engine": "native",
    "engine_label_html": "Qwen-TTS 本地镜像",
    "setup_html": "（NGC pytorch:26.05 基底）TTS_ATTN_IMPL=sdpa · 九音色+alloy 10/10 · 首音/并发待补",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 3.4,
     "text": "3.4–7.5",
     "unit": "s/句"
    }
   }
  ]
 },
 {
  "id": "z-image-turbo",
  "board": "latency",
  "name": "Z-Image Turbo",
  "variant": "",
  "sub": "6B NVFP4",
  "task": "image",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "comfyui",
  "headline": {
   "value": 1.7,
   "text": "1.70",
   "unit": "s"
  },
  "caption": "480p 单张 · 最优口径",
  "sort_value": 1700.0,
  "config": {
   "engine_html": "ComfyUI 0.37.0（官方 Z-Image Turbo 工作流）",
   "setup_html": " · NVFP4 DiT + FP8 Qwen3-4B 文本编码器 + AE VAE · 480p 8 步短提示词 P50（execution 口径） · 720p 4.18s / 1080p 11.00s · 2026-12-07",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-12-07",
  "card": "z-image-turbo",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "6B NVFP4"
   },
   {
    "k": "量化",
    "v_html": "DiT NVFP4 4.5G + 文本编码器 FP8-mixed 5.6G + AE VAE 0.34G（合计 9.8GiB）"
   },
   {
    "k": "推理引擎",
    "v_html": "ComfyUI 0.37.0"
   },
   {
    "k": "上下文",
    "v_html": "—"
   },
   {
    "k": "内存占用",
    "v_html": "容器内存帽 24GiB；实测宿主可用内存最低 74.0G（1080p 档）"
   }
  ],
  "index": {
   "c1_html": "1.70s(480p,848×480,8步)；4.18s(720p,1280×720)；11.00s(1080p,1920×1080)",
   "c4_html": "8 路并发 480p 全部成功，队列串行（总 14.24s）；4 路 7.08s；2 路 1080p 22.69s；单作业 batch=4 6.70s（1.67s/张）",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "comfyui",
    "engine_label_html": "ComfyUI 0.37.0（官方 Z-Image Turbo 工作流）",
    "setup_html": " · NVFP4 DiT + FP8 Qwen3-4B 文本编码器 + AE VAE · 480p 8 步短提示词 P50（execution 口径） · 720p 4.18s / 1080p 11.00s · 2026-12-07",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 1.7,
     "text": "1.70",
     "unit": "s"
    }
   }
  ]
 },
 {
 "id": "qwen-image-21-turbo",
 "board": "latency",
 "name": "Qwen-Image 2.1 Turbo",
 "variant": "",
 "sub": "≈16B BF16",
 "task": "image",
 "hardware": "n1x",
 "sparks": 1,
 "tp": 1,
 "engine": "qwenimage",
 "headline": {
  "value": 5.16,
  "text": "5.16",
  "unit": "s"
 },
 "caption": "480p(848×480) 单张 · API 暖态",
 "sort_value": 5160.0,
 "config": {
  "engine_html": "diffusers 0.43.0 + raytone/qwenimage（RM 引擎）",
  "setup_html": " · bf16（30.26 GiB）· 权重自带 sample_sigmas 8 步 / true_cfg_scale 1.0 / KV cache 开 · 480p(848×480) P50 5.16s · 480² 2.5s · 1024² 12.7s · 1536×1024 19.1s · 2048² 55.7s · 2026-12-13",
  "detail_html": "许可：Qwen Research License（仅研究/评估，商用须另授权）"
 },
 "notes_html": [
  "计时=RM 服务端单张生成（暖态，含文本编码与 VAE 解码）；480p/480²/1024² 同条件（同 prompt/seed、8 步、KV cache 开）交替各 4 发：P50 5.16 / 2.45 / 12.67s；1024² 裸管线 12.15s，torch.compile 后 9.3s（首图含编译约 40s）。"
 ],
 "date": "2026-12-13",
 "card": "qwen-image-21-turbo",
 "facts": [
  {
   "k": "参数 / 架构",
   "v_html": "≈16B（DiT ≈7.1B + Qwen3-VL 文本编码器 ≈8.7B + VAE ≈0.34B）"
  },
  {
   "k": "量化",
   "v_html": "bf16（30.26 GiB）"
  },
  {
   "k": "推理引擎",
   "v_html": "diffusers 0.43.0（QwenImage21Pipeline）"
  },
  {
   "k": "上下文",
   "v_html": "—"
  },
  {
   "k": "内存占用",
   "v_html": "峰值 36.9 GiB（1024²）/ 40.1 GiB（1536×1024）/ 56.5 GiB（2048²）"
  }
 ],
 "index": {
  "c1_html": "5.16s(480p,848×480)；12.7s(1024²)；19.1s(1536×1024)；55.7s(2048²)；480² 2.5s；编译后裸跑 1024² 9.3s",
  "c4_html": "",
  "c8_html": "",
  "prefill_html": "",
  "ttft_html": ""
 },
 "setups": [
  {
   "id": "main",
   "sparks": 1,
   "tp": 1,
   "hardware": "n1x",
   "engine": "qwenimage",
   "engine_label_html": "diffusers 0.43.0 + raytone/qwenimage",
   "setup_html": " · bf16 · 8 步 turbo sigmas · KV cache on · 480p(848×480) P50 5.16s · 1024² 12.7s / 1536×1024 19.1s / 2048² 55.7s · 2026-12-13",
   "detail_html": "",
   "date": null,
   "headline": {
    "value": 5.16,
    "text": "5.16",
    "unit": "s"
   }
  }
 ]
},
 {
  "id": "minimax-h3-image",
  "board": "latency",
  "name": "MiniMax-H3-Image",
  "variant": "",
  "sub": "33.1B INT8",
  "task": "image",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "comfyui",
  "headline": {
   "value": 2.48,
   "text": "2.48",
   "unit": "s"
  },
  "caption": "480p 单张 · 最优口径",
  "sort_value": 2480.0,
  "config": {
   "engine_html": "ComfyUI 0.45.3（专用环境）",
   "setup_html": " · B 臂=int8 DiT + NVFP4 TE + fp16 VAE · 480p(854×480) 6 步短提示词 P50（execution 口径） · 1024² 3.56s · 2048²/4096² 旧口径见注记 · 2026-12-07",
   "detail_html": ""
  },
  "notes_html": [
   "旧口径保留（pipe）：1024² 3.68s（n=7）、2048² 14.32s（n=8）、4096² 78.47s（n=4）；本条 headline 已改为 480p execution 口径。"
  ],
  "date": "2026-12-07",
  "card": "minimax-h3-image",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "33.1B INT8"
   },
   {
    "k": "推理引擎",
    "v_html": "ComfyUI 0.45.3（B 臂）"
   },
   {
    "k": "内存占用",
    "v_html": "宿主可用最低 63.8G（本轮）；权重 36.7G（int8 DiT 21G + NVFP4 TE 15.7G + VAE 1.2G）"
   }
  ],
  "index": {
   "c1_html": "2.48s(480p,854×480,6步)；3.56s(1024² 复测)",
   "c4_html": "4 路并发 480p 全部成功，队列串行（总 10.14s）；8 路 20.49s；batch 不支持（模型限 batch=1）",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "comfyui",
    "engine_label_html": "ComfyUI 0.45.3（专用环境）",
    "setup_html": " · B 臂=int8 DiT + NVFP4 TE + fp16 VAE · 480p(854×480) 6 步短提示词 P50（execution 口径） · 1024² 3.56s · 2048²/4096² 旧口径见注记 · 2026-12-07",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 2.48,
     "text": "2.48",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "ace-step1-5",
  "board": "latency",
  "name": "Ace-Step 1.5",
  "variant": "",
  "sub": "2.4B BF16",
  "task": "music",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "acestep",
  "headline": {
   "value": 4.42,
   "text": "4.42",
   "unit": "s"
  },
  "caption": "180s 歌曲 · 最优口径",
  "sort_value": 4420.0,
  "config": {
   "engine_html": "Ace-Step 1.5 turbo（/v1/music）",
   "setup_html": " · bf16 DiT + Qwen3-Embedding TE + 5Hz LM · 180s 歌曲 P50（墙钟） · 60s 1.43s / 10s 0.40s · 48 kHz 立体声 WAV · 2026-12-07",
   "detail_html": ""
  },
  "notes_html": [],
  "date": "2026-12-07",
  "card": "ace-step1-5",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "2.4B BF16"
   },
   {
    "k": "量化",
    "v_html": "bf16（权重 9.4G）"
   },
   {
    "k": "推理引擎",
    "v_html": "Ace-Step 1.5（/v1/music）"
   },
   {
    "k": "上下文",
    "v_html": "—"
   },
   {
    "k": "内存占用",
    "v_html": "容器帽 16G；权重 9.4G"
   }
  ],
  "index": {
   "c1_html": "180s 4.42s；60s 1.43s；10s 0.40s",
   "c4_html": "4 路并发 180s：总 17.53s，全部成功（≈0.86s/首，批处理）",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "acestep",
    "engine_label_html": "Ace-Step 1.5 turbo（/v1/music）",
    "setup_html": " · bf16 DiT + Qwen3-Embedding TE + 5Hz LM · 180s 歌曲 P50（墙钟） · 60s 1.43s / 10s 0.40s · 48 kHz 立体声 WAV · 2026-12-07",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 4.42,
     "text": "4.42",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "ace-music-v1-flash",
  "board": "latency",
  "name": "ACE Music V1 Flash",
  "variant": "",
  "sub": "5.2B BF16",
  "task": "music",
  "hardware": "n1x",
  "sparks": 1,
  "tp": 1,
  "engine": "acemusic",
  "headline": {
   "value": 161,
   "text": "161",
   "unit": "s"
  },
  "caption": "173s 歌曲 · 暖态",
  "sort_value": 161000,
  "config": {
   "engine_html": "ACE Music 服务（vLLM + PyTorch CUDA）",
   "setup_html": "LM 2B looped + DiT + 48k 解码器 · 173s 中文歌词 · 暖态",
   "detail_html": "墙钟 161s（RTF 0.93） · LM 4327 tok/149s · DiT+decoder ~10s · 2026-12-12"
  },
  "notes_html": ["2026-12-12 · RTX Spark（77.68） · 中文歌词版人声初听可 · 首次 DiT 编译约 13 分钟"],
  "date": "2026-12-12",
  "card": "ace-music-v1-flash",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "约 5.2B（LM 2B + DiT ~2.9B + 解码器 ~0.36B）"
   },
   {
    "k": "量化",
    "v_html": "bf16（3.7 + 5.5 + 0.7 GiB，合计 ≈9.9 GiB）"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM 0.35 + PyTorch 2.14 CUDA"
   },
   {
    "k": "音频",
    "v_html": "48 kHz 立体声（FLAC）"
   },
   {
    "k": "内存占用",
    "v_html": "模型 ~9.9G；服务常驻"
   },
   {
    "k": "ACE-Step 关系",
    "v_html": "由其派生（LM planner + DiT），非同一模型"
   }
  ],
  "index": {
   "c1_html": "173s 歌曲 161s 墙钟（RTF 0.93）",
   "c4_html": "",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "n1x",
    "engine": "acemusic",
    "engine_label_html": "ACE Music 服务（vLLM + PyTorch CUDA）",
    "setup_html": "LM 2B looped + DiT + 48k 解码器 · 173s 中文歌词 · 暖态",
    "detail_html": "墙钟 161s（RTF 0.93） · LM 4327 tok/149s · DiT+decoder ~10s · 2026-12-12",
    "date": null,
    "headline": {
     "value": 161,
     "text": "161",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "minimax-h3",
  "board": "latency",
  "name": "MiniMax-H3 / pi-H3",
  "variant": "",
  "sub": "33B INT8",
  "task": "video",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "comfyui",
  "headline": {
   "value": 61.4,
   "text": "61.4",
   "unit": "s"
  },
  "caption": "480p 5s · 最优口径",
  "sort_value": 61400.0,
  "config": {
   "engine_html": "ComfyUI 0.37.0（pi 2-step）",
   "setup_html": " · int8 convrot DiT + NVFP4 TE + fp16 VAE · 480p(864×480) 124 帧 5s · 10s 243 帧 148.0s · 768p(1344×768) 5s 175.4s · 2-step · 2026-12-07",
   "detail_html": ""
  },
  "notes_html": [
   "旧口径参考：720p/124 帧 120.5s（ComfyUI v0.45.3+piFlow，跨引擎只作对照）"
  ],
  "date": "2026-12-07",
  "card": "minimax-h3",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "33B INT8"
   },
   {
    "k": "量化",
    "v_html": "int8 convrot+NVFP4 TE+fp16 VAE"
   },
   {
    "k": "推理引擎",
    "v_html": "ComfyUI 0.37.0"
   },
   {
    "k": "内存占用",
    "v_html": "宿主观测最低可用 6.0G（10s/768p 档）；容器帽 50G"
   }
  ],
  "index": {
   "c1_html": "5s 61.4s(480p,864×480,124帧)；10s 148.0s(243帧)；768p 5s 175.4s",
   "c4_html": "720p / 1080p：本配方不支持（尺寸仅 480p/768p）",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": "—"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "comfyui",
    "engine_label_html": "ComfyUI 0.37.0（pi 2-step）",
    "setup_html": " · int8 convrot DiT + NVFP4 TE + fp16 VAE · 480p(864×480) 124 帧 5s · 10s 243 帧 148.0s · 768p(1344×768) 5s 175.4s · 2-step · 2026-12-07",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 61.4,
     "text": "61.4",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "yue2-3b",
  "board": "latency",
  "name": "YuE2-3B",
  "variant": "",
  "sub": "3.6B BF16",
  "task": "music",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "yue2",
  "headline": {
   "value": 183.9,
   "text": "183.9",
   "unit": "s"
  },
  "caption": "180s 歌曲 · 暖态",
  "sort_value": 183900.0,
  "config": {
   "engine_html": "yue2_infer 0.1.5（CUDA graph）",
   "setup_html": " · YuE2-3B bf16（语义 LM + NAR + VAE） · CUDA graph + flash attention · 180s 歌曲 183.9s（暖态，曲长由歌词决定） · 暖态 4 首 150.6–183.9s（RTF≈1.0） · 48 kHz 立体声 WAV · 2026-12-07",
   "detail_html": ""
  },
  "notes_html": [
   "许可：CC BY-NC 4.0（仅限非商用）。首跑含一次性初始化 1189/1419 s（两次独立进程），不计入暖态统计；曲长由歌词决定，不是入参。",
   "已封装为该机 Raytone Models 配方 yue2-3b（engine=yue2，镜像 raytone/media，已签名）：recipe apply 后 ready ≈8.6 s，首请求 139.3 s；容器直跑的首调用含一次性初始化（880–1419 s）。"
  ],
  "date": "2026-12-07",
  "card": "yue2-3b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "3.6B BF16"
   },
   {
    "k": "量化",
    "v_html": "bf16（权重 6.8G + VAE 507M）"
   },
   {
    "k": "推理引擎",
    "v_html": "yue2_infer 0.1.5（torch backend / CUDA graph）"
   },
   {
    "k": "上下文",
    "v_html": "—（曲长由歌词决定）"
   },
   {
    "k": "内存占用",
    "v_html": "权重 7.3G；147 容器直跑"
   }
  ],
  "index": {
   "c1_html": "180s 歌曲 183.9s；暖态 4 首 150.6–183.9s（曲长 151.6–179.8s）",
   "c4_html": "串行单引擎，无批处理/并发增益",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "yue2",
    "engine_label_html": "yue2_infer 0.1.5（CUDA graph）",
    "setup_html": " · YuE2-3B bf16（语义 LM + NAR + VAE） · CUDA graph + flash attention · 180s 歌曲 183.9s（暖态，曲长由歌词决定） · 暖态 4 首 150.6–183.9s（RTF≈1.0） · 48 kHz 立体声 WAV · 2026-12-07",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 183.9,
     "text": "183.9",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "moss-image",
  "board": "latency",
  "name": "MOSS-Image-SFT",
  "variant": "",
  "sub": "5B BF16",
  "task": "image",
  "hardware": "spark",
  "sparks": 1,
  "tp": 1,
  "engine": "moss",
  "headline": {
   "value": 49.1,
   "text": "49.1",
   "unit": "s"
  },
  "caption": "480p 单张 · 暖态",
  "sort_value": 49100.0,
  "config": {
   "engine_html": "diffusers 0.39.0（custom pipeline）",
   "setup_html": " · bf16（5B DiT + Qwen3.5-9B TE + FLUX.2 VAE） · diffusers 0.39.0 custom pipeline · 864×480 50 步（暖态） · 720p 123.0s / 1024² 139.5s · 峰值 30.3G · 2026-12-07",
   "detail_html": ""
  },
  "notes_html": [
   "进程首张 55.8–56.1 s（暖态后 49.1 s）。分辨率须为 16 的倍数。🔴搬卡前必须逐 tensor CPU 预触页，否则 safetensors mmap 首次 CUDA pin 仅 ~5 MB/s（25G 约 90 分钟，表现为假死）。",
   "已封装为该机 Raytone Models 配方 moss-image（engine=moss，镜像 raytone/media，已签名）：recipe apply 后 ready ≈18 s；启动即预触页并常驻。"
  ],
  "date": "2026-12-07",
  "card": "moss-image",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "5B BF16"
   },
   {
    "k": "量化",
    "v_html": "bf16（权重 25G，VAE fp32）"
   },
   {
    "k": "推理引擎",
    "v_html": "diffusers 0.39.0（pipeline_moss_image）"
   },
   {
    "k": "上下文",
    "v_html": "—（分辨率须为 16 的倍数）"
   },
   {
    "k": "内存占用",
    "v_html": "峰值 30.3G（864×480–1024²）"
   }
  ],
  "index": {
   "c1_html": "480p(864×480) 49.1s（暖态，首张 55.8–56.1s）；720p 123.0s；1024² 139.5s",
   "c4_html": "单 worker 串行，并发未测",
   "c8_html": "",
   "prefill_html": "",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "spark",
    "engine": "moss",
    "engine_label_html": "diffusers 0.39.0（custom pipeline）",
    "setup_html": " · bf16（5B DiT + Qwen3.5-9B TE + FLUX.2 VAE） · diffusers 0.39.0 custom pipeline · 864×480 50 步（暖态） · 720p 123.0s / 1024² 139.5s · 峰值 30.3G · 2026-12-07",
    "detail_html": "",
    "date": null,
    "headline": {
     "value": 49.1,
     "text": "49.1",
     "unit": "s"
    }
   }
  ]
 },
 {
  "id": "medgemma-2-26b-a4b",
  "board": "decode",
  "name": "MedGemma-2-26B-A4B-it",
  "variant": "",
  "sub": "26B-A4B Q4_K_XL",
  "task": "llm",
  "hardware": "n1x",
  "sparks": 1,
  "tp": 1,
  "engine": "llamacpp",
  "headline": {
   "value": 60.1,
   "text": "60.1",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径（77.35）",
  "sort_value": 60.1,
  "config": {
   "engine_html": "llama.cpp iso-lite-v0.1.18",
   "setup_html": " · Q4_K_XL 16.95G + mmproj-F16 1.19G · 32K ctx / 4 slots（8K/槽）",
   "detail_html": "77.35 RTX Spark N1X · 单流中位 60.1 tok/s · C4 164.9 agg · 图像通路 ✓ · 2026-12-11"
  },
  "notes_html": [
   "⚠ Q4_K_XL 质量未与 BF16 对照；图像验证为合成图，非临床影像"
  ],
  "date": "2026-12-11",
  "card": "medgemma-2-26b-a4b-7735",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "26B-A4B（Gemma 4 多模态）"
   },
   {
    "k": "量化",
    "v_html": "Q4_K_XL GGUF 16.95G + mmproj-F16 1.19G"
   },
   {
    "k": "推理引擎",
    "v_html": "llama.cpp iso-lite-v0.1.18（CUDA sm_110，raytone-models）"
   },
   {
    "k": "上下文",
    "v_html": "32K 总 / 4 槽 × 8K"
   },
   {
    "k": "内存占用",
    "v_html": "权重 18.2G；容器帽 90G"
   }
  ],
  "index": {
   "c1_html": "60.1（我方，77.35）",
   "c4_html": "164.9 agg（我方）",
   "c8_html": "",
   "prefill_html": "435 tok/s（短提示）",
   "ttft_html": ""
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "n1x",
    "engine": "llamacpp",
    "engine_label_html": "llama.cpp iso-lite-v0.1.18",
    "setup_html": " · Q4_K_XL 16.95G + mmproj-F16 1.19G · 32K ctx / 4 slots（8K/槽）",
    "detail_html": "77.35 RTX Spark N1X · 单流中位 60.1 tok/s · C4 164.9 agg · 图像通路 ✓ · 2026-12-11",
    "date": null,
    "headline": {
     "value": 60.1,
     "text": "60.1",
     "unit": "tok/s"
    }
   }
  ]
 },
 {
  "id": "nemochonk-nano-95b-a7b",
  "board": "decode",
  "name": "NemoChonk-Nano-95B-A7B",
  "variant": "单机 · vLLM E32",
  "sub": "95B-A7B MoE · MXFP4",
  "task": "llm",
  "hardware": "n1x",
  "sparks": 1,
  "tp": 1,
  "engine": "vllm",
  "headline": {
   "value": 80.5,
   "text": "80.5",
   "unit": "tok/s"
  },
  "caption": "单流解码 · 最优口径（贪心）",
  "sort_value": 80.5,
  "config": {
   "engine_html": "vLLM（vllm-omni nightly f6e0087 + mistral fork）",
   "setup_html": " · 原生 MXFP4 59G + E32 在线 INT4-g32 · 1M ctx · MTP3",
   "detail_html": "77.35 RTX Spark N1X · 贪心单流 80.5 tok/s（512 tok 英文代码 prompt，稳态解码不含 TTFT；墙钟 76.4）· 默认采样中文散文 41–49 / 英文散文 53–65 · 并发聚合 c4 153 / c8 192 / c16 256 · 1M ctx · MTP3 · compass v20.22 score100 96.68（11 模型第 1）· 2026-12-19"
  },
  "notes_html": [
   "2026-12-19 · 单机 RTX Spark N1X 77.35 · vLLM E32 MTP3 · 1M ctx · max_num_seqs 24 · 单流贪心 80.5 tok/s（英文代码 512 tok 稳态解码）· 默认采样中文散文 41–49 / 英文散文 53–65 · 并发聚合 c8 192 / c16 256 · think 无 off 档（reasoning_effort low/high/max）",
   "2026-12-19 · compass v20.22：score100 96.68（11 模型第 1）；主池 96.31（agent 0.810 / code 1.000 / long 1.000 / reason 1.000 / rt 0.978）；覆盖层 S_lh 1.000；compass 并发 c1 63.5→c24 285.6 tok/s"
  ],
  "date": "2026-12-19",
  "card": "nemochonk-nano-95b-a7b",
  "facts": [
   {
    "k": "参数 / 架构",
    "v_html": "95.2B-A6.7B MoE（512 routed top-10 + shared；GDP + sparse-MQA）"
   },
   {
    "k": "量化",
    "v_html": "原生 MXFP4 59G（4 shards）+ E32 在线 INT4-g32（GDP/FFN/shared/MTP/lm_head）+ SparseMQA/latent MXFP8"
   },
   {
    "k": "推理引擎",
    "v_html": "vLLM（vllm-omni nightly f6e0087 + mistral fork 16916ca8 + patches）"
   },
   {
    "k": "上下文",
    "v_html": "1,048,576（1M）"
   },
   {
    "k": "内存占用",
    "v_html": "GMU 0.75（90.16 GiB 预算）；起服后 MemAvailable ≈18 GiB"
   },
   {
    "k": "单机实测",
    "v_html": "单流贪心 80.5 tok/s（英文代码 prompt，512 tok 稳态解码；1024 tok 76.3；墙钟 76.4）；默认采样中文散文 41–49 / 英文散文 53–65；并发聚合 c4 153 / c8 192 / c16 256 tok/s；MTP 贪心接受 2.5–2.7、采样中文 1.3–1.6；2026-12-19"
   },
   {
    "k": "质量 · compass v20.22",
    "v_html": "score100 96.68（11 模型第 1）；主池 96.31（agent 0.810 / code 1.000 / long 1.000 / reason 1.000 / rt 0.978）；覆盖层 S_lh 1.000 · 2026-12-19"
   }
  ],
  "index": {
   "c1_html": "80.5（我方贪心 英文代码 512 tok；默认采样中文 64.3 口径）",
   "c4_html": "153.0 agg（我方）",
   "c8_html": "192.3 agg（我方）· c16 256.4",
   "prefill_html": "3,208/3,341（作者自报 8.2K/32.7K）",
   "ttft_html": "360ms",
    "c1nm_html": "52.3（上游 E32 自报）"
  },
  "setups": [
   {
    "id": "main",
    "sparks": 1,
    "tp": 1,
    "hardware": "n1x",
    "engine": "vllm",
    "engine_label_html": "vLLM（vllm-omni nightly f6e0087 + mistral fork）",
    "setup_html": " · 原生 MXFP4 59G + E32 在线 INT4-g32 · 1M ctx · MTP3",
    "detail_html": "VARIANT=E32 · MTP=3 · max_num_seqs=24 · max_model_len=1048576 · gm=0.75 · 贪心单流 80.5 tok/s（512 tok 英文代码；稳态解码）· 2026-12-19",
    "date": null,
    "headline": {
     "value": 80.5,
     "text": "80.5",
     "unit": "tok/s"
    }
   }
  ]
 },
{
 "id": "deepseek-v4.1-flash-1214-mia155",
 "board": "decode",
 "name": "DeepSeek-V4.1-Flash-1214",
 "variant": "单机 · Mia EXL3 1.55bpw",
 "sub": "552B MoE · EXL3 1.55bpw + Engram",
 "task": "llm",
 "hardware": "n1x",
 "sparks": 1,
 "tp": 1,
 "engine": "tf",
 "headline": {
  "value": 46.4,
  "text": "46.4",
  "unit": "tok/s"
 },
 "caption": "单流解码 · 最优口径（贪心）",
 "sort_value": 46.4,
 "config": {
  "engine_html": "TensorFold dsv41-serve（ashhart/TensorFold @83b5b7f1）",
  "setup_html": " · EXL3 mul1 1.55bpw 108.6G + Engram 189G · 1M ctx · DSpark",
  "detail_html": "77.35 RTX Spark N1X · 1M ctx · 4 slots · DSpark · 起服 515 s · 贪心单流 短 prompt 38.0/46.4、2K prompt 35.9/37.9 tok/s；采样 41.7/43.3、38.5/38.7 · C2 71.6 / C4 118.3 agg · prefill 2.3K 冷 1262 tok/s · MemAvailable ≈4.3 GiB · 2026-12-19"
 },
 "notes_html": [
  "2026-12-19 · 单机 RTX Spark N1X 77.35 · Mia-AiLab DeepSeek-V4.1-Flash-1214-One-DGX-Spark（EXL3 1.7.1 mul1 1.55bpw，108.6G）+ Engram 47/48（packed 189G）· TensorFold dsv41-serve（ashhart/TensorFold @83b5b7f1）· 1M 上下文（/v1/models 1048576）· 4 slots · DSpark · 起服 515s",
  "2026-12-19 · 内存：boot start MemAvailable 113.41 GiB → boot end 4.70 GiB（device 108.56 GiB）；after-load 4.4 GiB；serving ≈4.3 GiB；memguard floor 1.5 GiB · C1 贪心 短 38.0/46.4、2K 35.9/37.9；采样 41.7/43.3、38.5/38.7 · C2 71.6 / C4 118.3 agg · prefill 2.3K 冷 1.84s（≈1262 tok/s）· 质量 5/5"
 ],
 "date": "2026-12-19",
 "card": "deepseek-v4.1-flash-1214-mia155",
 "facts": [
  {
   "k": "参数 / 架构",
   "v_html": "DeepSeek-V4.1-Flash-1214 MoE（552B 骨干 + Engram 表）"
  },
  {
   "k": "量化",
   "v_html": "EXL3 1.7.1 mul1 1.55bpw 108.6G（116 文件）+ 外部 Engram 47/48 packed 189G（TP=1）"
  },
  {
   "k": "推理引擎",
   "v_html": "TensorFold dsv41-serve（ashhart/TensorFold @83b5b7f1，TP=1）"
  },
  {
   "k": "上下文",
   "v_html": "1,048,576（1M；/v1/models 自报 context_length=max_model_len=1048576）"
  },
  {
   "k": "内存占用",
   "v_html": "boot end MemAvailable 4.70G（device 108.56G）；after-load 4.4G；serving ≈4.3G；worst serving point 3.70G；memguard floor 1.5G"
  },
  {
   "k": "单机实测",
   "v_html": "C1 贪心 短 38.0/46.4、2K 35.9/37.9 tok/s；采样 41.7/43.3、38.5/38.7 · C2 71.6 / C4 118.3 agg · prefill 2.3K 冷 1.84s（≈1262 tok/s） · 起服 515s · 2026-12-19"
  }
 ],
 "index": {
  "c1_html": "46.4（最优；短 贪心 38.0/46.4，2K 35.9/37.9；采样 38.5–43.3）",
  "c4_html": "118.3 agg（C2 71.6）",
  "c8_html": "",
  "prefill_html": "1,262（2.3K 冷态）",
  "ttft_html": "190ms",
    "c1nm_html": "≈29（社区自报）"
 },
 "setups": [
  {
   "id": "main",
   "sparks": 1,
   "tp": 1,
   "hardware": "n1x",
   "engine": "tf",
   "engine_label_html": "TensorFold dsv41-serve（ashhart/TensorFold @83b5b7f1）",
   "setup_html": " · EXL3 mul1 1.55bpw 108.6G + Engram 189G(packed) · 1M ctx · 4 slots · DSpark",
   "detail_html": "greedy/采样 · 起服 515s · 贪心单流 46.4（短 prompt 最优）/ 2K 37.9 · C4 118.3 agg · prefill 2.3K 冷 1262 tok/s · MemAvailable ≈4.3G · 2026-12-19",
   "date": null,
   "headline": {
    "value": 46.4,
    "text": "46.4",
    "unit": "tok/s"
   }
  }
 ]
},
{
 "id": "muse-glimmer-15-30b",
 "board": "decode",
 "name": "Muse-Glimmer 1.5-30B",
 "variant": "单机 · SGLang NVFP4 + DFlash-2",
 "sub": "~30B dense + ViT · NVFP4",
 "task": "llm",
 "hardware": "n1x",
 "sparks": 1,
 "tp": 1,
 "engine": "sglang",
 "headline": {
  "value": 92.7,
  "text": "92.7",
  "unit": "tok/s"
 },
 "caption": "单流解码 · 最优口径（2K prompt 贪心）",
 "sort_value": 92.7,
 "config": {
  "engine_html": "SGLang（lmsysorg/sglang:dev-muse-glimmer-15）",
  "setup_html": " · NVFP4 17G + DFlash-2 draft 1.8G · 1M ctx · DFLASH draft16",
  "detail_html": "Muse-Glimmer 1.5-30B · 短 贪心 57.3/59.3 tok/s（默认采样 62.2/63.8）· 2K prompt 贪心 92.5/92.7（TTFT 冷 1.484s / 暖 0.220s）· C2 113.9 / C4 210.2 agg · 起服 83.7s（GB10 prefault 补丁 + 缓存挂载）· 1M ctx · mem-fraction 0.5 · 2026-12-20"
 },
 "notes_html": [
  "2026-12-20 · 单机 RTX Spark N1X 77.35 · SGLang dev-muse-glimmer-15 · NVFP4 17G + DFlash-2 assistant 1.8G · 1M ctx · DFLASH draft16 · 短 prompt 贪心 57.3/59.3 / 2K prompt 贪心 92.5/92.7 tok/s · 默认采样 62.2–63.8 · C2 113.9 / C4 210.2 agg · 起服 83.7s（prefault 补丁：未优化 34min） · KV max_total_num_tokens 565,954（full 565,954 + SWA 452,763）",
  "2026-12-20 · reasoning_parser muse 分离 reasoning_content/content；model id muse-glimmer-1.5-30b · :8888 · 质量抽样 3/3（17×23=391；is_palindrome；150 km）；图像/视频输入与 tools 未测",
  "2026-12-20 · compass v20.22（peer compass，8 并发 3 轮，盐 20261211v2020calib）：Score100_v2022 94.57（12 模型第 2；90/10 合成）· 主池 score100_55 93.97（逐轮 95.28/95.28/91.36，sd 2.26；agent 0.714 / code 0.984 / long 1.000 / reason 0.944 / rt 1.000；thin 0 / transport 0）· 覆盖层 S_lh 1.000（T-L1 rep3 1.0，rep1/2 1800s 删失；T-L2 3/3）· 逐轮合成仅 rep3=92.22 · 默认 reasoning_effort=xhigh，单臂（无 off），--no-stream --no-temperature，超时 900/600/900"
 ],
 "date": "2026-12-20",
 "card": "muse-glimmer-15-30b",
 "facts": [
  {
   "k": "参数 / 架构",
   "v_html": "~29.6B dense（52 层，hidden 6656，32Q/2KV GQA，滑窗 2048，[L,L,L,G]）+ ~1.8B ViT-G/14 perception encoder；文本+图像+视频入"
  },
  {
   "k": "量化",
   "v_html": "ModelOpt QAD NVFP4 17G（5 shards；4-bit packed embedding + NVFP4/W4A16，vision MXFP8）+ DFlash-2 assistant 1.8G（NVFP4）"
  },
  {
   "k": "推理引擎",
   "v_html": "SGLang（lmsysorg/sglang:dev-muse-glimmer-15）"
  },
  {
   "k": "上下文",
   "v_html": "1,048,576（1M）"
  },
  {
   "k": "内存占用",
   "v_html": "mem-fraction-static 0.5；起服后 MemAvailable ≈31.9 GiB（33.45 GB）；KV max_total_num_tokens 565,954（full 565,954 + SWA 452,763；bf16）"
  },
  {
   "k": "启动",
   "v_html": "docker run → /health 200 = 83.7 s（GB10 mmap prefault 补丁 + 持久化 SGLang 缓存；主权重 2.20 s + draft 0.18 s + CUDA graph capture ≈29 s）；未优化前 34 min"
  },
  {
   "k": "单机实测",
   "v_html": "C1 短 prompt 贪心 57.3/59.3 tok/s，默认采样 62.2/63.8；2K prompt 贪心 92.5/92.7（TTFT 冷 1.484 s / 暖 0.220 s，prefill ≈1323 tok/s）；C2 113.9 / C4 210.2 agg；质量 3/3 · 2026-12-20"
  },
  {
   "k": "质量 · compass v20.22",
   "v_html": "score100 94.57（12 模型第 2；90/10 合成）；主池 93.97（逐轮 95.28/95.28/91.36，sd 2.26；agent 0.714 / code 0.984 / long 1.000 / reason 0.944 / rt 1.000）；覆盖层 S_lh 1.000 · 2026-12-20"
  }
 ],
 "index": {
  "c1_html": "92.7（2K 贪心最优；短 贪心 57.3/59.3，采样 62.2–63.8）",
  "c4_html": "210.2 agg（C2 113.9）",
  "c8_html": "",
  "prefill_html": "≈1,323（2K 冷态 1.48s）",
  "ttft_html": "220ms"
 },
 "setups": [
  {
   "id": "main",
   "sparks": 1,
   "tp": 1,
   "hardware": "n1x",
   "engine": "sglang",
   "engine_label_html": "SGLang（lmsysorg/sglang:dev-muse-glimmer-15）",
   "setup_html": " · NVFP4 17G + DFlash-2 draft 1.8G · 1M ctx · DFLASH draft16",
   "detail_html": "Muse-Glimmer 1.5-30B · 短 贪心 57.3/59.3 tok/s（默认采样 62.2/63.8）· 2K prompt 贪心 92.5/92.7（TTFT 冷 1.484s / 暖 0.220s）· C2 113.9 / C4 210.2 agg · 起服 83.7s（GB10 prefault 补丁 + 缓存挂载）· 1M ctx · mem-fraction 0.5 · 2026-12-20",
   "date": null,
   "headline": {
    "value": 92.7,
    "text": "92.7",
    "unit": "tok/s"
   }
  }
 ]
},
{
 "id": "qwen4-35b-a3b-thor-pico",
 "board": "decode",
 "name": "Qwen4-35B-A3B",
 "variant": "单机 · Thor pico-thor-qwen4",
 "sub": "35B-A3B-N20B-DFlash2 NVFP4",
 "task": "llm",
 "hardware": "thor",
 "sparks": 1,
 "tp": 1,
 "engine": "pico",
 "headline": {
  "value": 399.0,
  "text": "399.0",
  "unit": "tok/s"
 },
 "caption": "单流解码 · 最优口径（贪心）",
 "sort_value": 399.0,
 "config": {
  "engine_html": "pico-thor-qwen4 v0.10.0（C++ 单二进制）",
  "setup_html": " · NVFP4 44G + DFlash2-Agent 754MB · 4×262K · fp8 KV · 1×Thor",
  "detail_html": "77.32 Jetson AGX Thor（sm_110a, 122 GiB）· bench3 贪心单流 399.0 tok/s（code 418.9；采样 136.6）· C4 755.2 agg（code 695.4；采样 209.5）· prefill8K 5494 · TTFT128 64.3ms · TTFT8192 1493.5ms · chat 口径 code_1x 196.1 · 启动 ~10–20s · MemAvailable ≈29.9 GiB · 2026-12-19"
 },
 "notes_html": [
  "2026-12-19 · 77.32 Jetson AGX Thor · pico-thor-qwen4 v0.10.0（tu95/pico-thor-qwen4）· Qwen4-35B-A3B NVFP4 44G + DFlash2-Agent 754MB · 4 slots×262K ctx · fp8 KV · 贪心单流 399.0 tok/s（bench3 口径；code 418.9；采样 136.6）· C4 755.2 agg（采样 209.5）· C8 未测（4 slots）· prefill8K 5494 · TTFT128 64.3 ms · TTFT8192 1493.5 ms · chat 口径 code_1x 196.1",
  "2026-12-19 · 同机 77.32 对照 sglang+DFlash2 适配版：pico 单流 +133%（399.0 vs 171.5）、C4 +59%、TTFT128 快一倍；跨机 147 Spark sglang 197.9/543.7；硬件 1× Thor sm_110a 122 GiB · 启动 ~7–19 s · MemAvailable ≈29.9 GiB · compass v20.22 未测"
 ],
 "date": "2026-12-19",
 "card": "qwen4-35b-a3b-thor-pico",
 "facts": [
  {
   "k": "参数 / 架构",
   "v_html": "Qwen4-35B-A3B（35B 总参 / 3B 激活 MoE；多模态 text+image；capabilities vision/tools/reasoning）"
  },
  {
   "k": "量化",
   "v_html": "NVFP4 44G（11 safetensors，46,877,915,780 B；dense=fp8，vision bf16）+ DFlash2-Agent 草稿 754 MB（dari-ai，5 文件）"
  },
  {
   "k": "推理引擎",
   "v_html": "pico-thor-qwen4 v0.10.0（tu95/pico-thor-qwen4；C++20 单二进制，无 Python 依赖；自带 CUDA 13.5.1 兼容运行时）"
  },
  {
   "k": "上下文",
   "v_html": "262,144（max_model_len）；4 slots × 262K（PICO_MAX_SLOTS=4 甜点档）；KV fp8 E4M3"
  },
  {
   "k": "内存占用",
   "v_html": "122.80 GiB 统一内存；起服后 MemAvailable ≈29.9 GiB（29–32）；HUGEPAGES 21760×2MiB=42.50 GiB；权重 21.34 GiB GPU VRAM；slots 12.50 GiB；PLE cache 2048 MiB"
  },
  {
   "k": "启动",
   "v_html": "systemd qwen4.service → ready ≈7 s（热）/ ~19 s（冷些）；通常 10–20 s 到 /health 200"
  },
  {
   "k": "单机实测",
   "v_html": "bench3 贪心：单流 399.0（code 418.9）/ C4 755.2 / prefill8K 5494 / TTFT128 64.3ms / TTFT8192 1493.5ms；采样（T=1.0）：136.6 / 209.5 / 5383 / 63.8ms / 1522.5ms；chat 口径 code_1x 196.1 · 2026-12-19"
  },
  {
   "k": "验收",
   "v_html": "--test-kernels 79/79 PASS；--test-parity 100% BIT-EXACT；needle 24k/96k 命中；compass v20.22 未测"
  }
 ],
 "index": {
  "c1_html": "399.0（贪心 bench3；code 418.9；采样 136.6）",
  "c4_html": "755.2 agg（code 695.4；采样 209.5）",
  "c8_html": "",
  "prefill_html": "5,494（8K；采样 5383）",
  "ttft_html": "64.3ms"
 },
 "setups": [
  {
   "id": "main",
   "sparks": 1,
   "tp": 1,
   "hardware": "thor",
   "engine": "pico",
   "engine_label_html": "pico-thor-qwen4 v0.10.0（C++ 单二进制）",
   "setup_html": " · NVFP4 44G + DFlash2-Agent 754MB · 4×262K · fp8 KV · 1×Thor",
   "detail_html": "77.32 Jetson AGX Thor（sm_110a, 122 GiB）· bench3 贪心单流 399.0 tok/s（code 418.9；采样 136.6）· C4 755.2 agg（code 695.4；采样 209.5）· prefill8K 5494 · TTFT128 64.3ms · TTFT8192 1493.5ms · chat 口径 code_1x 196.1 · 启动 ~10–20s · MemAvailable ≈29.9 GiB · 2026-12-19",
   "date": null,
   "headline": {
    "value": 399.0,
    "text": "399.0",
    "unit": "tok/s"
   }
  }
 ]
}
];
