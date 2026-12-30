/* Native static benchmark explorer. Data contracts: window.RZ_DATA; URL filters; #r-<recipe-id> deep links.
   Motion runtime: oil-ui. Adapted Lucian #008 copy, #031 listbox, #039 sliding tabs
   and #273 detail panel transitions. Video Shotcraft informs the data landscape.
   Inline icons: Lucide (ISC). License notices: ../THIRD_PARTY_NOTICES.md. */
(function () {
  "use strict";

  var DATA = window.RZ_DATA;
  var mounted = [];                // 已挂载的版块实例；SPA 路由切走再切回时，对新根元素重新 mount

  /* motion-kit.js 没加载时的退路：界面照常可用，只是不动 */
  function settled() { return Promise.resolve(null); }
  var M = window.RZ_MOTION || {
    reduced: function () { return true; }, feel: {}, play: settled,
    enter: function (el) { el.hidden = false; return settled(); },
    exit: function (el) { el.hidden = true; return settled(); },
    stagger: function (els) { Array.prototype.forEach.call(els, function (el) { el.hidden = false; }); return Promise.all([]); },
    measure: function () { return null; }, flip: settled, morphClip: settled,
    countTo: function (el, from, to, o) { el.textContent = (o && o.format ? o.format : function (v) { return Math.round(v).toLocaleString(); })(to); return settled(); }
  };

  window.addEventListener("hashchange", function () {   // #r-<id> 只由页面上第一个还在文档里的版块响应
    var live = mounted.filter(function (m) { return document.contains(m.root); });
    mounted = live;                // 顺手清掉已被路由卸载的实例
    if (live.length) live[0].onHash();
  });

  function mount(root) {           // 把版块挂到 .rz 根元素上；同一元素重复调用只重绘
    if (!root || !DATA || !DATA.meta || !Array.isArray(DATA.recipes)) return null;
    if (root.rzInstance) { root.rzInstance.render(); return root.rzInstance; }

    var meta = DATA.meta;
    var RECIPES = DATA.recipes;
    var CARDS = DATA.cards || {};
    var MODE = root.getAttribute("data-rz-mode") || "public";
    var MAX = Number(meta.meter_max) || 160;       // 解码榜速度条的满刻度（tok/s）
    var TASKS = meta.tasks || {};
    var ENGINES = meta.engines || {};
    var HW = meta.hardware || {};
    var BOARDS = ["decode", "all"];
    var FACETS = [["hw", "运行硬件"]];
    var REDUCE = M.reduced();                      // 开了「减少动态效果」：所有状态直接到位
    var narrow = window.matchMedia ? window.matchMedia("(max-width: 767px)") : { matches: false };   // 窄屏不提供表格视图
    var FASTEST = RECIPES.reduce(function (best, r) {   // 全榜解码最快的一条：榜单里唯一用金色标出的那条
      var v = r.setups.reduce(function (m, s) { return Math.max(m, isToks(s.headline.unit) ? s.headline.value : 0); }, 0);
      return v > best.v ? { v: v, id: r.id } : best;
    }, { v: -1, id: "" }).id;

    var byId = new Map();
    RECIPES.forEach(function (r) { byId.set(r.id, r); });

    var state = { tab: "all", hw: "", engine: "", task: "", q: "", view: "cards" };
    var picked = {};                 // 配方 id → 选中的配置档位（多档位的配方，如双机 / 三机）
    var stack = [];                  // 详情对话框里的浏览栈：[{ id, setup, full }]，返回即出栈
    var opener = null;               // 打开详情前聚焦的元素，关闭后还回去
    var searchTimer = 0;
    var toastTimer = 0;
    var copiedTimer = 0;
    var optsCache = {};
    var cardPool = {};               // 配方 id → 卡片节点；复用节点，筛选后留下的卡片才能滑到新位
    var prevTaskTab = null;          // 上一次选中的任务标签：下划线从它那里滑过来
    var detailTab = 'config';
    var detailMotion = 0;            // 内容切换版本，避免被打断的动画收尾影响新面板
    var engineActive = 0, engineTyped = '', engineTypeTimer = 0;
    var searchChoices = [], searchActive = -1, searchComposing = false;
    var closing = false;             // 对话框正在收回：这段时间里再点一律忽略

    var dlg = root.querySelector("[data-rz-dlg]");
    var dlgBody = root.querySelector("[data-rz-dlg-body]");
    var dlgActions = root.querySelector("[data-rz-dlg-actions]");
    var dlgKicker = root.querySelector("[data-rz-dlg-kicker]");
    var statusEl = root.querySelector("[data-rz-status]");
    if (!dlg || !dlgBody) return null;

    /* ------------------------------------------------------------ 小工具 */
    var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
    }
    function txt(h) {               // HTML → 纯文本（标签换成空格，空白合并）
      return String(h || "").replace(/<br\s*\/?>|<\/(?:p|li|div|h[1-6]|tr|blockquote|pre)>/gi, " ")
        .replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    }
    function isSeconds(u) { return /^\s*s/i.test(String(u || "")); }
    function isToks(u) { return /tok\/s/i.test(String(u || "")); }
    function lowerBetter(s) { return !isToks(s.headline.unit); }   // tok/s 越高越好；ms / s / s/句 越低越好
    function value(s) { return s.headline.value * (isSeconds(s.headline.unit) ? 1000 : 1); }   // 时延统一成 ms 再排序
    function $(sel) { return root.querySelector(sel); }
    function $all(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }
    function pad(n) { return n < 10 ? "0" + n : String(n); }

    var ICON = {
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      searchx: '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
      right: '<path d="m9 18 6-6-6-6"/>',
      left: '<path d="m15 18-6-6 6-6"/>',
      copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
      sliders: '<path d="M21 4h-7m-4 0H3m18 8h-9m-4 0H3m18 8h-3m-4 0H3M14 2v4m-6 4v4m10 4v4"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
      cpu: '<rect x="4" y="4" width="16" height="16" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m16-6h3m-3 6h3"/>',
      text: '<path d="m4 17 6-5-6-5m9 10h7"/>',
      scan: '<path d="M4 8V4h4m8 0h4v4M4 16v4h4m8 0h4v-4M8 9h8m-8 3h8m-8 3h4"/>',
      layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
      audio: '<path d="M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"/>',
      eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
      volume: '<path d="m11 5-6 4H2v6h3l6 4V5Zm5 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
      image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
      video: '<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
      table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>'
    };
    function icon(name, size, stroke) {   // 线宽按尺寸走：≤14px 用 1.5，16–20px 用 1.8
      var s = size || 16;
      return '<svg class="rz-i" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' +
        (stroke || (s <= 14 ? 1.5 : 1.8)) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + "</svg>";
    }


    // Real model marks, or the verified publisher/family mark where no compact model mark exists.
    // Sources and the exact family mapping are recorded in assets/model-logos/SOURCES.md.
    var MODEL_LOGOS = [
      [/^nemotron/i, 'nvidia-color.svg', 'Nemotron · NVIDIA'],
      [/^nemochonk/i, 'nemochonk.png', 'NemoChonk · Mistral AI'],
      [/^medgemma/i, 'medgemma.png', 'MedGemma · Google'],
      [/^minicpm/i, 'openbmb.png', 'MiniCPM · OpenBMB'],
      [/^muse/i, 'meta-color.svg', 'Muse · Meta'],
      [/^flint/i, 'flint.png', 'Flint · Recursive'],
      [/^inkling/i, 'thinkingmachines.png', 'Inkling · Thinking Machines Lab'],
      [/^qwen/i, 'qwen-color.svg', 'Qwen'],
      [/^z-image/i, 'alibaba-color.svg', 'Z-Image · Alibaba Tongyi Lab'],
      [/^(gemma|embeddinggemma)/i, 'gemma-color.svg', 'Gemma · Google'],
      [/^deepseek/i, 'deepseek-color.svg', 'DeepSeek'],
      [/^glm/i, 'zai.svg', 'GLM · Z.ai'],
      [/^lfm/i, 'liquid.svg', 'LFM · Liquid AI'],
      [/^(gpt-oss|whisper)/i, 'openai.svg', 'OpenAI'],
      [/^pp-/i, 'paddle.svg', 'PaddlePaddle'],
      [/^decision/i, 'vllm-color.svg', 'Decision · vLLM Semantic Router'],
      [/^bge/i, 'baai.svg', 'BGE · BAAI'],
      [/^(campp|funasr)/i, 'modelscope-color.svg', 'ModelScope · FunASR / 3D-Speaker'],
      [/^sensevoice/i, 'alibaba-color.svg', 'SenseVoice · Alibaba Tongyi Lab'],
      [/^zh-clip/i, 'alibaba-color.svg', 'Chinese-CLIP · Alibaba DAMO Academy'],
      [/^confucius/i, 'youdao.png', 'Confucius · NetEase Youdao'],
      [/^blip/i, 'salesforce.png', 'BLIP · Salesforce Research'],
      [/^kokoro/i, 'kokoro.png', 'Kokoro · hexgrad'],
      [/^sophon/i, 'sophon.jpg', 'Sophon · Adventists AI'],
      [/^indextts/i, 'bilibiliindex.svg', 'IndexTTS · Index Team'],
      [/^unlimited/i, 'baidu-color.svg', 'Unlimited-OCR · Baidu'],
      [/^yue2/i, 'yue-mark.svg', 'YuE2 · m-a-p'],
      [/^ace/i, 'ace-step.png', 'ACE-Step'],
      [/^moss/i, 'openmoss.svg', 'MOSS · OpenMOSS'],
      [/^minimax/i, 'minimax-color.svg', 'MiniMax']
    ];
    function logoHTML(r, eager) {
      var key = r.id || r.name || '', mark = MODEL_LOGOS.find(function (x) { return x[0].test(key); });
      if (!mark) return '<span class="rz-model-logo rz-model-logo--text" aria-hidden="true">' + esc((r.name || key).slice(0, 2)) + '</span>';
      return '<span class="rz-model-logo' + (/\.(png|jpe?g)$/i.test(mark[1]) ? ' rz-model-logo--raster' : '') + (mark[1] === 'sophon.jpg' ? ' rz-model-logo--sophon' : '') + (mark[1] === 'ace-step.png' ? ' rz-model-logo--invert' : '') + '" title="' + esc(mark[2]) + '" aria-hidden="true"><img src="assets/model-logos/' + mark[1] + '" alt="" width="32" height="32" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"></span>';
    }

    function hwUnit(key) { return key === "thor" ? ((HW.thor && HW.thor.unit) || "AGX Thor") : (((HW[key] && HW[key].unit)) || (HW.spark && HW.spark.unit) || "Spark"); }
    function tagHW(s) { return s.hardware === "thor" ? "1× " + hwUnit("thor") : s.sparks + "× " + hwUnit(s.hardware); }
    function hwName(s) {             // 「2 台 DGX Spark」「RTX Spark」「Jetson AGX Thor」
      if (s.hardware === "thor") return (HW.thor && HW.thor.label) || "Jetson AGX Thor";
      var label = (HW[s.hardware] && HW[s.hardware].label) || (HW.spark && HW.spark.label) || "DGX Spark";
      return s.sparks > 1 ? s.sparks + " 台 " + label : label;
    }
    function hwCopyName(s, lang) {    // 复制配置用：英文界面不出现「台」
      if (lang !== 'en') return hwName(s);
      if (s.hardware === "thor") return (HW.thor && HW.thor.label) || "Jetson AGX Thor";
      var label = (HW[s.hardware] && HW[s.hardware].label) || (HW.spark && HW.spark.label) || "DGX Spark";
      return s.sparks > 1 ? s.sparks + "× " + label : label;
    }
    function hwKey(s) { return "m" + (s.hardware === "thor" ? 1 : s.sparks); }   // 机型不分列：按台数归组（单机/双机/三机）
    function hwLabel(k) { var n = parseInt(k.slice(1), 10); return { 1: "单机", 2: "双机", 3: "三机" }[n] || (n + " 机"); }
    function meterHTML(s) {          // 速度条：全榜共用一条刻度 0–MAX，读屏念数值与刻度
      var pct = Math.max(0, Math.min(100, s.headline.value / MAX * 100));
      return '<div class="rz-meter" role="img" aria-label="' + esc(s.headline.text + " " + s.headline.unit + "，刻度 0–" + MAX + " " + s.headline.unit) +
        '"><span style="--v:' + (pct / 100).toFixed(4) + '"></span></div>';
    }
    function markWarn(scope) {       // 把正文里的 ⚠ 换成图标（不用正则切 HTML）；字符本身留给读屏与复制
      var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT), hits = [], n;
      while ((n = walker.nextNode())) {
        if (n.nodeValue.indexOf("⚠") >= 0) hits.push(n);
      }
      hits.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split("⚠").forEach(function (part, i) {
          if (i) frag.appendChild(el("span", "rz-warn", null)).innerHTML = icon("warn", 14) + '<span class="rz-visually-hidden">' + (window.RZ_I18N && RZ_I18N.lang !== 'zh' ? esc(RZ_I18N.t('注意')) : '注意') + ' </span>';
          if (part) frag.appendChild(document.createTextNode(part));
        });
        node.parentNode.replaceChild(frag, node);
      });
    }

    /* ------------------------------------------------------------ 筛选 */
    var hay = {};
    function haystack(r) {
      if (!hay[r.id]) {
        hay[r.id] = [r.name, r.variant, r.sub, r.id, TASKS[r.task]].concat(r.setups.map(function (s) {
          return [s.engine_label_html, s.setup_html, s.detail_html, ENGINES[s.engine]].map(txt).join(" ");
        })).join(" ").toLowerCase();
      }
      return hay[r.id];
    }
    function setupOk(s, f) {         // 机型 + 引擎作用在配置档位上（同一配方的双机 / 三机档可各有引擎）
      if (f.hw && hwKey(s) !== f.hw) return false;
      return !f.engine || s.engine === f.engine;
    }
    function setupCount(r, f) {    // 计数一律按配置档位：同一配方的双机 / 三机档各算一组
      return r.setups.filter(function (s) { return setupOk(s, f); }).length;
    }
    function recipeOk(r, f) {
      if (f.task && r.task !== f.task) return false;
      if (f.q) {
        var h = haystack(r), words = f.q.toLowerCase().split(/\s+/), i;
        for (i = 0; i < words.length; i++) if (words[i] && h.indexOf(words[i]) < 0) return false;
      }
      return r.setups.some(function (s) { return setupOk(s, f); });
    }
    function activeSetup(r, f) {     // 当前生效的档位：点选过的优先，其次第一个过筛选的
      var s = picked[r.id] ? r.setups.find(function (x) { return x.id === picked[r.id] && setupOk(x, f); }) : null;
      return s || r.setups.find(function (x) { return setupOk(x, f); }) || r.setups[0];
    }
    function poolFor(tab) { return tab === "decode" ? RECIPES.filter(function (r) { return r.board === "decode"; }) : RECIPES; }
    function boardOf(task) {           // 任务行即导航：文本生成→解码榜，其余任务→全部（按任务分组的总览）
      return task === "llm" ? "decode" : "all";
    }
    function setTask(t) {
      state.task = t;
      state.tab = boardOf(t);
    }
    function optsFor(tab) {          // 这张榜上出现过的筛选项（台数键 mN 升序；引擎按元信息顺序）
      if (!optsCache[tab]) {
        var hw = {}, en = {}, tk = {};
        poolFor(tab).forEach(function (r) {
          tk[r.task] = 1;
          r.setups.forEach(function (s) { hw[hwKey(s)] = 1; en[s.engine] = 1; });
        });
        optsCache[tab] = {
          hw: Object.keys(hw).sort(function (a, b) { return Number(a.slice(1)) - Number(b.slice(1)); }),
          engine: Object.keys(ENGINES).filter(function (k) { return en[k]; }),
          task: Object.keys(TASKS).filter(function (k) { return tk[k]; })
        };
      }
      return optsCache[tab];
    }
    function facetCounts(pool, f, facet) {   // 分面计数：只看「其他筛选」，不含本维度的选中项
      var g = Object.assign({}, f);
      g[facet] = "";
      var n = { all: 0 };
      pool.forEach(function (r) {
        if (!recipeOk(r, g)) return;
        var setups = r.setups.filter(function (s) { return setupOk(s, g); });
        n.all += setups.length;
        if (facet === "task") n[r.task] = (n[r.task] || 0) + setups.length;
        else setups.map(facet === "hw" ? hwKey : function (s) { return s.engine; })
          .forEach(function (k) { n[k] = (n[k] || 0) + 1; });
      });
      return n;
    }
    function clearFilters() {         // 任务行是导航不是筛选：只清机型 / 引擎 / 搜索
      clearTimeout(searchTimer);
      state.hw = state.engine = state.q = "";
      var input = $("[data-rz-q]");
      if (input) input.value = "";
    }

    /* ------------------------------------------------------------ URL */
    function readURL() {
      var p;
      try { p = new URLSearchParams(location.search); } catch (e) { return; }
      var tab = p.get("tab"), f = p.get("for") || "", task = p.get("task") || "";
      state.task = TASKS[task] ? task : (tab === "decode" ? "llm" : "");   // 兼容旧 ?tab=decode 链接；默认＝全部
      state.tab = boardOf(state.task);
      state.hw = /^m\d+$/.test(f) ? f : /^spark:\d+$/.test(f) ? "m" + f.slice(6) : f === "thor" ? "m1" : "";   // 新键 mN；兼容旧 spark:N / thor 链接
      state.engine = ENGINES[p.get("engine")] ? p.get("engine") : "";
      state.q = (p.get("q") || "").trim().slice(0, 60);
      state.view = p.get("view") === "table" ? "table" : "cards";
    }
    function sync() {                // 状态写回 URL（替换当前历史项；file:// 下个别浏览器不允许，忽略）
      var p = new URLSearchParams(), base;
      if (state.task) p.set("task", state.task);
      if (state.hw) p.set("for", state.hw);
      if (state.engine) p.set("engine", state.engine);
      if (state.q) p.set("q", state.q);
      if (state.view !== "cards") p.set("view", state.view);
      if (window.RZ_I18N && RZ_I18N.lang !== "zh") p.set("lang", RZ_I18N.lang);
      base = location.pathname + (p.toString() ? "?" + p.toString() : "");
      try { history.replaceState(null, "", base + location.hash); } catch (e) { /* 忽略 */ }
    }
    function setHash(id) {
      if (location.hash === "#r-" + id) return;
      try { location.hash = "r-" + id; } catch (e) { /* 忽略 */ }
    }
    function clearHash() {
      if (!location.hash) return;
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* 忽略 */ }
    }
    function linkFor(id) { return location.href.split("#")[0] + "#r-" + id; }
    function revealTask() {          // ?task= 直达时把该任务分组顶到吸顶栏下方
      if (!state.task || location.hash) return;
      var el = document.getElementById("rz-g-" + state.tab + "-" + state.task) || document.getElementById("recipes");
      if (!el) return;
      var bar = document.querySelector(".rz-bar");
      var off = (bar ? bar.getBoundingClientRect().height : 64) + 16;
      window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + (window.pageYOffset || 0) - off));
    }
    function scheduleReveal() {      // 卡片入场会改变布局：字体就绪后再校一次；用户一动就停手
      var cancelled = false, cancel = function () { cancelled = true; };
      window.addEventListener("wheel", cancel, { once: true, passive: true });
      window.addEventListener("touchstart", cancel, { once: true, passive: true });
      window.addEventListener("keydown", cancel, { once: true });
      var run = function () { if (!cancelled) revealTask(); };
      requestAnimationFrame(function () { requestAnimationFrame(run); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(run, 60); });
      setTimeout(run, 320);
      setTimeout(run, 900);
    }

    /* ------------------------------------------------------------ 片段 */
    function hasMeter(s) { return isToks(s.headline.unit); }
    var GEN_TASKS = { image: 1, music: 1, video: 1 };
    function metricLabel(r, s) {
      if (r && GEN_TASKS[r.task]) return "单流生成耗时";
      return hasMeter(s) ? "单流解码速度" : "单流处理时延";
    }
    function captionOf(r, s) { return (s && s.headline.caption) || r.caption || ""; }
    function noteOf(s) { return lowerBetter(s) ? "越低越好" : "越高越好"; }
    function scaleNote(s) { return hasMeter(s) ? " · 速度条刻度 0–" + MAX + " tok/s" : ""; }
    function figHTML(r, s, o) {      // o.count＝数字从旧值滚到新值；o.full＝说明文字不截断
      var cap = captionOf(r, s);
      if (o.simple) cap = '';   // 卡片副标题不再显示口径说明（只在详情里区别）
      var ttft = r.index && r.index.ttft_html ? String(r.index.ttft_html).trim() : '';
      if (ttft === '—') ttft = '';
      var nm = r.index && r.index.c1nm_html ? String(r.index.c1nm_html).trim() : '';   // 无MTP（关草稿/投机关）时的最优单流 tok/s，仅有实测/口径数据时填
      var capTitle = esc((cap ? cap + ' · ' : '') + (nm ? '无MTP单流 ' + nm + ' · ' : '') + (ttft ? 'TTFT:' + ttft : ''));
      return '<p class="rz-num"><span class="rz-num__v"' + (o.count ? " data-rz-count" : "") + ">" + esc(s.headline.text) + '</span><span class="rz-num__u">' +
        esc(s.headline.unit) + "</span></p>" + (!o.simple && hasMeter(s) ? meterHTML(s) : "") +
        (cap || nm || ttft ? '<p class="rz-cap"' + (o.full ? "" : ' title="' + capTitle + '"') + '>' +
          (cap ? '<span class="rz-cap__txt">' + esc(cap) + '</span>' : '') +
          (nm ? '<span class="rz-cap__nm">' + (cap ? '· ' : '') + '无MTP单流 ' + esc(nm) + '</span>' : '') +
          (ttft ? '<span class="rz-cap__ttft">' + ((cap || nm) ? '· ' : '') + 'TTFT:' + esc(ttft) + '</span>' : '') + "</p>" : "");
    }
    function metaHTML(r, s, rank) {  // 机型 · 引擎（· 几种配置）：一行安静的说明，不贴药丸
      return '<p class="rz-card__meta"><span>' + esc(tagHW(s)) + "</span>" +
        (ENGINES[s.engine] ? '<span class="rz-dot" aria-hidden="true">·</span><b>' + esc(ENGINES[s.engine]) + "</b>" : "") +
        (r.setups.length > 1 ? '<span class="rz-dot" aria-hidden="true">·</span><span>' + r.setups.length + " 种配置</span>" : "") +
        (rank ? '<span class="rz-card__rank">' + pad(rank) + "</span>" : "") + "</p>";
    }
    function cfgHTML(s, cls) {       // 最佳记录配置：<b>引擎</b> + 配置 + 换行明细（均为构建期净化的 HTML）
      return '<p class="' + cls + '"><b>' + (s.engine_label_html || "") + "</b>" + (s.setup_html || "") +
        (s.detail_html ? "<br>" + s.detail_html.replace(/href="#board-small"/g, 'href="#recipes"') : "") + "</p>";
    }
    function hasDeploy(id) { return !!(window.RZ_DEPLOY_INDEX && window.RZ_DEPLOY_INDEX.indexOf(id) >= 0); }
    function displayName(r) {
      return esc(r.name) + (r.variant ? '<span class="rz-card__variant"> · ' + esc(r.variant) + "</span>" : "");
    }
    function dateOf(r, s) { return s.date || r.date || ""; }

    function sortItems(items, board) {   // 「全部」视图先按任务分块；块内按各自口径取最优（tok/s 从高到低，时延从低到高）
      var order = Object.keys(TASKS);
      items.sort(function (a, b) {
        if (board !== "decode") {
          var ta = order.indexOf(a.r.task), tb = order.indexOf(b.r.task);
          if (ta !== tb) return ta - tb;
        }
        var d = value(a.s) - value(b.s);
        if (d) return lowerBetter(a.s) ? d : -d;
        return a.r.name.localeCompare(b.r.name, "zh");
      });
      return items;
    }

    /* ------------------------------------------------------------ 卡片视图 */
    function cardHTML(r, s, rank, best) {
      return '<div class="rz-card__surface"><div class="rz-card__head">' + logoHTML(r) +
        '<span class="rz-card__rank" aria-label="组内第 ' + rank + ' 名">' + pad(rank) + '</span>' +
        '<h4 class="rz-card__name"><button type="button" data-rz-open="' + esc(r.id) + '" aria-haspopup="dialog" aria-label="查看 ' + esc(r.name) + ' 的实测详情"' + (r.sub || r.variant ? ' aria-describedby="rz-card-sub-' + esc(r.id) + '"' : '') + '>' + esc(r.name) + '</button></h4>' +
        '<p class="rz-card__sub" id="rz-card-sub-' + esc(r.id) + '" title="' + esc(r.sub || r.variant || '') + '">' + esc(r.sub || r.variant || '') + '</p></div>' +
        '<div class="rz-card__fig"><div class="rz-card__metric-label"><span>' + metricLabel(r, s) + '</span>' +
        (best ? '<span class="rz-best-label">本榜最快</span>' : '') + '</div>' + figHTML(r, s, {simple:true}) + '</div>' +
        '<dl class="rz-card__facts"><div><dt>运行硬件</dt><dd title="' + esc(hwName(s)) + '">' + esc(tagHW(s)) + '</dd></div><div><dt>推理引擎</dt><dd>' + esc(ENGINES[s.engine] || s.engine) + '</dd></div></dl>' +
        '<div class="rz-card__foot"><time datetime="' + esc(dateOf(r, s)) + '">' + esc(dateOf(r, s) || '实测记录') + '</time>' +
        (hasDeploy(r.id) ? '<button type="button" class="rz-deploy" data-rz-deploy="' + esc(r.id) + '" aria-haspopup="dialog">部署模型</button>' : '') +
        '<button type="button" class="rz-detailbtn" data-rz-open="' + esc(r.id) + '" aria-haspopup="dialog">查看详情</button></div></div>';
    }
    function cardEl(it, ctx) {        // 复用建过的卡片节点：档位和名次没变就不重绘内部
      var c = cardPool[it.r.id], sig = it.s.id + "|" + ctx.rank + "|" + (ctx.best ? 1 : 0);
      if (!c) {
        c = el("article", "rz-card");
        c.setAttribute("data-rz-key", it.r.id);
        cardPool[it.r.id] = c;
      }
      if (c.rzSig !== sig) {
        c.innerHTML = cardHTML(it.r, it.s, ctx.rank, ctx.best);
        c.rzSig = sig;
        c.setAttribute("data-rz-open", it.r.id);
        if (ctx.best) c.setAttribute("data-best", ""); else c.removeAttribute("data-best");
      }
      return c;
    }
    function groupsHTML(items, firsts, moves) {   // items 已排序：同一任务的条目连在一起
      var frag = document.createDocumentFragment(), groups = [], last = null;
      items.forEach(function (it) {
        if (!last || last.task !== it.r.task) { last = { task: it.r.task, s0: it.s, items: [] }; groups.push(last); }
        last.items.push(it);
      });
      groups.forEach(function (grp) {
        var single = groups.length === 1 && state.tab === "decode", id = "rz-g-" + state.tab + "-" + grp.task;
        var nCfg = grp.items.reduce(function (n, it) { return n + setupCount(it.r, state); }, 0);
        var g = el("section", "rz-group");
        g.setAttribute("aria-labelledby", id);
        g.innerHTML = '<div class="rz-group__head"><h3 class="rz-h3" id="' + id + '">' + (single ? esc(TASKS[grp.task]) + " · 解码" : esc(TASKS[grp.task])) + "</h3>" +
          '<span class="rz-group__n">' + nCfg + " 组配置</span>" +
          '<span class="rz-group__note">' + noteOf(grp.s0) + scaleNote(grp.s0) + "</span></div>";
        var grid = el("div", "rz-grid");
        grp.items.forEach(function (x, k) {
          var card = cardEl(x, { rank: k + 1, best: x.r.id === FASTEST });
          grid.appendChild(card);
          moves.push({ card: card, first: firsts ? firsts.get(x.r.id) : null });
        });
        g.appendChild(grid);
        frag.appendChild(g);
      });
      return frag;
    }
    function measureCards(panel) {    // 改布局之前先量一遍：留下的卡片才知道该从哪里滑过来
      var map = new Map();
      if (REDUCE) return null;
      Array.prototype.forEach.call(panel.querySelectorAll("[data-rz-key]"), function (c) { map.set(c.getAttribute("data-rz-key"), M.measure(c)); });
      return map;
    }
    function playCards(moves) {       // 留下的滑到新位（FLIP），新加入的上移淡入；被筛掉的直接消失
      var fresh = [];
      moves.forEach(function (m) {
        if (m.first && m.first.w) M.flip(m.card, m.first, { feel: "glide" });
        else fresh.push(m.card);
      });
      if (fresh.length) M.stagger(fresh, { gap: 40, maxTotal: 600, distance: 8, scale: 0.98, feel: "glide" });
    }

    /* ------------------------------------------------------------ 表格视图 */
    function tableHTML(items) {
      var single = state.tab === "decode", counts = {}, last = null, rank = 0;
      items.forEach(function (it) { counts[it.r.task] = (counts[it.r.task] || 0) + setupCount(it.r, state); });
      var head = '<thead><tr><th scope="col" class="rz-td-rank">#</th><th scope="col">模型</th><th scope="col">机型 / 引擎</th>' +
        '<th scope="col" class="rz-num-col"' + (single ? ' aria-sort="descending"' : "") + '>最优单流</th><th scope="col">最佳记录配置</th><th scope="col">日期</th></tr></thead>';
      var rows = items.map(function (it) {
        var r = it.r, s = it.s, out = "";
        if (!single && r.task !== last) {     // 「全部」视图：每个任务一块，块头写配置数与口径
          out += '<tr class="rz-tr-group"><th scope="colgroup" colspan="6">' + esc(TASKS[r.task]) + '<span class="rz-group__n">' + counts[r.task] + " 组配置</span>" +
            '<span class="rz-group__note">' + noteOf(s) + scaleNote(s) + "</span></th></tr>";
          last = r.task;
          rank = 0;
        }
        rank++;
        return out + '<tr data-rz-id="' + esc(r.id) + '"><td class="rz-td-rank">' + pad(rank) + "</td>" +
          '<th scope="row"><div class="rz-table-model">' + logoHTML(r) + '<button type="button" class="rz-namebtn" data-rz-open="' + esc(r.id) + '" aria-haspopup="dialog">' + displayName(r) +
          (r.sub ? "<small>" + esc(r.sub) + "</small>" : "") + "</button></div></th>" +
          '<td class="rz-td-tags"><span>' + esc(tagHW(s)) + "</span>" + (ENGINES[s.engine] ? "<span>" + esc(ENGINES[s.engine]) + "</span>" : "") + "</td>" +
          '<td class="rz-td-val"><span class="rz-num__v">' + esc(s.headline.text) + "</span><small>" + esc(s.headline.unit) + "</small>" + (hasMeter(s) ? meterHTML(s) : "") + "</td>" +
          '<td class="rz-td-cfg" title="' + esc(txt((s.engine_label_html || '') + (s.setup_html || '') + ' ' + (s.detail_html || ''))) + '">' + cfgHTML(s, "rz-cfg") + "</td>" +
          '<td class="rz-td-date"><time datetime="' + esc(dateOf(r, s)) + '">' + esc(dateOf(r, s)) + "</time></td></tr>";
      }).join("");
      return '<div class="rz-tw" tabindex="0" role="region" aria-label="实测榜表格"><table class="rz-table"><colgroup><col class="rz-col-rank"><col class="rz-col-name"><col class="rz-col-tags"><col class="rz-col-value"><col><col class="rz-col-date"></colgroup>' + head + "<tbody>" + rows + "</tbody></table></div>";
    }

    function emptyHTML() {            // 空状态四件套：图标 + 标题 + 说明 + 可操作的出口
      return '<div class="rz-empty">' + icon("searchx", 48, 1.5).replace('class="rz-i"', 'class="rz-i rz-empty__icon"') +
        '<p class="rz-empty__title">没有符合条件的配置</p><p class="rz-empty__text">调整硬件、引擎或搜索词，查看其他实测结果。</p>' +
        '<button type="button" class="rz-btn rz-btn--ink" data-rz-clear>清除筛选</button></div>';
    }

    /* ------------------------------------------------------------ 筛选栏 */
    function chipHTML(facet, val, label, n, on) {
      return '<button type="button" class="rz-f" data-rz-f="' + facet + '" data-rz-v="' + esc(val) + '" aria-pressed="' + (on ? "true" : "false") + '"' +
        (n ? "" : ' aria-disabled="true"') + ">" + label + '<span class="rz-f__n">' + n + "</span></button>";
    }
    function xChip(attrs, text) {     // 已生效筛选的可去掉标记
      return '<button type="button" class="rz-x" ' + attrs + ' aria-label="去掉筛选：' + esc(text) + '">' + icon("x", 14) + '<span class="rz-x__t">' + esc(text) + "</span></button>";
    }
    function activeHTML() {
      var out = "";
      if (state.hw) out += xChip('data-rz-f="hw" data-rz-v=""', hwLabel(state.hw));
      if (state.engine) out += xChip('data-rz-f="engine" data-rz-v=""', ENGINES[state.engine] || state.engine);
      if (state.q) out += xChip('data-rz-qclear', state.q);
      return out;
    }
    function shellHTML() {
      var tasks = [''].concat(optsFor('all').task);
      var taskIcons = {llm:'text', ocr:'scan', embed:'layers', voice:'audio', vision:'eye', asr:'mic', tts:'volume', image:'image', music:'audio', video:'video'};
      var tabs = '<div class="rz-tabs" role="group" aria-label="任务类别" data-rz-tabs><span class="rz-tabs__ink" aria-hidden="true"></span>' +
        tasks.map(function (k) {
          return '<button type="button" class="rz-tab" data-rz-f="task" data-rz-v="' + k + '" aria-pressed="false">' + icon(taskIcons[k] || 'grid', 18) +
            '<span>' + (k === '' ? '全部配置' : esc(TASKS[k])) + '</span><span class="rz-tab__n" data-rz-n></span></button>';
        }).join('') + '</div>';
      var tools = '<div class="rz-tools" data-rz-tools><div class="rz-search" data-rz-search><div class="rz-search__field">' + icon('search', 18) +
        '<label class="rz-visually-hidden" for="rz-search-input">搜索模型、引擎或配置</label>' +
        '<input id="rz-search-input" type="search" role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-controls="rz-search-list" aria-expanded="false" data-rz-q placeholder="搜索模型、引擎或配置" maxlength="60" autocomplete="off" spellcheck="false">' +
        '<span class="rz-search__end"><kbd aria-hidden="true">/</kbd><button type="button" class="rz-search__clear" data-rz-search-clear aria-label="清空搜索" hidden>' + icon('x',14) + '</button></span></div>' +
        '<div class="rz-search__menu" data-rz-search-menu aria-hidden="true" inert><span class="rz-search__highlight" aria-hidden="true"></span><div id="rz-search-list" role="listbox" aria-label="匹配的模型" data-rz-search-options></div></div>' +
        '<span class="rz-visually-hidden" role="status" data-rz-search-live></span></div>' +
        '<div class="rz-engine"><button type="button" class="rz-engine__button" data-rz-engine-trigger aria-haspopup="listbox" aria-expanded="false" aria-controls="rz-engine-list">' +
        icon('layers',16) + '<span data-rz-engine-label>全部引擎</span>' + icon('right',14) + '</button>' +
        '<div class="rz-engine__list" id="rz-engine-list" role="listbox" tabindex="-1" aria-label="推理引擎" aria-hidden="true" inert data-rz-engine-list>' +
        '<span class="rz-engine__highlight" aria-hidden="true"></span><div data-rz-engine-options></div></div></div>' +
        '<div class="rz-seg" role="group" aria-label="视图" data-rz-seg><span class="rz-seg__thumb" aria-hidden="true"></span>' +
        '<button type="button" data-rz-view="cards" aria-label="卡片视图" aria-pressed="true">' + icon('grid',18) + '</button>' +
        '<button type="button" data-rz-view="table" aria-label="表格视图" aria-pressed="false">' + icon('table',18) + '</button></div></div>';
      var rows = FACETS.map(function (f) {
        return '<div class="rz-frow" data-rz-row="' + f[0] + '"><span class="rz-frow__label" id="rz-l-f-' + f[0] + '">' + f[1] +
          '</span><div class="rz-chips" role="group" aria-labelledby="rz-l-f-' + f[0] + '" data-rz-chips="' + f[0] + '"></div></div>';
      }).join('');
      var panels = BOARDS.map(function (t) { return '<div id="rz-panel-' + esc(t) + '" data-rz-panel="' + esc(t) + '" hidden></div>'; }).join('');
      return '<div class="rz-wrap rz-workbench"><aside class="rz-sidebar" aria-label="按任务筛选">' + tabs + '</aside>' +
        '<div class="rz-workspace"><div class="rz-rail" data-rz-rail>' + tools + '<div class="rz-facets">' + rows + '</div></div>' +
        '<div class="rz-resultbar"><p class="rz-result" data-rz-result aria-live="polite"></p><span class="rz-sortnote">按任务分组 · 组内性能排序</span><button type="button" class="rz-reset" data-rz-clear hidden>重置筛选 ' + icon('x',14) + '</button></div>' +
        '<div class="rz-active" data-rz-active></div><div class="rz-board" data-rz-board>' + panels + '</div>' +
        '<p class="rz-board__note">' + icon('check',14) + '以上均为睿动AI 实测最优单流值。完整测试条件与限制见配方详情。</p></div></div>';
    }

    // Adapted from Lucian #031: custom listbox, shared highlight, typeahead and keyboard selection.
    function engineItems() { return $all('[data-rz-engine-option]'); }
    function renderEngine(pool) {
      var counts = facetCounts(pool, state, 'engine'), menu = $('[data-rz-engine-options]');
      var options = [''].concat(optsFor('all').engine);
      $('[data-rz-engine-label]').textContent = ENGINES[state.engine] || '全部引擎';
      menu.innerHTML = options.map(function (key, i) {
        var count = key ? counts[key] || 0 : counts.all;
        return '<div class="rz-engine__option" id="rz-engine-option-' + i + '" role="option" aria-selected="' + (state.engine === key) + '" aria-disabled="' + !count + '" data-rz-engine-option data-rz-engine-value="' + esc(key) + '">' +
          '<span>' + esc(ENGINES[key] || '全部引擎') + '</span><span class="rz-engine__count">' + count + '</span>' + icon('check',14) + '</div>';
      }).join('');
    }
    function markEngine(index) {
      var items = engineItems(), item = items[index], menu = $('[data-rz-engine-list]');
      if (!item) return;
      engineActive = index;
      menu.setAttribute('aria-activedescendant', item.id);
      items.forEach(function (x, i) { x.classList.toggle('is-active', i === index); });
      menu.querySelector('.rz-engine__highlight').style.transform = 'translateY(' + (item.offsetTop - 6) + 'px)';
      var top = item.offsetTop, bottom = top + item.offsetHeight;
      if (top < menu.scrollTop + 6) menu.scrollTop = Math.max(0, top - 6);
      else if (bottom > menu.scrollTop + menu.clientHeight - 6) menu.scrollTop = bottom - menu.clientHeight + 6;
    }
    function closeEngine(focus) {
      var menu = $('[data-rz-engine-list]'), trigger = $('[data-rz-engine-trigger]');
      if (!menu || !trigger) return;
      $('.rz-engine').classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      menu.inert = true;
      clearTimeout(engineTypeTimer);
      engineTyped = '';
      if (focus) trigger.focus({ preventScroll: true });
    }
    function openEngine() {
      closeSearch();
      var menu = $('[data-rz-engine-list]'), trigger = $('[data-rz-engine-trigger]'), rect = trigger.getBoundingClientRect();
      var above = rect.top - 88, below = window.innerHeight - rect.bottom - 16;
      var up = below < 230 && above > below;
      menu.classList.toggle('opens-up', up);
      menu.style.maxHeight = Math.max(160, Math.min(462, up ? above : below)) + 'px';
      menu.inert = false;
      menu.setAttribute('aria-hidden', 'false');
      $('.rz-engine').classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      menu.focus({ preventScroll: true });
      markEngine(Math.max(0, engineItems().findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; })));
    }
    function chooseEngine(index) {
      var item = engineItems()[index];
      if (!item || item.getAttribute('aria-disabled') === 'true') return;
      clearTimeout(searchTimer);
      state.engine = item.getAttribute('data-rz-engine-value');
      closeEngine(true);
      render(true);
      M.play($('[data-rz-engine-label]'), [{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}], {duration:250,feel:'snap'}).then(cancelAnim);
    }

    /* Lucian UX/UI Prompt #429 · MIT (c) 2026 Seokwoooo.
       Real model matches replace demo suggestions; the shared indicator retains its spring curve. */
    function searchFieldState() {
      var field = $('[data-rz-search]'), input = $('[data-rz-q]'), clear = $('[data-rz-search-clear]');
      if (!field || !input || !clear) return;
      var filled = !!input.value;
      field.classList.toggle('has-value',filled);
      clear.hidden = !filled;
    }
    function closeSearch() {
      var search = $('[data-rz-search]'), menu = $('[data-rz-search-menu]'), input = $('[data-rz-q]');
      if (!search || !menu || !input) return;
      search.classList.remove('is-open');
      menu.setAttribute('aria-hidden','true'); menu.inert = true;
      input.setAttribute('aria-expanded','false'); input.removeAttribute('aria-activedescendant');
    }
    function markSearch(index, jump) {
      var search = $('[data-rz-search]'), input = $('[data-rz-q]'), options = $all('[data-rz-search-option]');
      if (!search || !input) return;
      searchActive = index;
      options.forEach(function (option, i) { option.setAttribute('aria-selected',String(i === index)); });
      var option = options[index], indicator = search.querySelector('.rz-search__highlight');
      if (jump) indicator.style.transition = 'none';
      indicator.style.opacity = option ? '1' : '0';
      if (option) {
        indicator.style.height = option.offsetHeight + 'px';
        indicator.style.transform = 'translateY(' + option.offsetTop + 'px)';
        input.setAttribute('aria-activedescendant',option.id);
      } else input.removeAttribute('aria-activedescendant');
      if (jump) { indicator.getBoundingClientRect(); indicator.style.removeProperty('transition'); }
    }
    function searchHighlight(text, query) {
      var at = text.toLowerCase().indexOf(query.toLowerCase());
      return at < 0 ? esc(text) : esc(text.slice(0,at)) + '<mark>' + esc(text.slice(at,at+query.length)) + '</mark>' + esc(text.slice(at+query.length));
    }
    function showSearch() {
      var input = $('[data-rz-q]'), search = $('[data-rz-search]'), menu = $('[data-rz-search-menu]');
      if (!input || !search || !menu || searchComposing) return;
      var query = input.value.trim().slice(0,60);
      if (!query) { closeSearch(); return; }
      var filters = Object.assign({},state,{q:query});
      var matches = sortItems(poolFor(state.tab).filter(function (r) { return recipeOk(r,filters); }).map(function (r) {
        return { r:r, s:activeSetup(r,filters) };
      }),state.tab);
      searchChoices = matches.slice().sort(function (a,b) {
        return (a.r.name.toLowerCase().indexOf(query.toLowerCase()) === 0 ? 0 : 1) - (b.r.name.toLowerCase().indexOf(query.toLowerCase()) === 0 ? 0 : 1);
      }).slice(0,4);
      $('[data-rz-search-options]').innerHTML = searchChoices.length ? searchChoices.map(function (item,i) {
        var title = item.r.name + (item.r.variant ? ' · ' + item.r.variant : '');
        var detail = tagHW(item.s) + ' · ' + (ENGINES[item.s.engine] || item.s.engine);
        return '<div class="rz-search__option" role="option" aria-selected="false" id="rz-search-option-' + i + '" data-rz-search-option="' + i + '" style="--i:' + i + '">' + logoHTML(item.r,true) +
          '<span class="rz-search__text"><span class="rz-search__name">' + searchHighlight(title,query) + '</span><span class="rz-search__detail">' + searchHighlight(detail,query) + '</span></span>' +
          '<span class="rz-search__enter" aria-hidden="true">↵</span></div>';
      }).join('') : '<p class="rz-search__empty">没有匹配的模型，试试其他名称或引擎。</p>';
      closeEngine(false);
      var rect = input.getBoundingClientRect(), below = window.innerHeight-rect.bottom-16, above = rect.top-88;
      menu.classList.toggle('opens-up',below < 272 && above > below);
      menu.inert = false; menu.setAttribute('aria-hidden','false');
      search.classList.add('is-open'); input.setAttribute('aria-expanded','true');
      markSearch(searchChoices.length ? 0 : -1,true);
      $('[data-rz-search-live]').textContent = matches.length ? '找到 ' + matches.length + ' 组匹配配置' : '没有匹配的模型';
    }
    function chooseSearch(index) {
      var item = searchChoices[index], input = $('[data-rz-q]');
      if (!item || !input) return;
      clearTimeout(searchTimer);
      state.q = input.value = (item.r.name + (item.r.variant ? ' ' + item.r.variant : '')).slice(0,60);
      closeSearch(); searchFieldState(); render(true);
      input.focus({preventScroll:true});
      // Focusing an already focused input leaves the palette closed after selection.
      closeSearch();
    }
    function clearSearch() {
      var input = $('[data-rz-q]');
      clearTimeout(searchTimer); state.q = '';
      if (input) input.value = '';
      closeSearch(); searchFieldState(); render(true);
      if (input) input.focus({preventScroll:true});
    }
    function queueSearch(input) {
      clearTimeout(searchTimer);
      state.q = input.value.trim().slice(0,60);
      searchFieldState(); showSearch();
      searchTimer = setTimeout(function () { render(true); },180);
    }

    function boxOf(btn) { return { x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight }; }
    function slideThumbTo(thumb, to, from) {   // 分段控件的底板：宽度先一步到位，再从旧位置的缩放过渡到 1——只动 transform
      if (!thumb || !to || !to.w) return;
      var target = "translate(" + to.x + "px, " + to.y + "px)";
      thumb.style.width = to.w + "px";
      thumb.style.height = to.h + "px";
      thumb.style.transition = "none";
      if (from && from.w && !REDUCE) {
        thumb.style.transform = "translate(" + from.x + "px, " + from.y + "px) scaleX(" + (from.w / to.w) + ")";
        void thumb.offsetWidth;
        thumb.style.transition = "";
        thumb.style.transform = target;
      } else {
        thumb.style.transform = target;
        void thumb.offsetWidth;
        thumb.style.transition = "";
      }
    }
    var segPrev = null;               // 视图切换上一次选中的按钮位置
    function placeSeg(anim) {
      var seg = $("[data-rz-seg]"), on = seg ? seg.querySelector('[aria-pressed="true"]') : null;
      if (!on) return;
      slideThumbTo(seg.querySelector(".rz-seg__thumb"), boxOf(on), anim ? segPrev : null);
      segPrev = boxOf(on);
    }
    // Adapted from Lucian #039 sliding-tabs-pill: measured shared indicator, extended to both axes.
    function moveInk(sel, from) {
      var ink = $('[data-rz-tabs] .rz-tabs__ink'), strip = $('[data-rz-tabs]');
      if (!ink || !sel) return;
      if (!from || REDUCE) ink.style.transition = 'none';
      ink.style.setProperty('--x', sel.offsetLeft + 'px');
      ink.style.setProperty('--y', sel.offsetTop + 'px');
      ink.style.setProperty('--w', sel.offsetWidth + 'px');
      ink.style.setProperty('--h', sel.offsetHeight + 'px');
      if (!from || REDUCE) { void ink.offsetWidth; ink.style.transition = ''; }
      if (strip.scrollWidth > strip.clientWidth) {
        var left = sel.offsetLeft, right = left + sel.offsetWidth;
        if (left < strip.scrollLeft) strip.scrollLeft = left;
        else if (right > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = right - strip.clientWidth;
      }
    }
    function updateTabs(anim) {       // 任务行 = 导航：计数随其他筛选联动，选中标记滑过去
      var g = { task: "", hw: state.hw, engine: state.engine, q: state.q }, nTask = {}, nAll = 0, sel = null, prev = null;
      RECIPES.forEach(function (r) {
        if (!recipeOk(r, g)) return;
        var n = setupCount(r, g);
        nAll += n;
        nTask[r.task] = (nTask[r.task] || 0) + n;
      });
      $all("[data-rz-tabs] .rz-tab").forEach(function (b) {
        var k = b.getAttribute("data-rz-v"), on = state.task === k, c = b.querySelector("[data-rz-n]");
        b.setAttribute("aria-pressed", on ? "true" : "false");
        if (c) c.textContent = k === "" ? nAll : (nTask[k] || 0);
        if (on) sel = b; else if (k === prevTaskTab) prev = b;
      });
      moveInk(sel, anim && prev ? boxOf(prev) : null);
      prevTaskTab = state.task;
    }
    function resultText(n, total) {   // 任务是导航不算筛选；其余任一生效时说明「已筛选」；数字按配置档位计
      return state.hw || state.engine || state.q ? "显示 " + n + " 组配置（共 " + total + " 组配置，已筛选）" : "共 " + n + " 组配置";
    }

    /* ------------------------------------------------------------ 配方卡正文 */
    function listHTML(tag, items) {
      return "<" + tag + ">" + items.map(function (it) {
        return "<li>" + (it.html || "") + (it.items && it.items.length ? listHTML(tag === "ol" ? "ol" : "ul", it.items) : "") + "</li>";
      }).join("") + "</" + tag + ">";
    }
    function blocksHTML(blocks) {
      return (blocks || []).map(function (b) {
        if (b.t === "p" || b.t === "quote") return "<" + (b.t === "p" ? "p" : "blockquote") + ">" + (b.html || "") + "</" + (b.t === "p" ? "p" : "blockquote") + ">";
        if (b.t === "ul" || b.t === "ol") return listHTML(b.t, b.items || []);
        if (b.t === "table") {
          return '<div class="rz-tw"><table><thead><tr>' + (b.head || []).map(function (h) { return '<th scope="col">' + h + "</th>"; }).join("") +
            "</tr></thead><tbody>" + (b.rows || []).map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
            "</tbody></table></div>";
        }
        if (b.t === "code") return "<pre><code>" + esc(b.text) + "</code></pre>";
        return "";
      }).join("");
    }

    /* ------------------------------------------------------------ 详情对话框 */
    function cur() { return stack[stack.length - 1]; }
    function curRecipe() {           // 当前视图对应的配方（卡片视图可能来自不在榜上的卡）
      var v = cur();
      if (!v) return null;
      if (v.id) return byId.get(v.id) || null;
      return RECIPES.find(function (r) { return r.card === v.slug; }) || null;
    }
    function frame() { return dlg.querySelector(".rz-dlg__frame"); }
    function cancelAnim(a) { if (a) a.cancel(); }   // 播完就撤掉动画：终态和自然状态一致，不留 clip-path / transform 在元素上
    function copyBtn(kind, label) {  // 两层文案叠在同一格：「复制」→「已复制」原位切换，宽度不跳
      var fieldIcon = { config: 'sliders', link: 'link' }[kind] || 'copy';
      return '<button type="button" class="rz-copy" aria-label="' + label + '" data-rz-copy="' + kind + '" data-copied="false"><span class="rz-copy__layer rz-copy__idle">' + icon(fieldIcon, 16) + label +
        '</span><span class="rz-copy__layer rz-copy__done" aria-hidden="true">' + icon("check", 16) + "已复制</span></button>";
    }
    function stopDetailAnimation(node) {
      if (node && node.getAnimations) node.getAnimations().forEach(function (a) { if (a.id === 'motion-kit') a.cancel(); });
    }
    function resetDetailMotion() {   // 换配方、关闭、窗口重排时恢复自然高度，不留下临时定位
      detailMotion++;
      var host = dlgBody.querySelector('[data-rz-detail-panels]');
      if (!host) return;
      stopDetailAnimation(host);
      host.style.removeProperty('height');
      Array.prototype.forEach.call(host.children, function (panel) {
        stopDetailAnimation(panel);
        var active = panel.id === 'rz-detail-' + detailTab;
        panel.classList.remove('is-leaving');
        panel.hidden = !active;
        panel.inert = !active;
        panel.setAttribute('aria-hidden', String(!active));
      });
    }
    function switchDetailTab(next) {
      var host = dlgBody.querySelector('[data-rz-detail-panels]');
      var button = dlgBody.querySelector('[data-rz-detail-tab="' + next + '"]');
      var incoming = host && host.querySelector('#rz-detail-' + next);
      if (!host || !button || !incoming || closing) return;
      if (next === detailTab) { if (next === 'deploy') { var r0 = curRecipe(); if (r0) fillDeployTab(r0.id); } button.focus({preventScroll:true}); return; }

      // 读取当前插值高度再改布局，快速切换也从屏幕上正在显示的尺寸接续。
      var outgoing = host.querySelector('#rz-detail-' + detailTab);
      var fromHeight = host.getBoundingClientRect().height;
      var animate = dlg.open && !M.reduced() && typeof host.animate === 'function';
      var turn = ++detailMotion;
      detailTab = next;
      if (next === 'deploy') { var dr = curRecipe(); if (dr) fillDeployTab(dr.id); }
      if (animate) host.style.height = fromHeight + 'px';
      dlgBody.querySelectorAll('[data-rz-detail-tab]').forEach(function (tab) {
        var active = tab === button;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      Array.prototype.forEach.call(host.children, function (panel) {
        var active = panel === incoming, leaving = animate && panel === outgoing;
        panel.classList.toggle('is-leaving', leaving);
        panel.hidden = !active && !leaving;
        panel.inert = !active;
        panel.setAttribute('aria-hidden', String(!active));
        if (!active && !leaving) stopDetailAnimation(panel);
      });
      button.focus({preventScroll:true});
      if (!animate) { resetDetailMotion(); return; }

      var toHeight = incoming.getBoundingClientRect().height;
      var duration = Math.round(420 + Math.min(140, Math.abs(toHeight - fromHeight) * .3));
      // 高度使用无回弹的 flow 弹簧，文字只做轻微位移，避免随容器拉伸。
      host.style.height = toHeight + 'px';
      M.play(host, [{height:fromHeight + 'px'}, {height:toHeight + 'px'}], {duration:duration,feel:'flow'}).then(function (a) {
        cancelAnim(a);
        if (turn === detailMotion) host.style.removeProperty('height');
      });
      if (outgoing) M.play(outgoing, [{opacity:1,translate:'0 0'}, {opacity:0,translate:'0 -3px'}], {duration:140,feel:'out'}).then(function (a) {
        cancelAnim(a);
        if (turn !== detailMotion) return;
        outgoing.hidden = true;
        outgoing.classList.remove('is-leaving');
      });
      M.play(incoming, [{opacity:0,translate:'0 5px'}, {opacity:1,translate:'0 0'}], {duration:320,delay:55,feel:'flow'}).then(cancelAnim);
    }
    function countUp(node) {          // 从终值的 82% 滚到终值；只认单一数值（「1.2–1.4」这类区间原样显示）
      var t = String(node.textContent).trim(), to = parseFloat(t), dec = (t.split(".")[1] || "").length;
      if (!(to > 0) || to.toFixed(dec) !== t) return;
      M.countTo(node, to * 0.82, to, { duration: 480, format: function (v) { return v.toFixed(dec); } });
    }
    /* ------------------------------------------------ 信息分配：facts / sections 归入 运行配置 / 模型规格 / 实测记录
       唯一归属按原始中文键分类（i18n.js 在翻译前把原键写到 _k0），避免依赖已翻译的 k。 */
    var FACT_ALIAS = {'引擎':'引擎','推理引擎':'引擎','拓扑 / TP':'TP','TP':'TP','内存':'内存占用','内存占用':'内存占用'};
    var FACT_RECORD_RE = /实测|吞吐|指标|对位|质量|验收|复核|基准|已知|历史|参考|MTP|单机|启动|加载|起服|慢加载|issue/i;
    var FACT_CONFIG_RE = /引擎|TP|硬件|部署|raytone|协议|不可行|内存|状态/i;
    function factKey0(f) { return String((f && (f._k0 || f.k)) || '').trim(); }
    function factNormKey(f) { var k = factKey0(f); return FACT_ALIAS[k] || k; }
    function factZone(f) {
      var k = factKey0(f);
      if (FACT_RECORD_RE.test(k)) return 'records';
      if (FACT_CONFIG_RE.test(k)) return 'config';
      return 'specs';
    }
    function normTxt(html) { return String(html || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
    function itemsHTML(items) {      // items 可为字符串或 {html, items}
      return items && items.length ? '<ul>' + items.map(function (x) {
        return '<li>' + (typeof x === 'string' ? x : (x.html || '') + (x.items && x.items.length ? itemsHTML(x.items) : '')) + '</li>';
      }).join('') + '</ul>' : '';
    }
    function itemsPlain(items) {
      return (items || []).map(function (x) {
        var t = typeof x === 'string' ? x : (x.html || '');
        var sub = (x && x.items && x.items.length) ? ' ' + itemsPlain(x.items) : '';
        return normTxt(t) + sub;
      }).join(' ');
    }
    function factPlain(e, lang) {
      var sep = lang === 'en' ? ': ' : '：';
      var out = e.k + sep + normTxt(e.v_html);
      if (e.items_html && e.items_html.length) out += ' ' + itemsPlain(e.items_html);
      var altK = lang === 'en' ? 'Card: ' : (lang === 'ja' ? 'カード：' : '资料卡：');
      (e.alt || []).forEach(function (a) { out += '\n  ' + altK + normTxt(a.v_html) + (a.items_html && a.items_html.length ? ' ' + itemsPlain(a.items_html) : ''); });
      return out;
    }
    function factHTML(e) {
      var alt = (e.alt || []).map(function (a) {
        return '<span class="rz-dl__alt"><span class="rz-dl__altk">资料卡：</span>' + (a.v_html || '') + '</span>' + itemsHTML(a.items_html);
      }).join('');
      return '<div><dt>' + esc(e.k) + '</dt><dd>' + (e.v_html || '') + itemsHTML(e.items_html) + alt + '</dd></div>';
    }
    /* 合并 recipe.facts 与 card.facts（recipe 优先）：同键同文去重、包含者取长（附属列表合并去重）；
       同键异文不覆盖，卡片版本挂在同一条目的“资料卡：”下（多为跨配置/更详细的表述），保证不静默丢信息。 */
    function collectFacts(r, card) {
      var zones = { config: [], specs: [], records: [] }, idx = {};
      function mergeItems(e, f) {
        (f.items_html || []).forEach(function (x) {
          var sx = JSON.stringify(x);
          if (!e.items_html.some(function (y) { return JSON.stringify(y) === sx; })) e.items_html.push(x);
        });
      }
      function add(f) {
        var z = factZone(f), nk = z + '|' + factNormKey(f);
        var e = idx[nk];
        if (!e) { e = { k: f.k, v_html: f.v_html || '', items_html: (f.items_html || []).slice(), alt: [] }; idx[nk] = e; zones[z].push(e); return; }
        var a = normTxt(f.v_html), b = normTxt(e.v_html);
        if (a === b || b.indexOf(a) >= 0) { mergeItems(e, f); return; }
        if (a.indexOf(b) >= 0) { e.v_html = f.v_html || ''; mergeItems(e, f); return; }
        if (e.alt.some(function (x) { return normTxt(x.v_html) === a; })) return;
        e.alt.push({ v_html: f.v_html || '', items_html: (f.items_html || []).slice() });
      }
      (r.facts || []).forEach(add);
      ((card && card.facts) || []).forEach(add);
      return zones;
    }
    function cfgFactsOf(F, cfgBase) {   // 与 cfgHTML 文本完全重复的 fact 不再重复展示（只保留其“资料卡：”异文）
      var cfgText = txt(cfgBase).replace(/\s+/g, ' ');
      return F.config.map(function (f) {
        var v = normTxt(f.v_html), dup = v && cfgText.indexOf(v) >= 0;
        if (!dup) return f;
        if (!f.alt.length && !(f.items_html || []).length) return null;
        return { k: f.k, v_html: '', items_html: f.items_html || [], alt: f.alt };
      }).filter(Boolean);
    }
    function blocksPlain(blocks) {
      return (blocks || []).map(function (b) {
        if (b.t === 'p' || b.t === 'quote') return normTxt(b.html);
        if (b.t === 'ul' || b.t === 'ol') return itemsPlain(b.items || []);
        if (b.t === 'table') return (b.head || []).map(normTxt).concat((b.rows || []).map(function (r) { return r.map(normTxt).join(' | '); })).join(' | ');
        if (b.t === 'code') return b.text || '';
        return '';
      }).filter(Boolean).join('\n');
    }
    function sectionPlain(sec) {
      var head = sectionHeading(sec);
      var body = sec && sec.html !== undefined ? normTxt(sec.html) : blocksPlain(sec && sec.blocks);
      return body ? head + '\n' + body : head;
    }
    function sectionHeading(sec) { return String((sec && (sec.h_html || sec.title)) || '').trim(); }
    function sectionZone(sec) {
      var h = String((sec && (sec._h0 || sec.h_html || sec.title)) || '').trim();   // 用原始中文标题分类（翻译后仍可靠）
      if (/配置|前置/.test(h)) return 'config';
      if (/关系/.test(h)) return 'specs';
      return 'records';
    }
    function sectionBodyHTML(sec) {
      if (sec && sec.html !== undefined) return '<p>' + sec.html + '</p>';
      return blocksHTML((sec && sec.blocks) || []);
    }
    function sectionsHTML(list) {
      return list.length ? '<div class="rz-doc">' + list.map(function (sec) {
        var h = sectionHeading(sec), lv = sec.level || 2;
        return (lv <= 2 ? '<h3 class="rz-h3">' : '<h4 class="rz-doc-h4">') + h + (lv <= 2 ? '</h3>' : '</h4>') + sectionBodyHTML(sec);
      }).join('') + '</div>' : '';
    }
    function collectSections(card) {
      var zones = { config: [], specs: [], records: [] };
      ((card && card.sections) || []).forEach(function (sec) {
        if (!sec || (sec.html === undefined && !(sec.blocks && sec.blocks.length) && !(sec.items && sec.items.length))) return;
        if (sec.items && !sec.blocks && sec.html === undefined) sec = { title: sec.title || sec.h_html, level: sec.level || 2, blocks: [{ t: 'ul', items: sec.items }] };
        zones[sectionZone(sec)].push(sec);
      });
      return zones;
    }
    function summaryHTML(r, s) {
      var card = r.card ? CARDS[r.card] : null;
      var F = collectFacts(r, card), S = collectSections(card);
      var lang = window.RZ_I18N && RZ_I18N.lang;
      /* 运行配置：当前 setup 的环境/引擎/参数 + config 类事实（与 cfgHTML 完全重复的文本不再重复展示） */
      var cfgBase = cfgHTML(s, 'rz-config');
      var cfgFacts = cfgFactsOf(F, cfgBase);
      var config = cfgBase +
        (cfgFacts.length ? '<dl class="rz-dl rz-dl--cfg">' + cfgFacts.map(factHTML).join('') + '</dl>' : '') +
        (S.config.length ? sectionsHTML(S.config) : '');
      /* 模型规格：身份 + 模型/权重事实 + 关系类正文 */
      var specFacts = '<div><dt>任务类型</dt><dd>' + esc(TASKS[r.task] || r.task) + '</dd></div>' + F.specs.map(factHTML).join('');
      var specs = '<dl class="rz-dl">' + specFacts + '</dl>' + (S.specs.length ? sectionsHTML(S.specs) : '');
      /* 实测记录：指标表 → 补充注记 → 亮点 → 记录类事实（长文单列）→ 记录类正文 */
      var ix = r.index || {};
      var pf = ix.prefill_html || '';
      var pfVal = pf ? esc(pf) + (/tok\/s/i.test(pf) ? '' : ' tok/s') : '';
      var metrics = [['C1 单流', ix.c1_html], ['无MTP 单流', ix.c1nm_html], ['C4 并发', ix.c4_html], ['C8 并发', ix.c8_html], ['预填', pfVal], ['TTFT（128 输入）', ix.ttft_html]];
      if (dateOf(r, s)) metrics.push(['测试日期', esc(dateOf(r, s))]);
      if (card && card.measured && card.measured !== dateOf(r, s)) metrics.push(['资料卡日期', esc(card.measured)]);
      metrics = metrics.filter(function (x) { return x[1] && txt(x[1]) !== '—'; });
      var records = metrics.length ? '<dl class="rz-dl">' + metrics.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="rz-dlg__note">最优单流值；不同测试条件下的结果不宜直接比较。</p>' : '';
      if (r.notes_html && r.notes_html.length) {
        records += '<ul class="rz-hl">' + r.notes_html.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
      }
      if (card && card.highlights_html && card.highlights_html.length) {
        records += '<ul class="rz-hl">' + card.highlights_html.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>';
      }
      if (F.records.length) records += '<dl class="rz-dl rz-dl--long">' + F.records.map(factHTML).join('') + '</dl>';
      if (S.records.length) records += sectionsHTML(S.records);
      if (!txt(records).trim()) records = '<p class="rz-dlg__note">暂无更多测试记录，当前结果与条件已列在运行配置中。</p>';

      var out = '<header class="rz-detail__header">' + logoHTML(r, true) + '<div><h2 class="rz-dlg__title" id="rz-dlg-title">' + displayName(r) + '</h2>' +
        (r.sub ? '<p class="rz-card__sub">' + esc(r.sub) + '</p>' : '') + '</div></header>' +
        '<div class="rz-detail__overview"><div class="rz-detail__metric"><span class="rz-detail__metric-label">' + metricLabel(r, s) + '</span>' + figHTML(r,s,{full:true}) + '</div>' +
        '<dl class="rz-detail__quick"><div><dt>运行硬件</dt><dd>' + esc(tagHW(s)) + '</dd></div><div><dt>推理引擎</dt><dd>' + esc(ENGINES[s.engine]) + '</dd></div></dl></div>';
      if (r.setups.length > 1) {
        out += '<div class="rz-switch" role="group" aria-label="配置档位" data-rz-switch><span class="rz-switch__thumb" aria-hidden="true"></span>' + r.setups.map(function (x) {
          return '<button type="button" data-rz-setup="' + esc(x.id) + '" aria-pressed="' + (x === s) + '">' + esc(tagHW(x)) + '<b>' + esc(x.headline.text) + '</b> ' + esc(x.headline.unit) + '</button>';
        }).join('') + '</div>';
      }
      var depOk = hasDeploy(r.id);
      var tabs = [['config','运行配置'],['specs','模型规格'],['records','实测记录']];
      if (depOk) tabs.push(['deploy','部署模型']);
      out += '<div class="rz-detail-tabs" role="tablist" aria-label="详情内容">' + tabs.map(function (t) {
        return '<button type="button" role="tab" id="rz-detail-tab-' + t[0] + '" aria-controls="rz-detail-' + t[0] + '" aria-selected="' + (detailTab === t[0]) + '" tabindex="' + (detailTab === t[0] ? 0 : -1) + '" data-rz-detail-tab="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div>';
      var content = { config: config, specs: specs, records: records };
      if (depOk) content.deploy = '<div class="rz-deploy-tab" data-rz-deploy-tab="' + esc(r.id) + '"><p class="rz-deploy-tab__note">加载中…</p></div>';
      out += '<div class="rz-detail-panels" data-rz-detail-panels>' + tabs.map(function (t) { return '<section role="tabpanel" tabindex="0" class="rz-detail-content" id="rz-detail-' + t[0] + '" aria-labelledby="rz-detail-tab-' + t[0] + '" aria-hidden="' + (detailTab !== t[0]) + '"' + (detailTab === t[0] ? '' : ' hidden inert') + '>' + content[t[0]] + '</section>'; }).join('') + '</div>';
      out += '<div class="rz-dlg__foot">' + copyBtn('config','复制配置') + copyBtn('link','复制链接') + (depOk ? copyBtn('deploy','复制部署指南') : '') +
        '<button type="button" class="rz-btn rz-btn--ink" data-rz-close="1">关闭</button></div>';
      if (card && card.withheld && MODE === 'public') out += '<p class="rz-dlg__note rz-detail__public-note">公开版已省略部署、稳定性与排障过程。</p>';
      return out;
    }
    function renderDialog(anim) {
      var v = cur();
      if (!v) return;
      resetDetailMotion();
      var r = curRecipe(), was = dlgBody.querySelector("[data-rz-switch] [aria-pressed=\"true\"]");
      var from = was ? boxOf(was) : null;   // 切换档位：底板从上一档滑过来
      dlgKicker.textContent = '实测详情';
      dlgBody.innerHTML = summaryHTML(r, v.setup);
      if (r) fillDeployTab(r.id);
      if (dlgActions) {
        dlgActions.replaceChildren();
        var actions = dlgBody.querySelector('.rz-dlg__foot');
        if (actions) dlgActions.appendChild(actions);
        dlgActions.hidden = !actions;
      }
      markWarn(dlgBody);
      if (r) setHash(r.id); else clearHash();
      var seg = dlgBody.querySelector("[data-rz-switch]"), on = seg ? seg.querySelector('[aria-pressed="true"]') : null;
      if (on) slideThumbTo(seg.querySelector(".rz-switch__thumb"), boxOf(on), anim ? from : null);
      if (anim && dlg.open) {
        var content = dlgBody.querySelector('.rz-detail-content:not([hidden])');
        if (content) M.play(content,[{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:240,feel:'glide'}).then(cancelAnim);
      }
    }
    function push(v) {
      closeEngine(false);
      detailTab = 'config';
      stack = [v];
      moveToast(true);
      if (!dlg.open) {
        renderDialog(false);
        lockScroll(true);
        if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open','');
        moveToast(true);                           // showModal 之后 dlg.open 才为 true：此时把提示条宿主切到详情弹窗
        dlgBody.focus({ preventScroll: true });    // showModal 会把焦点落到首个可聚焦控件（X 关闭键）→ 偶发金色焦点圈；改落到 body（tabindex=-1，无轮廓）
        dlgBody.scrollTop = 0;
        M.play(frame(), [{opacity:0,transform:'translateY(12px) scale(.985)'},{opacity:1,transform:'none'}], {duration:260,feel:'out'}).then(cancelAnim);
      } else {
        dlgBody.scrollTop = 0;
        renderDialog(false);
        M.play(dlgBody,[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:260,feel:'glide'}).then(cancelAnim);
      }
    }
    function closeDialog() {
      if (!dlg.open || closing) return;
      closing = true;
      dlg.classList.add('is-closing');
      var done = function () {
        if (!closing) return;
        closing = false;
        dlg.classList.remove('is-closing');
        dlg.close();
      };
      setTimeout(done,300);
      M.play(frame(),[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(8px) scale(.98)'}],{duration:180,feel:'exit'}).then(done);
    }
    function openRecipe(id, from) {   // 从列表 / 首屏打开
      var r = byId.get(id);
      if (!r) return false;
      opener = focusTarget(from) || null;
      stack = [];
      push({ id: r.id, setup: activeSetup(r, state) });
      sync();
      return true;
    }
    function jumpTo(id) {             // 从 #r-<id> 直达：切到所在任务并清筛选，关掉详情后能在列表里看到它
      var r = byId.get(id);
      if (!r) return;
      clearFilters();
      setTask(r.task);
      render(false);
      opener = null;
      stack = [];
      push({ id: r.id, setup: activeSetup(r, state) }, null);
    }
    function onHash() {
      var m = /^#r-(.+)$/.exec(location.hash), id = m ? m[1] : "", r = curRecipe();
      if (id === (r ? r.id : "")) return;             // 自己写进去的
      if (!id) { if (dlg.open) closeDialog(); return; }
      if (byId.has(id)) jumpTo(id);
    }
    function focusTarget(el) {       // 容器（卡片 article）不可聚焦，换成里面真正的条目按钮
      if (!el) return null;
      if (el.tagName === "ARTICLE") el = el.querySelector("button[data-rz-open]") || el;
      return el;
    }
    function findOpener(id) {        // 关闭详情后把焦点还给它：当前面板里的条目
      return focusTarget($('[data-rz-panel]:not([hidden]) [data-rz-open="' + id + '"]'));
    }
    function lockScroll(on) {
      var de = document.documentElement;
      if (on) {
        var sbw = window.innerWidth - de.clientWidth;
        de.style.overflow = "hidden";
        if (sbw > 0) de.style.paddingRight = sbw + "px";
      } else {
        de.style.overflow = "";
        de.style.paddingRight = "";
      }
    }
    function moveToast(into) {        // 模态对话框开着时页面其余部分被遮罩盖住：提示条挪进最上层对话框里才看得见
      var host = (deployDlg && deployDlg.open) ? deployDlg : ((dlg && dlg.open) ? dlg : root);
      host.appendChild(statusEl);
    }
    function toast(msg) {
      if (!statusEl) return;
      statusEl.innerHTML = icon("check", 16) + "<span>" + esc(msg) + "</span>";
      statusEl.setAttribute("data-on", "");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { statusEl.removeAttribute("data-on"); }, 2200);
    }
    /* ------------------------------------------------ 部署提示词：弹窗 + 详情「部署模型」tab + 复制部署指南 */
    function deployLang() { return (window.RZ_I18N && RZ_I18N.lang) || 'zh'; }
    function deployBodyOf(d) {         // en/ja 有译文用译文，缺失回退中文原文（技术记号逐字一致）
      var lang = deployLang();
      return (lang === 'en' && d.prompt_en) || (lang === 'ja' && d.prompt_ja) || d.prompt || '';
    }
    function deployBodyNote(d) {
      var lang = deployLang();
      if (lang === 'ja') return d.prompt_ja ? '<br>検証済み中国語原文からの翻訳です（技術記号は原文どおり）。' : '<br>日本語訳は未対応のため中国語原文を表示しています（検証済みの実行指示）。';
      if (lang === 'en') return d.prompt_en ? '<br>Translated from the verified Chinese original; technical tokens kept verbatim.' : '<br>English translation unavailable — showing the verified Chinese original.';
      return '';
    }
    function deployTabHTML(id) {
      var d = window.RZ_DEPLOY && window.RZ_DEPLOY[id];
      if (!d) return '<p class="rz-deploy-tab__note">部署提示词加载失败</p>';
      return '<p class="rz-deploy-tab__note">交给本机 AI Agent（或工程师）执行：目标导向、环境自识别</p>' +
        '<p class="rz-deploy-tab__note rz-deploy-tab__meta"><span>更新</span> <time>' + esc(d.updated || '') + '</time>' + deployBodyNote(d) + '</p>' +
        '<pre class="rz-deploy-tab__pre" translate="no">' + esc(deployBodyOf(d)) + '</pre>';
    }
    function paintDeployTab(el, id) {
      el.innerHTML = deployTabHTML(id);
      if (window.RZ_DEPLOY && window.RZ_DEPLOY[id]) el.setAttribute('data-loaded', '1');
      if (deployLang() !== 'zh' && window.RZ_I18N && RZ_I18N.localize) RZ_I18N.localize(el);
    }
    function fillDeployTab(id) {       // 详情「部署模型」tab：正文懒加载，加载完填入（切配方/关闭后旧节点已脱离文档，自动丢弃）
      var el = dlgBody.querySelector('[data-rz-deploy-tab]');
      if (!el || el.getAttribute('data-rz-deploy-tab') !== id || el.getAttribute('data-loaded') === '1') return;
      if (window.RZ_DEPLOY && window.RZ_DEPLOY[id]) { paintDeployTab(el, id); return; }
      if (typeof window.ensureDeployData !== 'function') { paintDeployTab(el, id); return; }
      window.ensureDeployData(id, function () {
        if (!document.contains(el) || el.getAttribute('data-rz-deploy-tab') !== id) return;
        paintDeployTab(el, id);
      });
    }
    var copyDeploySeq = 0;             // 连续点「复制部署指南」：只认最新一次请求，迟到的旧加载回调不覆盖剪贴板
    function copyDeployGuide(id, btn) {
      var seq = ++copyDeploySeq;
      var tr = function (k, zh) { return deployLang() !== 'zh' ? RZ_I18N.t(k) : zh; };
      var go = function () {
        if (seq !== copyDeploySeq) return;
        var d = window.RZ_DEPLOY && window.RZ_DEPLOY[id];
        if (!d) { toast(tr('部署提示词加载失败', '部署提示词加载失败')); return; }
        copyText(deployBodyOf(d), tr('部署提示词已复制', '部署提示词已复制'), btn);
      };
      if (window.RZ_DEPLOY && window.RZ_DEPLOY[id]) { go(); return; }
      if (typeof window.ensureDeployData !== 'function') { toast(tr('部署提示词加载失败', '部署提示词加载失败')); return; }
      window.ensureDeployData(id, function (ok) { if (seq !== copyDeploySeq) return; if (ok) go(); else toast(tr('部署提示词加载失败', '部署提示词加载失败')); });
    }
    var deployDlg = null;
    var deploySeq = 0;                 // 点击序号：懒加载回调迟到时只认最新一次点击，避免旧配方覆盖新弹窗
    function openDeployPrompt(id, from) {
      var d = window.RZ_DEPLOY && window.RZ_DEPLOY[id];
      if (!d) return;
      if (!deployDlg) {
        deployDlg = document.createElement("dialog");
        deployDlg.className = "rz-deploy-dlg";
        deployDlg.setAttribute("aria-labelledby", "rz-deploy-title");
        deployDlg.addEventListener("click", function (ev) { if (ev.target === deployDlg) closeDeploy(); });
        deployDlg.addEventListener("close", function () {        // Esc 原生关闭也走这里（closeDeploy 的 open 早退拦不住这条路）
          moveToast(true);                                       // 部署弹窗已关：宿主回到详情弹窗或页面根
          if (dlg && dlg.open) lockScroll(true); else lockScroll(false);
        });
        document.body.appendChild(deployDlg);
      }
      var recipe = null;
      for (var i = 0; i < DATA.recipes.length; i++) if (DATA.recipes[i].id === id) { recipe = DATA.recipes[i]; break; }
      /* 提示词正文 i18n：en/ja 有译文用译文，缺失回退中文原文（技术记号逐字一致） */
      var lang = deployLang();
      var body = deployBodyOf(d);
      var bodyNote = deployBodyNote(d);
      deployDlg.innerHTML =
        '<div class="rz-deploy-dlg__frame" tabindex="-1">' +
        '<div class="rz-deploy-dlg__head"><div class="rz-deploy-dlg__bar"><p class="rz-deploy-dlg__kicker">部署提示词</p>' +
        '<button type="button" class="rz-iconbtn rz-deploy-dlg__x" data-rz-deploy-close="1" aria-label="关闭">' + icon("x", 20) + '</button></div>' +
        '<h3 class="rz-deploy-dlg__name" id="rz-deploy-title">' + esc(recipe ? recipe.name : id) + '</h3>' +
        '<p class="rz-deploy-dlg__note">交给本机 AI Agent（或工程师）执行：目标导向、环境自识别</p>' +
        '<p class="rz-deploy-dlg__note rz-deploy-dlg__meta"><span>更新</span> <time>' + esc(d.updated || "") + '</time>' + bodyNote + '</p></div>' +
        '<pre class="rz-deploy-dlg__pre" translate="no">' + esc(body) + '</pre>' +
        '<div class="rz-deploy-dlg__foot">' +
        '<button type="button" class="rz-btn rz-btn--ink" data-rz-deploy-copy="' + esc(id) + '">复制提示词</button>' +
        '<button type="button" class="rz-btn" data-rz-deploy-close="1">关闭</button></div></div>';
      deployDlg.querySelectorAll("[data-rz-deploy-copy]").forEach(function (b) {
        b.addEventListener("click", function () { copyText(body, window.RZ_I18N && RZ_I18N.lang !== 'zh' ? RZ_I18N.t("部署提示词已复制") : "部署提示词已复制", b); });
      });
      deployDlg.querySelectorAll("[data-rz-deploy-close]").forEach(function (b) { b.addEventListener("click", closeDeploy); });
      if (lang !== 'zh' && window.RZ_I18N && RZ_I18N.localize) RZ_I18N.localize(deployDlg); // 弹窗挂在 body 上，i18n 观察器不覆盖，手动本地化弹窗 chrome（PRE 正文已被 skip 保护）
      if (typeof deployDlg.showModal === "function") deployDlg.showModal(); else deployDlg.setAttribute("open", "");
      var depFrame = deployDlg.querySelector(".rz-deploy-dlg__frame");
      if (depFrame) depFrame.focus({ preventScroll: true });   // 同上：焦点落容器而非右上 X，避免打开即套焦点圈
      moveToast(true);
      lockScroll(true);
    }
    function closeDeploy() {
      if (!deployDlg || !deployDlg.open) return;
      deployDlg.close ? deployDlg.close() : deployDlg.removeAttribute("open");
      moveToast(true);
      if (dlg && dlg.open) lockScroll(true); else lockScroll(false);
    }
    function copiedConfigMsg(name) {
      var lang = deployLang();
      if (lang === 'ja') return name + ' の構成をコピーしました';
      if (lang === 'en') return 'Copied ' + name + ' configuration';
      return '已复制 ' + name + ' 的配置';
    }
    function copyText(str, ok, btn) {
      if (btn && !btn.__rzOrigLabel) btn.__rzOrigLabel = btn.getAttribute('aria-label') || btn.textContent.trim();   // 原标签只存一次：1.6s 内连续复制不会把「已复制」当原标签
      var origLabel = btn ? btn.__rzOrigLabel : '';
      function settle(done) {
        toast(done ? ok : (window.RZ_I18N && RZ_I18N.lang !== 'zh' ? RZ_I18N.t("复制失败，请手动选择文本") : "复制失败，请手动选择文本"));
        if (done && btn) {            // 按钮上的文案原位换成「已复制」，1.6 秒后换回来
          btn.setAttribute("data-copied", "true");
          btn.setAttribute('aria-label', window.RZ_I18N && RZ_I18N.lang !== 'zh' ? RZ_I18N.t('已复制') : '已复制');
          clearTimeout(btn.rzCopied);
          btn.rzCopied = setTimeout(function () { btn.removeAttribute("data-copied"); btn.setAttribute('aria-label', origLabel); }, 1600);
        }
      }
      function legacy() {            // 剪贴板接口不可用时的退路：textarea 要放进当前打开的对话框里，否则被模态遮罩挡成不可聚焦
        var ta = document.createElement("textarea"), done = false;
        var host = (deployDlg && deployDlg.open) ? deployDlg : (dlg.open ? dlg : root);
        ta.value = str;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        host.appendChild(ta);
        ta.select();
        try { done = document.execCommand("copy"); } catch (e) { done = false; }
        ta.parentNode.removeChild(ta);
        settle(done);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(str).then(function () { settle(true); }, legacy);
      } else legacy();
    }
    function configText(r, s) {       // 与「运行配置」tab 同一份展示数据：setup 行 + config facts + config sections（按当前界面语言）
      var lang = deployLang();
      var card = r.card ? CARDS[r.card] : null;
      var cfgBase = cfgHTML(s, '');
      var facts = cfgFactsOf(collectFacts(r, card), cfgBase);
      var secs = collectSections(card).config;
      var cap = (lang === 'en' ? ' (' : '（') + txt(captionOf(r, s)) + (lang === 'en' ? ')' : '）');
      var metaLine = lang === 'en' ? ("Hardware: " + hwCopyName(s, lang) + " | Task: " + (TASKS[r.task] || ""))
        : (lang === 'ja' ? ("ハードウェア：" + hwName(s) + "｜タスク：" + (TASKS[r.task] || ""))
        : ("机型：" + hwName(s) + "｜任务：" + (TASKS[r.task] || "")));
      var src = lang === 'en' ? "Source: Raytone local-inference benchmark " : (lang === 'ja' ? "出典：Raytone ローカル推論レシピ実測ランキング " : "来源：睿动AI 推理配方实测榜 ");
      var lines = [r.name + (r.variant ? " · " + r.variant : ""),
              s.headline.text + " " + s.headline.unit + cap,
              txt(s.engine_label_html + s.setup_html) + (s.detail_html ? "\n  " + txt(s.detail_html) : ""),
              metaLine];
      facts.forEach(function (f) { lines.push(factPlain(f, lang)); });
      secs.forEach(function (sec) { lines.push(sectionPlain(sec)); });
      lines.push(src + linkFor(r.id));
      return lines.join("\n");
    }

    /* ------------------------------------------------------------ 首屏数据景观 */
    function buildHero() {
      var models = $('[data-rz-hero-models]');
      if (!models) return;
      var none = { task: "", hw: "", engine: "", q: "" };
      var top = sortItems(poolFor("decode").map(function (r) { return { r: r, s: activeSetup(r, none) }; }), "decode").slice(0, 6);
      models.innerHTML = top.map(function (it, i) {
        return '<div class="rz-landmark" data-rz-landmark="' + i + '"><span class="rz-landmark__pin"></span><span class="rz-landmark__stem"></span>' +
          '<div class="rz-landmark__tag">' + logoHTML(it.r, true) + '<span class="rz-landmark__name">' + esc(it.r.name) +
          '</span><span class="rz-landmark__value">' + esc(it.s.headline.text) + '<small>' + esc(it.s.headline.unit) + '</small></span></div></div>';
      }).join('');
      if (top.length) {
        var peak = $('[data-rz-peak]'), name = $('[data-rz-peak-name]'), unit = $('[data-rz-peak-unit]'), scenePeak = $('[data-rz-scene-peak]');
        if (peak) peak.textContent = top[0].s.headline.text;
        if (name) name.textContent = top[0].r.name;
        if (unit) unit.textContent = top[0].s.headline.unit;
        if (scenePeak) scenePeak.setAttribute('aria-label', top[0].r.name + '，' + top[0].s.headline.text + ' ' + top[0].s.headline.unit);
      }
      if (window.RZ_LANDSCAPE) window.RZ_LANDSCAPE.mount($('[data-rz-landscape]'));
    }
    function heroData() {             // 底部统计只计数一次；峰值由场景时间轴带动循环。
      if (REDUCE) return;
      var delay = 120;
      var heroCounts = $all(".rz-hero [data-rz-count]");
      if (heroCounts.length && DATA.meta && DATA.meta.stats && DATA.meta.stats.n != null) heroCounts[0].textContent = String(DATA.meta.stats.n);
      heroCounts.forEach(function (n, i) { setTimeout(function () { countUp(n); }, delay + i * 35); });
    }

    function notesHover() {           // 一个共享底板跟随 1–4 条说明，重定向时从当前插值位置平滑接续。
      var list = $('.rz-notes-list');
      if (!list || list.rzHover) return;
      list.rzHover = true;
      var highlight = el('span', 'rz-notes-highlight'), current = null, primed = false;
      highlight.setAttribute('aria-hidden', 'true');
      list.insertAdjacentElement('beforebegin', highlight);
      var region = list.parentElement;
      function place(note) {
        if (!note || !list.contains(note)) return;
        var a = note.getBoundingClientRect(), b = region.getBoundingClientRect();
        if (current && current !== note) current.classList.remove('is-hovered');
        current = note;
        highlight.style.setProperty('--note-y', (a.top - b.top) + 'px');
        highlight.style.setProperty('--note-h', a.height + 'px');
        highlight.style.setProperty('--note-w', a.width + 'px');
        highlight.style.setProperty('--note-x', (a.left - b.left) + 'px');
        if (!primed) {
          // First place the hidden surface at the row; later moves continue from its current position.
          highlight.style.transition = 'none';
          highlight.getBoundingClientRect();
          highlight.style.removeProperty('transition');
          primed = true;
        }
        region.classList.add('has-note-hover');
        note.classList.add('is-hovered');
      }
      list.addEventListener('pointerover', function (ev) {
        if (ev.pointerType === 'touch') return;
        var note = ev.target.closest('.rz-note');
        if (note !== current) place(note);
      });
      list.addEventListener('pointerleave', function () {
        region.classList.remove('has-note-hover');
        if (current) current.classList.remove('is-hovered');
        current = null;
      });
      window.addEventListener('resize', function () { if (current) place(current); }, {passive:true});
      if (window.ResizeObserver) new ResizeObserver(function () { if (current) place(current); }).observe(list);
    }

    /* ------------------------------------------------------------ 渲染 */
    function render(anim) {           // anim＝要不要让人看见来路（筛选、搜索之后）；首次加载和恢复状态时不播
      closeEngine(false);
      var pool = poolFor(state.tab);
      $all("[data-rz-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-rz-panel") !== state.tab; });
      var panel = $('[data-rz-panel="' + state.tab + '"]'), res = $("[data-rz-result]");
      updateTabs(anim);
      var input = $("[data-rz-q]");
      if (input && input.value !== state.q && document.activeElement !== input) input.value = state.q;
      searchFieldState();
      $all("[data-rz-view]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-rz-view") === state.view ? "true" : "false"); });
      placeSeg(anim);
      var opts = optsFor(state.tab);
      FACETS.forEach(function (f) {        // 机型 / 引擎：本视图没有的维度整行隐藏
        var facet = f[0], row = $('[data-rz-row="' + facet + '"]'), box = $('[data-rz-chips="' + facet + '"]');
        if (!row || !box) return;
        row.hidden = !opts[facet].length;
        if (!opts[facet].length) return;
        var n = facetCounts(pool, state, facet);
        var label = facet === "hw" ? hwLabel : function (k) { return ENGINES[k] || k; };
        box.innerHTML = chipHTML(facet, "", "全部", n.all, !state[facet]) + opts[facet].map(function (k) {
          return chipHTML(facet, k, esc(label(k)), n[k] || 0, state[facet] === k);
        }).join("");
      });
      renderEngine(pool);
      var reset = $('[data-rz-clear]');
      if (reset) reset.hidden = !(state.hw || state.engine || state.q);
      var sortNote = $('.rz-sortnote');
      if (sortNote) sortNote.textContent = state.task ? (state.task === 'llm' ? '按单流解码速度排序 ↓' : (state.task === 'image' || state.task === 'music' || state.task === 'video' ? '按单流生成耗时排序 ↑' : '按单流时延排序 ↑')) : '按任务分组 · 组内性能排序';
      var act = $("[data-rz-active]");
      if (act) act.innerHTML = activeHTML();
      if (!panel) return;
      var items = sortItems(pool.filter(function (r) { return recipeOk(r, state); }).map(function (r) { return { r: r, s: activeSetup(r, state) }; }), state.tab);
      var view = narrow.matches ? "cards" : state.view;
      if (!items.length) panel.innerHTML = emptyHTML();
      else if (view === "table") {
        panel.innerHTML = tableHTML(items);
        if (anim) M.enter(panel.querySelector('.rz-tw'), { distance: 6, feel: 'glide' });
      }
      else {
        var firsts = anim ? measureCards(panel) : null, moves = [];   // 先量后改：留下的卡片才知道从哪里滑过来
        panel.innerHTML = "";
        panel.appendChild(groupsHTML(items, firsts, moves));
        if (anim) playCards(moves);
      }
      var shownCfg = items.reduce(function (n, it) { return n + setupCount(it.r, state); }, 0);
      var totalCfg = pool.filter(function (r) { return !state.task || r.task === state.task; })
        .reduce(function (n, r) { return n + setupCount(r, state); }, 0);
      if (res) res.textContent = resultText(shownCfg, totalCfg);
      markWarn(panel);
      root.setAttribute("data-rz-state", "ready");
      sync();
    }

    function init() {
      var bd = $('[data-rz-part="boards"]');
      if (bd) bd.innerHTML = shellHTML();
      document.documentElement.classList.remove("rz-loading");
      buildHero();
      notesHover();
      if (window.RZ_GRADIENT_COVER) window.RZ_GRADIENT_COVER.mount($('[data-rz-gradient-cover]'));

      dlg.addEventListener("click", function (ev) {       // 点遮罩关闭（对话框自身没有内边距，点到它就是点到遮罩）
        if (ev.target === dlg && !closing) closeDialog();
      });
      dlg.addEventListener("cancel", function (ev) {      // Esc：先收回那一项，再关
        ev.preventDefault();
        closeDialog();
      });
      dlg.addEventListener("close", function () {
        resetDetailMotion();
        var r = curRecipe();
        stack = [];
        lockScroll(false);
        clearHash();
        moveToast(false);
        var target = opener && document.contains(opener) ? opener : (r ? findOpener(r.id) : null);
        opener = null;
        // 延后一个任务：Chrome 关闭模态对话框后会把焦点异步归还给开窗前的元素，
        // 且该原生归还排在 close 事件之后 —— 同步 focus() 会被它盖掉（hash 直达时归还目标=body）。
        if (target) setTimeout(function () { if (document.contains(target)) target.focus({ preventScroll: true }); }, 0);
      });
      var reflow = function () {     // 字体加载完、窗口变了：标签宽度会变，滑块重新对位（不播动画）
        resetDetailMotion();
        var sel = $("[data-rz-tabs] .rz-tab[aria-pressed=\"true\"]");
        if (sel) moveInk(sel, null);
        segPrev = null;
        placeSeg(false);
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(reflow);
      window.addEventListener("resize", function () { clearTimeout(init.rzT); init.rzT = setTimeout(reflow, 120); });
      if (narrow.addEventListener) narrow.addEventListener("change", function () { render(false); });
    }

    /* ------------------------------------------------------------ 事件（全部委托，重绘后不用重绑） */
    root.addEventListener("click", function (ev) {
      var t = ev.target, hit, v, r1, s1, r2, r3, r4;
      if (!(t instanceof Element) || !root.contains(t)) return;
      if (closing && dlg.contains(t)) return;             // 对话框正在收回
      if (t.closest('.rz-search__field') && !t.closest('button')) {
        $('[data-rz-q]').focus({preventScroll:true});
        if (!$('[data-rz-search]').classList.contains('is-open')) showSearch();
        return;
      }
      if ((hit = t.closest('[data-rz-search-option]'))) {
        chooseSearch(Number(hit.getAttribute('data-rz-search-option')));
      } else if (t.closest('[data-rz-search-clear]')) {
        clearSearch();
      } else if ((hit = t.closest('[data-rz-engine-trigger]'))) {
        hit.getAttribute('aria-expanded') === 'true' ? closeEngine(true) : openEngine();
      } else if ((hit = t.closest('[data-rz-engine-option]'))) {
        chooseEngine(engineItems().indexOf(hit));
      } else if ((hit = t.closest('[data-rz-detail-tab]'))) {
        switchDetailTab(hit.getAttribute('data-rz-detail-tab'));
      } else if ((hit = t.closest("[data-rz-f]"))) {
        closeSearch();
        closeEngine(false);
        if (hit.getAttribute('aria-disabled') === 'true') return;
        clearTimeout(searchTimer);
        var pendingInput = $('[data-rz-q]');
        if (pendingInput) state.q = pendingInput.value.trim().slice(0, 60);
        var facet = hit.getAttribute("data-rz-f");
        v = hit.getAttribute("data-rz-v") || "";
        if (facet === "task") {                        // 任务行 = 导航（含文本生成 / 解码榜）：单选，点了就切
          if (state.task !== v) setTask(v);
        } else state[facet] = state[facet] === v ? "" : v;
        render(true);
      } else if (t.closest("[data-rz-qclear]")) {
        clearTimeout(searchTimer);
        state.q = "";
        var qi = $("[data-rz-q]");
        if (qi) qi.value = "";
        closeSearch();
        render(true);
      } else if ((hit = t.closest("[data-rz-view]"))) {
        state.view = hit.getAttribute("data-rz-view");
        render(true);
      } else if (t.closest("[data-rz-clear]")) {
        closeSearch();
        clearTimeout(searchTimer);
        clearFilters();
        render(true);
      } else if ((hit = t.closest("a[data-board]"))) {
        ev.preventDefault();
        var b = hit.getAttribute("data-board");        // 兼容注记里的旧 data-board 链接：一律回到全部视图
        clearFilters();
        setTask(b === "decode" ? "llm" : "");
        render(false);
        var sec = document.getElementById("recipes");
        if (sec && sec.scrollIntoView) sec.scrollIntoView({ block: "start" });
      } else if ((hit = t.closest("[data-rz-setup]"))) {
        r1 = byId.get(cur().id);
        s1 = r1.setups.find(function (x) { return x.id === hit.getAttribute("data-rz-setup"); });
        if (s1 && s1 !== cur().setup) {                // 切换档位：详情里的数字从旧值滚到新值，列表里那张卡同步
          picked[r1.id] = s1.id;
          cur().setup = s1;
          renderDialog(true);
          render(true);
        }
      } else if (t.closest("[data-rz-close]")) {
        closeDialog();
      } else if ((hit = t.closest("[data-rz-copy]"))) {
        r4 = curRecipe();
        var copyKind = hit.getAttribute("data-rz-copy");
        if (copyKind === "config" && r4 && cur().setup) copyText(configText(r4, cur().setup), copiedConfigMsg(r4.name), hit);
        else if (copyKind === "deploy" && r4) copyDeployGuide(r4.id, hit);
        else if (r4) copyText(linkFor(r4.id), "已复制链接", hit);
      } else if ((hit = t.closest("[data-rz-deploy]"))) {
        ev.preventDefault();
        ev.stopPropagation();
        var depId = hit.getAttribute("data-rz-deploy");
        deploySeq += 1;
        var depSeq = deploySeq;
        window.ensureDeployData(depId, function (ok) {       // 正文懒加载：注册表+按模型分文件，扩展只加文件不改本文件
          if (depSeq !== deploySeq) return;                  // 迟到的旧请求：已被更新的点击取代，丢弃
          if (ok) openDeployPrompt(depId, hit);
          else toast(window.RZ_I18N && RZ_I18N.lang !== 'zh' ? RZ_I18N.t("部署提示词加载失败") : "部署提示词加载失败");
        });
      } else if ((hit = t.closest("a[href^='http']")) && !hit.closest(".rz-sites")) {
        hit.target = "_blank";                               // 数据里的外链一律新开页；顶栏三站切换按钮除外（同窗口）
        hit.rel = "noopener";
      } else if ((hit = t.closest("[data-rz-open]"))) {
        ev.preventDefault();
        openRecipe(hit.getAttribute("data-rz-open"), hit);
      } else if ((hit = t.closest("tr[data-rz-id]"))) {
        openRecipe(hit.getAttribute("data-rz-id"), hit.querySelector("[data-rz-open]") || null);
      }
    });

    root.addEventListener('keydown', function (ev) {
      var target = ev.target;
      if (target.matches('[data-rz-q]') && !ev.isComposing && !searchComposing) {
        var searchOpen = $('[data-rz-search]').classList.contains('is-open');
        if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
          if (!searchOpen) {
            showSearch();
            if (searchChoices.length && $('[data-rz-search]').classList.contains('is-open')) {
              ev.preventDefault(); markSearch(ev.key === 'ArrowDown' ? 0 : searchChoices.length-1,false);
            }
            return;
          }
          if (searchOpen && searchChoices.length) {
            ev.preventDefault();
            markSearch((searchActive + (ev.key === 'ArrowDown' ? 1 : -1) + searchChoices.length) % searchChoices.length,false);
          }
          return;
        }
        if (ev.key === 'Enter') {
          ev.preventDefault();
          if (searchOpen && searchActive >= 0) chooseSearch(searchActive);
          else { clearTimeout(searchTimer); state.q = target.value.trim().slice(0,60); closeSearch(); render(true); }
          return;
        }
        if (ev.key === 'Escape') {
          ev.preventDefault(); ev.stopPropagation();
          if (searchOpen) closeSearch(); else if (target.value) clearSearch();
          return;
        }
        if (ev.key === 'Tab') closeSearch();
      }
      if (target.closest('.rz-engine')) {
        var open = $('[data-rz-engine-trigger]').getAttribute('aria-expanded') === 'true';
        var items = engineItems(), index = engineActive;
        if (!open && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) { ev.preventDefault(); openEngine(); return; }
        if (!open) return;
        if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); closeEngine(true); return; }
        if (ev.key === 'Tab') { closeEngine(true); return; }
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); chooseEngine(engineActive); return; }
        if (ev.key === 'ArrowDown') index = Math.min(items.length-1,index+1);
        else if (ev.key === 'ArrowUp') index = Math.max(0,index-1);
        else if (ev.key === 'Home') index = 0;
        else if (ev.key === 'End') index = items.length-1;
        else if (ev.key.length === 1 && !ev.metaKey && !ev.ctrlKey) {
          engineTyped += ev.key.toLowerCase();
          clearTimeout(engineTypeTimer); engineTypeTimer = setTimeout(function () { engineTyped = ''; },600);
          var found = items.findIndex(function (x) { return x.textContent.trim().toLowerCase().indexOf(engineTyped) === 0; });
          if (found >= 0) index = found;
        } else return;
        ev.preventDefault(); markEngine(index); return;
      }
      var detailButton = target.closest('[data-rz-detail-tab]');
      if (detailButton && /^(ArrowLeft|ArrowRight|Home|End)$/.test(ev.key)) {
        ev.preventDefault();
        var detailButtons = $all('[data-rz-detail-tab]'), current = detailButtons.indexOf(detailButton);
        var nextIndex = ev.key === 'Home' ? 0 : ev.key === 'End' ? detailButtons.length-1 : (current + (ev.key === 'ArrowRight' ? 1 : -1) + detailButtons.length) % detailButtons.length;
        switchDetailTab(detailButtons[nextIndex].getAttribute('data-rz-detail-tab')); return;
      }
      if (!dlg.open && ((ev.key === '/' && !target.matches('input, textarea, select, [contenteditable="true"]')) || ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k'))) {
        ev.preventDefault();
        $('[data-rz-q]').focus();
      }
      var taskButton = target.closest('[data-rz-tabs] .rz-tab');
      var viewButton = target.closest('[data-rz-view]');
      if (!taskButton && !viewButton) return;
      var direction = /^(ArrowRight|ArrowDown)$/.test(ev.key) ? 1 : /^(ArrowLeft|ArrowUp)$/.test(ev.key) ? -1 : 0;
      if (!direction && ev.key !== 'Home' && ev.key !== 'End') return;
      ev.preventDefault();
      var buttons = $all(taskButton ? '[data-rz-tabs] .rz-tab' : '[data-rz-view]');
      var index = ev.key === 'Home' ? 0 : ev.key === 'End' ? buttons.length - 1 : (buttons.indexOf(target.closest('button')) + direction + buttons.length) % buttons.length;
      var next = buttons[index];
      if (taskButton) setTask(next.getAttribute('data-rz-v'));
      else state.view = next.getAttribute('data-rz-view');
      render(true);
      next.focus({ preventScroll: true });
    });

    root.addEventListener("input", function (ev) {         // 中文输入完成后再筛选；候选列表立即响应，主榜保留 180ms 防抖。
      var input = ev.target instanceof Element ? ev.target.closest("[data-rz-q]") : null;
      if (!input) return;
      if (ev.isComposing || searchComposing) { searchFieldState(); return; }
      queueSearch(input);
    });
    root.addEventListener('compositionstart',function (ev) { if (ev.target.matches('[data-rz-q]')) { searchComposing = true; clearTimeout(searchTimer); closeSearch(); } });
    root.addEventListener('compositionend',function (ev) { if (ev.target.matches('[data-rz-q]')) { searchComposing = false; queueSearch(ev.target); } });
    root.addEventListener('focusin',function (ev) { if (ev.target.matches('[data-rz-q]')) showSearch(); });
    root.addEventListener('focusout',function (ev) {
      var search = ev.target.closest('[data-rz-search]');
      if (search && !search.contains(ev.relatedTarget)) closeSearch();
    });
    root.addEventListener('mousedown',function (ev) { if (ev.target.closest('[data-rz-search-menu]')) ev.preventDefault(); });

    document.addEventListener('pointerdown', function (ev) {
      if (!document.contains(root)) return;
      if (!ev.target.closest('.rz-engine')) closeEngine(false);
      if (!ev.target.closest('[data-rz-search]')) closeSearch();
    },true);
    root.addEventListener('pointermove', function (ev) {
      var item = ev.target.closest('[data-rz-engine-option]');
      if (item) { var index = engineItems().indexOf(item); if (index !== engineActive) markEngine(index); }
      var searchOption = ev.target.closest('[data-rz-search-option]');
      if (searchOption && ev.pointerType !== 'touch') {
        var searchIndex = Number(searchOption.getAttribute('data-rz-search-option'));
        if (searchIndex !== searchActive) markSearch(searchIndex,false);
      }
    });

    var api = { root: root, state: state, render: render, open: openRecipe, onHash: onHash };
    root.rzInstance = api;
    mounted.push(api);
    readURL();
    init();
    render(false);
    onHash();
    if (state.task && !location.hash) {    // ?task=music 直达：布局与入场动效落位后再定位，避免停在页首
      try { history.scrollRestoration = "manual"; } catch (e) { /* 忽略 */ }
      scheduleReveal();
    }
    heroData();
    return api;
  }

  window.RZ_RECIPES = { data: DATA, mount: mount };   // 调试与自动化断言用
  mount(document.getElementById("rz"));
})();
