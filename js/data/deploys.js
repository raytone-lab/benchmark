/* 部署提示词注册表 + 懒加载器（部署模型 按钮）
   ─ 扩展方式：为 recipes.js 里的配方 id 新建 js/data/deploys/<id>.js
     （结构见任一现有文件：updated + prompt/prompt_en/prompt_ja，技术记号逐字保留），
     再把 id 加进下面的 INDEX 一行即可。正文只在用户点开按钮时才加载，
     站点初始体积不随配方数增长。
   ─ 弹窗行为：en/ja 优先显示对应译文，缺失回退中文原文（app.js 处理）。 */
window.RZ_DEPLOY = window.RZ_DEPLOY || {};
window.RZ_DEPLOY_INDEX = [
  "nemochonk-nano-95b-a7b",
  "deepseek-v4.1-flash-1214-mia155",
  "qwen4-35b-a3b",
  "qwen4-35b-a3b-thor-pico",
  "qwen4-35b-a3b-aldrise"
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
    s.src = BASE + id + ".js?v=20261224r1";
    s.onload = function () { flush(id, !!window.RZ_DEPLOY[id]); };
    s.onerror = function () { flush(id, false); };
    document.head.appendChild(s);
  };
})();
