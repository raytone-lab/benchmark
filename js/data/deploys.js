/* 部署提示词注册表 + 懒加载器（部署模型 按钮）
   ─ 扩展方式：为 recipes.js 里的配方 id 新建 js/data/deploys/<id>.js
     （结构见任一现有文件：updated + prompt/prompt_en/prompt_ja，技术记号逐字保留），
     再把 id 加进下面的 INDEX 一行即可。正文只在用户点开按钮时才加载，
     站点初始体积不随配方数增长。
   ─ 弹窗行为：en/ja 优先显示对应译文，缺失回退中文原文（app.js 处理）。 */
window.RZ_DEPLOY = window.RZ_DEPLOY || {};
window.RZ_DEPLOY_INDEX = [
  "qwen4-35b-a3b-aldrise",
  "qwen4-35b-a3b",
  "nemotron-3.5-lightning",
  "minicpm5-2b-nvfp4",
  "muse-glimmer-30b",
  "minicpm5-2b-q4-k-m",
  "flint",
  "inkling-2-mini",
  "qwen3.8-27b",
  "minicpm5-2b-q8-0",
  "gemma-4-26b-a4b",
  "qwen3.8-flash-next",
  "deepseek-v4.1-flash-1017-tp2",
  "deepseek-v4.1-flash-1017-tp3",
  "deepseek-v4.1-flash-1017-youngai",
  "qwen3.6-35b-a3b",
  "glm-5.3-flash",
  "glm-5.3-flash-tp1",
  "lfm2.5-24b",
  "minicpm5-2b",
  "gpt-oss-120b",
  "qwen3.5-122b",
  "qwen3.5-4b",
  "nemotron-3.5-bolt",
  "pp-ocrv6",
  "decision-3.0",
  "nemotron-3-diarization",
  "bge-m3",
  "qwen3-embedding",
  "bge-reranker-v2-m3",
  "campp",
  "embeddinggemma-2",
  "qwen3-forcedaligner",
  "sensevoice-small",
  "qwen3-asr",
  "zh-clip",
  "whisper-lv3-turbo",
  "confucius4-r2t2",
  "blip",
  "pp-doclayoutv3",
  "kokoro-82m-zh",
  "sophon-rt-4b-flash",
  "sophon-rt-32b",
  "indextts-2.5",
  "unlimited-ocr",
  "unlimited-ocr-2",
  "qwen3-tts-0.6b",
  "funasr-zh-stack",
  "qwen3-tts-12hz-1.7b",
  "z-image-turbo",
  "qwen-image-21-turbo",
  "minimax-h3-image",
  "ace-step1-5",
  "ace-music-v1-flash",
  "minimax-h3",
  "yue2-3b",
  "moss-image",
  "medgemma-2-26b-a4b",
  "nemochonk-nano-95b-a7b",
  "deepseek-v4.1-flash-1214-mia155",
  "muse-glimmer-15-30b",
  "qwen4-35b-a3b-thor-pico"
];
(function () {
  var BASE = (function () {
    var s = document.currentScript;
    return s && s.src ? s.src.replace(/[^/]*$/, "deploys/") : "js/data/deploys/";
  })();
  var loading = {};
  function flush(id, ok) {
    var q = loading[id] || [];
    delete loading[id];
    q.forEach(function (c) { c(ok); });
  }
  /* ensureDeployData(id, cb(ok))：正文在则直接回调；不在则注入 <script> 拉取（file:// 下同样可用） */
  window.ensureDeployData = function (id, cb) {
    if (window.RZ_DEPLOY[id]) { cb(true); return; }
    if (!window.RZ_DEPLOY_INDEX || window.RZ_DEPLOY_INDEX.indexOf(id) < 0) { cb(false); return; }
    if (loading[id]) { loading[id].push(cb); return; }
    loading[id] = [cb];
    var s = document.createElement("script");
    s.src = BASE + id + ".js?v=20261226r2";
    s.onload = function () { flush(id, !!window.RZ_DEPLOY[id]); };
    s.onerror = function () { flush(id, false); };
    document.head.appendChild(s);
  };
})();
