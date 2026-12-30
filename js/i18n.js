/* spark/benchmark/js/i18n.js — zh/en/ja layer.
   Loaded after the data files and before app.js. On ?lang=en or ?lang=ja it
   translates the data in place, then localizes the static shell and any DOM the
   app renders. */
(function () {
  'use strict';
  var EN = window.RZ_I18N_EN || { exact: {}, ui: {}, meta: {} };
  var JA = window.RZ_I18N_JA || { exact: {}, ui: {}, meta: {} };
  var CJK = /[㐀-鿿]/;
  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem('rz-lang'); } catch (e) { /* private mode */ }
  var lang = String(params.get('lang') || saved || 'zh').toLowerCase();
  if (lang !== 'zh' && lang !== 'en' && lang !== 'ja') lang = 'zh';
  try { localStorage.setItem('rz-lang', lang); } catch (e) { /* private mode */ }
  var DICT = lang === 'ja' ? JA : EN;

  function tr(s) {
    if (!s || !CJK.test(s)) return s;
    if (DICT.exact && DICT.exact[s]) return DICT.exact[s];
    var m = /^配方v([\w.]+)$/.exec(s);
    if (m) return (lang === 'ja' ? 'レシピ v' : 'Recipe v') + m[1];
    return s;
  }

  function mergeMeta(meta) {
    if (!meta || !DICT.meta) return;
    var m = DICT.meta;
    if (m.copy && meta.copy) {
      Object.keys(m.copy).forEach(function (k) {
        if (k === 'kpi') return;
        meta.copy[k] = m.copy[k];
      });
      if (m.copy.kpi) meta.copy.kpi = m.copy.kpi;
    }
    if (m.copy && m.copy.kpi && meta.kpi) {
      var byId = {};
      m.copy.kpi.forEach(function (x) { byId[x.id] = x; });
      meta.kpi.forEach(function (x) {
        var e = byId[x.id];
        if (e) { if (e.label) x.label = e.label; if (e.hint) x.hint = e.hint; }
      });
    }
    if (m.tasks && meta.tasks) Object.keys(m.tasks).forEach(function (k) { if (meta.tasks[k] != null) meta.tasks[k] = m.tasks[k]; });
    if (m.boards && meta.boards) Object.keys(m.boards).forEach(function (k) {
      if (meta.boards[k]) { meta.boards[k].label = m.boards[k].label; meta.boards[k].caption = m.boards[k].caption; }
    });
    if (m.notes && meta.notes) m.notes.forEach(function (text, i) { if (meta.notes[i]) meta.notes[i].html = text; });
    if (m.callout && meta.callout) Object.keys(m.callout).forEach(function (k) { meta.callout[k] = m.callout[k]; });
    if (m.links && meta.links) Object.keys(m.links).forEach(function (k) { meta.links[k] = m.links[k]; });
    if (m.engines && meta.engines) Object.keys(m.engines).forEach(function (k) { meta.engines[k] = m.engines[k]; });
    if (meta.engines) Object.keys(meta.engines).forEach(function (k) { if (CJK.test(meta.engines[k])) meta.engines[k] = tr(meta.engines[k]); });
    if (meta.tasks) Object.keys(meta.tasks).forEach(function (k) { if (CJK.test(meta.tasks[k])) meta.tasks[k] = tr(meta.tasks[k]); });
    if (meta.boards) Object.keys(meta.boards).forEach(function (k) { var b = meta.boards[k]; if (b) { if (CJK.test(b.label || '')) b.label = tr(b.label); if (CJK.test(b.caption || '')) b.caption = tr(b.caption); } });
  }

  function applyData() {
    if (lang === 'zh') return;
    var D = window.RZ_DATA;
    if (!D) return;
    mergeMeta(D.meta);
    function trItems(items) {
      return (items || []).map(function (x) {
        if (typeof x === 'string') return tr(x);
        return { html: tr(x.html), items: x.items && x.items.length ? trItems(x.items) : (x.items || []) };
      });
    }
    function trBlocks(blocks) {
      return (blocks || []).map(function (b) {
        if (b.t === 'p' || b.t === 'quote') return { t: b.t, html: tr(b.html) };
        if (b.t === 'ul' || b.t === 'ol') return { t: b.t, items: trItems(b.items) };
        if (b.t === 'table') return { t: 'table', head: (b.head || []).map(tr), rows: (b.rows || []).map(function (row) { return row.map(tr); }) };
        if (b.t === 'code') return { t: 'code', text: tr(b.text) };
        return b;
      });
    }
    function trSection(sec) {
      var rawH = (sec && (sec.h_html || sec.title)) || '';   // 原始中文标题：app.js sectionZone 按它分类（译文标题不能当分类键）
      if (sec && sec.html !== undefined) { var o0 = { title: tr(sec.title || sec.h_html || ''), html: tr(sec.html), _h0: rawH }; if (sec.level !== undefined) o0.level = sec.level; return o0; }
      var out = { _h0: rawH };
      if (sec.h_html !== undefined) out.h_html = tr(sec.h_html);
      if (sec.title !== undefined) out.title = tr(sec.title);
      if (sec.level !== undefined) out.level = sec.level;
      if (sec.blocks) out.blocks = trBlocks(sec.blocks);
      if (sec.items) out.items = trItems(sec.items);
      return out;
    }
    (D.recipes || []).forEach(function (r) {
      r.name = tr(r.name);
      r.variant = tr(r.variant);
      r.sub = tr(r.sub);
      r.caption = tr(r.caption);
      if (r.config) {
        r.config.engine_html = tr(r.config.engine_html);
        r.config.setup_html = tr(r.config.setup_html);
        r.config.detail_html = tr(r.config.detail_html);
      }
      (r.facts || []).forEach(function (f) { f._k0 = f.k; f.k = tr(f.k); f.v_html = tr(f.v_html); if (f.items_html && f.items_html.length) f.items_html = f.items_html.map(function (x) { return typeof x === 'string' ? tr(x) : { html: tr(x.html), items: x.items && x.items.length ? trItems(x.items) : (x.items || []) }; }); });
      if (r.notes_html) r.notes_html = r.notes_html.map(tr);
      if (r.index) Object.keys(r.index).forEach(function (k) { r.index[k] = tr(r.index[k]); });
      (r.setups || []).forEach(function (s) {
        if (s.headline) { s.headline.caption = tr(s.headline.caption); s.headline.unit = tr(s.headline.unit); }
        if (r.headline) { r.headline.caption = tr(r.headline.caption); r.headline.unit = tr(r.headline.unit); }
        s.setup_html = tr(s.setup_html);
        s.detail_html = tr(s.detail_html);
        s.engine_label_html = tr(s.engine_label_html);
      });
    });
    Object.keys(D.cards || {}).forEach(function (k) {
      var c = D.cards[k];
      c.title = tr(c.title);
      (c.facts || []).forEach(function (f) {
        f._k0 = f.k;
        f.k = tr(f.k);
        f.v_html = tr(f.v_html);
        if (f.items_html) f.items_html = f.items_html.map(tr);
      });
      if (c.highlights_html) c.highlights_html = c.highlights_html.map(tr);
      if (c.sections) c.sections = c.sections.map(trSection);
    });
  }

  var UI = DICT.ui || {};
  if (lang === 'en') {
    UI['找到'] = 'Found'; UI['显示'] = 'Showing'; UI['共'] = 'Total'; UI['（共'] = '(of';
    UI['组内第'] = 'Rank'; UI['台'] = '×'; UI['已复制'] = 'Copied'; UI['实测日期'] = 'Measured';
    UI['注意'] = 'Note'; UI['速度条刻度'] = 'Meter scale';
    UI['部署模型'] = 'Deploy'; UI['查看详情'] = 'View details'; UI['部署提示词'] = 'Deploy Prompt'; UI['复制提示词'] = 'Copy prompt'; UI['复制部署指南'] = 'Copy deploy guide';
    UI['关闭'] = 'Close'; UI['复制失败，请手动选择文本'] = 'Copy failed — please select the text manually.'; UI['部署提示词已复制'] = 'Deploy prompt copied'; UI['更新'] = 'Updated'; UI['部署提示词加载失败'] = 'Failed to load the deploy prompt. Please retry.'; UI['无MTP单流'] = 'No-MTP single-stream'; UI['无MTP 单流'] = 'No-MTP single-stream';
    UI['交给本机 AI Agent（或工程师）执行：目标导向、环境自识别'] = 'Hand this prompt to a local AI agent (or an engineer): goal-oriented, environment self-detecting.';
  } else if (lang === 'ja') {
    UI['找到'] = '該当'; UI['显示'] = '表示中'; UI['共'] = '合計'; UI['（共'] = '（全';
    UI['组内第'] = 'グループ内'; UI['台'] = '台'; UI['已复制'] = 'コピーしました'; UI['实测日期'] = '測定日';
    UI['注意'] = '注記'; UI['速度条刻度'] = 'メーター目盛り';
    UI['部署模型'] = 'デプロイ'; UI['查看详情'] = '詳細を見る'; UI['部署提示词'] = 'デプロイ用プロンプト'; UI['复制提示词'] = 'プロンプトをコピー'; UI['复制部署指南'] = 'デプロイガイドをコピー';
    UI['关闭'] = '閉じる'; UI['复制失败，请手动选择文本'] = 'コピーに失敗しました。手動でテキストを選択してください。'; UI['部署提示词已复制'] = 'デプロイ用プロンプトをコピーしました'; UI['更新'] = '更新'; UI['部署提示词加载失败'] = 'デプロイ用プロンプトの読み込みに失敗しました。再試行してください。'; UI['无MTP单流'] = '非MTP単流'; UI['无MTP 单流'] = '非MTP単流';
    UI['交给本机 AI Agent（或工程师）执行：目标导向、环境自识别'] = 'このプロンプトをローカルの AI エージェント（またはエンジニア）に渡して実行します：目標指向・環境自己検出。';
  }
  var EN_PATTERNS = [
    [/^· 无MTP单流 (.+?)（上游 E32 自报）$/, '· No-MTP single-stream $1 (upstream E32 self-report)'],
    [/^· 无MTP单流 (.+?)（社区自报）$/, '· No-MTP single-stream $1 (community self-report)'],
    [/^· 无MTP单流 (.+)$/, '· No-MTP single-stream $1'],
    [/^无MTP单流 (.+?)（上游 E32 自报）$/, 'No-MTP single-stream $1 (upstream E32 self-report)'],
    [/^无MTP单流 (.+?)（社区自报）$/, 'No-MTP single-stream $1 (community self-report)'],
    [/^无MTP单流 (.+?)（上游 E32 自报）(.*)$/, 'No-MTP single-stream $1 (upstream E32 self-report)$2'],
    [/^无MTP单流 (.+?)（社区自报）(.*)$/, 'No-MTP single-stream $1 (community self-report)$2'],
    [/无MTP单流 (.+?)（上游 E32 自报）/, 'No-MTP single-stream $1 (upstream E32 self-report)'],
    [/无MTP单流 (.+?)（社区自报）/, 'No-MTP single-stream $1 (community self-report)'],
    [/^无MTP单流 (.+)$/, 'No-MTP single-stream $1'],
    [/^(.+?)（上游 E32 自报）$/, '$1 (upstream E32 self-report)'],
    [/^(.+?)（社区自报）$/, '$1 (community self-report)'],
    [/^查看 (.+) 的实测详情$/, 'View details: $1'],
    [/^组内第 (\d+) 名$/, 'Rank $1 in group'],
    [/^找到 (\d+) 组匹配配置$/, 'Found $1 matching configurations'],
    [/^显示 (\d+) 组配置（共 (\d+) 组配置，已筛选）$/, 'Showing $1 of $2 configurations (filtered)'],
    [/^显示 (\d+) 组配置$/, 'Showing $1 configurations'],
    [/^(\d+) 组配置$/, '$1 configurations'],
    [/^(\d+) 种配置$/, '$1 configurations'],
    [/^(\d+) 组配置，已筛选）$/, '$1 configurations, filtered)'],
    [/^(\d+) 组配置（共 $/, '$1 configurations (of '],
    [/^(\d+) 名$/, 'No. $1'],
    [/^组内第 /, 'Rank '],
    [/^全部配置$/, 'All configurations'],
    [/^全部引擎$/, 'All engines'],
    [/^(\d+) 组运行配置，覆盖 RTX Spark、DGX Spark 与 Jetson AGX Thor。$/, '$1 runtime configurations across RTX Spark, DGX Spark, and Jetson AGX Thor.'],
    [/^共 (\d+) 组配置$/, 'Total $1 configurations'],
    [/^共 (\d+) (.*)$/, 'Total $1 $2'],
    [/^越高越好 · 速度条刻度 0–(\d+) tok\/s$/, 'Higher is better · meter scale 0–$1 tok/s'],
    [/^越低越好 · 速度条刻度 0–(\d+) tok\/s$/, 'Lower is better · meter scale 0–$1 tok/s'],
    [/^越高越好(.*)$/, 'Higher is better$1'],
    [/^越低越好(.*)$/, 'Lower is better$1'],
    [/^去掉筛选：(.+)$/, function (m, x) { return 'Remove filter: ' + translateAttr(x); }],
    [/ · 速度条刻度 0–(\d+) tok\/s/, ' · meter scale 0–$1 tok/s'],
    [/(\d+) 台 /, '$1× '],
    [/ · 解码$/, ' · decode']
  ];
  var JA_PATTERNS = [
    [/^· 无MTP单流 (.+?)（上游 E32 自报）$/, '· 非MTP単流 $1（上流 E32 自報）'],
    [/^· 无MTP单流 (.+?)（社区自报）$/, '· 非MTP単流 $1（コミュニティ自報）'],
    [/^· 无MTP单流 (.+)$/, '· 非MTP単流 $1'],
    [/^无MTP单流 (.+?)（上游 E32 自报）$/, '非MTP単流 $1（上流 E32 自報）'],
    [/^无MTP单流 (.+?)（社区自报）$/, '非MTP単流 $1（コミュニティ自報）'],
    [/^无MTP单流 (.+?)（上游 E32 自报）(.*)$/, '非MTP単流 $1（上流 E32 自報）$2'],
    [/^无MTP单流 (.+?)（社区自报）(.*)$/, '非MTP単流 $1（コミュニティ自報）$2'],
    [/无MTP单流 (.+?)（上游 E32 自报）/, '非MTP単流 $1（上流 E32 自報）'],
    [/无MTP单流 (.+?)（社区自报）/, '非MTP単流 $1（コミュニティ自報）'],
    [/^无MTP单流 (.+)$/, '非MTP単流 $1'],
    [/^(.+?)（上游 E32 自报）$/, '$1（上流 E32 自報）'],
    [/^(.+?)（社区自报）$/, '$1（コミュニティ自報）'],
    [/^查看 (.+) 的实测详情$/, '$1 の実測詳細を見る'],
    [/^组内第 (\d+) 名$/, 'グループ内 $1 位'],
    [/^找到 (\d+) 组匹配配置$/, '$1 件の一致構成'],
    [/^显示 (\d+) 组配置（共 (\d+) 组配置，已筛选）$/, '表示中 $1 / 全 $2 構成（絞り込み済み）'],
    [/^显示 (\d+) 组配置$/, '表示中 $1 構成'],
    [/^(\d+) 组配置$/, '$1 構成'],
    [/^(\d+) 种配置$/, '$1 構成'],
    [/^(\d+) 组配置，已筛选）$/, '$1 構成、絞り込み済み）'],
    [/^(\d+) 组配置（共 $/, '$1 構成（全 '],
    [/^(\d+) 名$/, '$1 位'],
    [/^组内第 /, 'グループ内 '],
    [/^全部配置$/, 'すべての構成'],
    [/^全部引擎$/, 'すべてのエンジン'],
    [/^(\d+) 组运行配置，覆盖 RTX Spark、DGX Spark 与 Jetson AGX Thor。$/, 'RTX Spark・DGX Spark・Jetson AGX Thor にわたる $1 の実行構成。'],
    [/^共 (\d+) 组配置$/, '合計 $1 構成'],
    [/^共 (\d+) (.*)$/, '合計 $1 $2'],
    [/^越高越好 · 速度条刻度 0–(\d+) tok\/s$/, '高いほど良い · メーター目盛り 0–$1 tok/s'],
    [/^越低越好 · 速度条刻度 0–(\d+) tok\/s$/, '低いほど良い · メーター目盛り 0–$1 tok/s'],
    [/^越高越好(.*)$/, '高いほど良い$1'],
    [/^越低越好(.*)$/, '低いほど良い$1'],
    [/^去掉筛选：(.+)$/, function (m, x) { return 'フィルタを解除：' + translateAttr(x); }],
    [/ · 速度条刻度 0–(\d+) tok\/s/, ' · メーター目盛り 0–$1 tok/s'],
    [/ · 解码$/, ' · デコード']
  ];
  var PATTERNS = lang === 'ja' ? JA_PATTERNS : EN_PATTERNS;

  function translateUI(s) {
    if (!s || !CJK.test(s)) return s;
    if (DICT.exact && DICT.exact[s] != null) return DICT.exact[s];
    if (UI[s] != null) return UI[s];
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(s)) {
        if (typeof PATTERNS[i][1] === 'function') return s.replace(PATTERNS[i][0], PATTERNS[i][1]);
        return s.replace(PATTERNS[i][0], PATTERNS[i][1]);
      }
    }
    var word = lang === 'ja' ? '構成' : 'configurations';
    if (s.indexOf('组配置') >= 0) return s.replace(/组配置/g, word);
    if (s.indexOf('种配置') >= 0) return s.replace(/种配置/g, word);
    return s;
  }

  function translateAttr(v) {
    if (!v || !CJK.test(v)) return v;
    if (UI[v] != null) return UI[v];
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(v)) return v.replace(PATTERNS[i][0], PATTERNS[i][1]);
    }
    return v.replace(/，/g, lang === 'ja' ? '、' : ', ');
  }

  function skip(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE') return true;
    if (el.closest && (el.closest('.rz-doc') || el.closest('.rz-hl') || el.closest('.rz-snap') || el.closest('.rz-lang') || el.closest('[data-rz-keep-zh]') || el.closest('[translate="no"]'))) return true;
    return false;
  }

  function localizeTextNode(node) {
    if (!node || !node.nodeValue) return;
    if (node.__rzLang === lang && node.__rzVal === node.nodeValue) return;
    if (!CJK.test(node.nodeValue)) return;
    var parent = node.parentNode;
    if (skip(parent)) return;
    var raw = node.nodeValue;
    var lead = (raw.match(/^\s*/) || [''])[0];
    var trail = (raw.match(/\s*$/) || [''])[0];
    var core = raw.slice(lead.length, raw.length - trail.length);
    var out = translateUI(core);
    if (out !== core) node.nodeValue = lead + out + trail;
    node.__rzLang = lang;
    node.__rzVal = node.nodeValue;
  }

  function localizeAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    var done = el.__rzAttrs || (el.__rzAttrs = {});
    ['aria-label', 'title', 'placeholder', 'alt'].forEach(function (name) {
      var v = el.getAttribute(name);
      if (!v || done[name] === v) return;
      if (CJK.test(v)) {
        var out = translateAttr(v);
        if (out !== v) el.setAttribute(name, out);
      }
      done[name] = el.getAttribute(name) || v;
    });
  }

  function localize(root) {
    if (lang === 'zh' || !root) return;
    if (root.nodeType === 3) { localizeTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1) { localizeAttrs(root); if (skip(root)) return; }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          localizeAttrs(n);
          return skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) localizeTextNode(n);
  }

  function applyHead() {
    var title = DICT.meta && DICT.meta.copy && DICT.meta.copy.title;
    var desc = DICT.meta && DICT.meta.copy && DICT.meta.copy.description;
    if (title) {
      document.title = title;
      var ogt = document.querySelector('meta[property="og:title"]');
      if (ogt) ogt.setAttribute('content', title);
    }
    if (desc) {
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute('content', desc);
      var ogd = document.querySelector('meta[property="og:description"]');
      if (ogd) ogd.setAttribute('content', desc);
    }
    var loc = document.querySelector('meta[property="og:locale"]');
    if (loc) loc.setAttribute('content', lang === 'ja' ? 'ja_JP' : 'en_US');
    document.documentElement.lang = lang;
  }

  function applyChrome() {
    var isJa = lang === 'ja';
    var logo = document.querySelector('.rz-brand img');
    if (logo) {
      logo.setAttribute('src', 'assets/raytone-logo-en-dark.svg');
      logo.setAttribute('alt', 'Raytone');
      logo.setAttribute('width', '105');
      logo.setAttribute('height', '24');
      logo.classList.add('rz-logo-en');
    }
    var brand = document.querySelector('.rz-brand');
    if (brand) brand.setAttribute('aria-label', isJa ? 'Raytone ホーム' : 'Raytone home');
    var units = document.querySelectorAll('.rz-kpi__unit');
    if (units.length >= 3) {
      units[0].textContent = isJa ? '構成' : 'configs';
      units[1].textContent = isJa ? 'タスク' : 'tasks';
      units[2].textContent = isJa ? 'ハードウェア' : 'hardware';
    }
    var kpiTime = document.querySelector('.rz-kpi__update time');
    if (kpiTime) {
      var dt = kpiTime.getAttribute('datetime');
      if (dt) {
        var d = new Date(dt + 'T00:00:00');
        if (!isNaN(d)) kpiTime.textContent = isJa
          ? d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })
          : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    }
    var peak = document.querySelector('[data-rz-scene-peak]');
    if (peak) {
      var al = peak.getAttribute('aria-label');
      if (al) peak.setAttribute('aria-label', isJa ? al.replace(/，/g, '、') : al.replace(/，/g, ', '));
    }
    updateLangUI();
  }

  /* Site-group buttons carry the current language across subdomains: localStorage is
     per-origin, so benchmark / jev / models share the language via ?lang=<lang>. */
  function applySiteLinks() {
    var links = document.querySelectorAll('.rz-sites__btn[href]');
    for (var i = 0; i < links.length; i++) {
      var u = new URL(links[i].getAttribute('href'), location.href);
      u.search = '?lang=' + lang;
      u.hash = '';
      links[i].setAttribute('href', u.toString());
    }
  }

  function switchLang(next) {
    try { localStorage.setItem('rz-lang', next); } catch (e) { /* ignore */ }
    var url = new URL(location.href);
    if (next === 'zh') url.searchParams.delete('lang');
    else url.searchParams.set('lang', next);
    location.href = url.toString();
  }

  var LANG_LABEL = { zh: '中文', en: 'EN', ja: '日本語' };
  function setLangOpen(open) {
    var wrap = document.querySelector('.rz-lang');
    if (!wrap) return;
    var btn = wrap.querySelector('[data-rz-lang-toggle]');
    var menu = wrap.querySelector('[data-rz-lang-menu]');
    if (!btn || !menu) return;
    var wasFocus = menu.contains(document.activeElement);
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var on = menu.querySelector('[data-rz-lang-value="' + lang + '"]') || menu.querySelector('[role="menuitemradio"]');
      if (on) on.focus();
    } else if (wasFocus) {
      btn.focus();
    }
  }
  function updateLangUI() {
    var wrap = document.querySelector('.rz-lang');
    if (!wrap) return;
    var label = wrap.querySelector('.rz-lang__label');
    if (label) { label.textContent = LANG_LABEL[lang] || lang; label.setAttribute('data-label', label.textContent); }
    var btn = wrap.querySelector('[data-rz-lang-toggle]');
    if (btn) btn.setAttribute('aria-label', (lang === 'ja' ? '言語：' : 'Language: ') + (LANG_LABEL[lang] || lang));
    wrap.querySelectorAll('[data-rz-lang-value]').forEach(function (b) {
      var on = b.getAttribute('data-rz-lang-value') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }
  function bindLang() {
    var wrap = document.querySelector('.rz-lang');
    if (!wrap) return;
    var btn = wrap.querySelector('[data-rz-lang-toggle]');
    var menu = wrap.querySelector('[data-rz-lang-menu]');
    if (!btn || !menu) return;
    updateLangUI();
    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      setLangOpen(menu.hidden);
    });
    menu.addEventListener('click', function (ev) {
      var item = ev.target.closest('[data-rz-lang-value]');
      if (!item) return;
      var next = item.getAttribute('data-rz-lang-value');
      if (next === lang) { setLangOpen(false); btn.focus(); return; }
      if (next !== 'zh' && next !== 'en' && next !== 'ja') return;
      setLangOpen(false);
      switchLang(next);
    });
    document.addEventListener('click', function (ev) {
      if (!wrap.contains(ev.target)) setLangOpen(false);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !menu.hidden) { setLangOpen(false); btn.focus(); }
    });
    btn.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'Enter' || ev.key === ' ') {
        if (menu.hidden) { ev.preventDefault(); setLangOpen(true); }
      }
    });
  }

  function observe() {
    if (!window.MutationObserver) return;
    var applying = false;
    var mo = new MutationObserver(function (muts) {
      if (applying || lang === 'zh') return;
      applying = true;
      try {
        muts.forEach(function (m) {
          if (m.type === 'characterData') localizeTextNode(m.target);
          else if (m.type === 'attributes') localizeAttrs(m.target);
          else m.addedNodes.forEach(function (n) {
            if (n.nodeType === 3) localizeTextNode(n);
            else if (n.nodeType === 1) localize(n);
          });
        });
      } finally { applying = false; }
    });
    var root = document.getElementById('rz');
    var dlg = document.querySelector('[data-rz-dlg]');
    if (root) mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'] });
    if (dlg) mo.observe(dlg, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'] });
  }

  window.RZ_I18N = {
    lang: lang,
    t: function (key) { return UI[key] || key; },
    tr: tr,
    localize: localize,
    switchLang: switchLang
  };

  applyData();
  bindLang();
  applySiteLinks();
  if (lang !== 'zh') {
    applyHead();
    applyChrome();
    localize(document.body);
    observe();
    // The app may mount after this script; localize once more after its first paint.
    setTimeout(function () { localize(document.body); applyChrome(); }, 0);
  }
})();
