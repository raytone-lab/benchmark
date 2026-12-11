/* Raytone data landscape, adapted from Video Shotcraft's DatavizLandscapeOpen.
   Perspective projection, trunk/tributary geometry and depth falloff by Wei Yihao.
   Apache-2.0. Full-banner browser adaptation, benchmark labels and looping by Raytone.
   See ../THIRD_PARTY_NOTICES.md and ../assets/licenses/video-shotcraft-APACHE-2.0.txt. */
(function () {
  'use strict';
  var W = 1920, H = 1080, HY = 420, F = 1100, CAM_H = 220, SLOPE = 0.29;
  // Keep the selected scene's geometry and timing; use Raytone's logo gold and navy.
  var ACCENT = '223,174,57', LIGHT = '233,188,81', SILVER = '170,176,184';
  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
  function rgba(c, a) { return 'rgba(' + c + ',' + a + ')'; }
  // Original Shotcraft/Polish cubic-bezier solver; camera and tag timing stay in source frames.
  function bezier(x1, y1, x2, y2) {
    var ax = 1 - 3*x2 + 3*x1, bx = 3*x2 - 6*x1, cx = 3*x1;
    var ay = 1 - 3*y2 + 3*y1, by = 3*y2 - 6*y1, cy = 3*y1;
    function sx(u) { return ((ax*u + bx)*u + cx)*u; }
    return function (t) {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      var u = t;
      for (var i = 0; i < 8; i++) {
        var err = sx(u) - t, derivative = (3*ax*u + 2*bx)*u + cx;
        if (Math.abs(err) < 1e-7) return ((ay*u + by)*u + cy)*u;
        if (Math.abs(derivative) < 1e-6) break;
        u -= err / derivative;
      }
      var lo = 0, hi = 1;
      u = t;
      for (var j = 0; j < 40; j++) {
        var v = sx(u);
        if (Math.abs(v - t) < 1e-7) break;
        if (v < t) lo = u; else hi = u;
        u = (lo + hi) / 2;
      }
      return ((ay*u + by)*u + cy)*u;
    };
  }
  var ease = {
    out: bezier(.22,1,.36,1), snappy: bezier(.16,1,.3,1), smooth: bezier(.65,0,.35,1),
    swift: bezier(.4,0,.2,1), overshoot: bezier(.34,1.45,.64,1), camera: bezier(.3,.3,.55,1)
  };
  function ramp(frame, start, duration, curve) { return (curve || ease.snappy)(clamp((frame - start) / duration)); }
  function hash(n) { var x = Math.sin(n * 91.345 + 47.853) * 43758.5453; return x - Math.floor(x); }
  function trunkX(z) { return SLOPE * z - 160 + 150 * Math.sin(z / 950); }
  function trunkDX(z) { return SLOPE + 150 / 950 * Math.cos(z / 950); }
  function project(p, cam) {
    var z = p.z - cam.z;
    return { x: 960 + F * (p.x - cam.x) / z, y: HY + F * CAM_H / z, z: z };
  }
  function bez(a, b, c, d, t) {
    var u = 1 - t;
    return { x: u*u*u*a.x + 3*u*u*t*b.x + 3*u*t*t*c.x + t*t*t*d.x,
      z: u*u*u*a.z + 3*u*u*t*b.z + 3*u*t*t*c.z + t*t*t*d.z };
  }
  function resample(at, n) {
    var raw = [], cum = [0], result = [], i, j = 1;
    for (i = 0; i <= 240; i++) raw.push(at(i / 240));
    for (i = 1; i < raw.length; i++) cum.push(cum[i - 1] + Math.hypot(raw[i].x - raw[i - 1].x, raw[i].z - raw[i - 1].z));
    for (i = 0; i <= n; i++) {
      var target = i / n * cum[cum.length - 1];
      while (j < raw.length - 1 && cum[j] < target) j++;
      var f = (target - cum[j - 1]) / Math.max(1e-6, cum[j] - cum[j - 1]);
      result.push({ x: mix(raw[j - 1].x, raw[j].x, f), z: mix(raw[j - 1].z, raw[j].z, f) });
    }
    return result;
  }
  var trunk = [];
  for (var i = 0; i <= 200; i++) {
    var z = -300 + Math.pow(i / 200, 1.7) * 14300;
    trunk.push({ x: trunkX(z), z: z });
  }
  // side, source depth, lateral offset, merge depth, tangent length, start time, width
  var specs = [
    [-1,-260,700,1500,520,8,5], [1,-120,900,2100,640,11,5],
    [-1,500,1500,2700,760,16,4.4], [1,800,1800,3300,820,20,4.4],
    [-1,1400,2300,3900,900,25,4.2], [1,1700,2500,4600,980,29,4.2],
    [-1,2500,2900,5300,1050,34,4.2], [1,3100,3200,6100,1150,38,4.2],
    [-1,4100,3600,7100,1250,43,4.2], [1,5000,3900,8200,1350,47,4.2],
    [1,-420,260,980,380,4,6]
  ];
  var tributaries = specs.map(function (s) {
    var end = { x: trunkX(s[3]), z: s[3] }, dx = trunkDX(s[3]), dl = Math.hypot(dx, 1);
    var p2 = { x: end.x - dx / dl * s[4], z: end.z - s[4] / dl };
    var p0 = { x: trunkX(s[1]) + s[0] * s[2], z: s[1] };
    var p1 = { x: p0.x + (end.x - p0.x) * .12, z: p0.z + (end.z - p0.z) * .5 };
    return { pts: resample(function (t) { return bez(p0, p1, p2, end, t); }, 64), start: s[5], width: s[6] };
  });

  // Original six labels, pinned to their original tributary samples.
  var labelSpecs = [[2,.6,44],[1,.75,53],[3,.6,62],[6,.3,73],[7,.45,84],[8,.45,96]];
  var labels = labelSpecs.map(function (s, i) {
    var points = tributaries[s[0]].pts;
    return { index: i, p: points[Math.round(s[1] * (points.length - 1))], appear: s[2] };
  }).sort(function (a, b) { return b.p.z - a.p.z; });

  function mount(scene) {
    if (!scene || scene.rzLandscape) return;
    var canvas = scene.querySelector('.rz-landscape__canvas');
    var foreground = scene.querySelector('.rz-landscape__foreground');
    var ctx = canvas && canvas.getContext('2d'), front = foreground && foreground.getContext('2d');
    if (!ctx || !front) return;
    scene.rzLandscape = true;
    var layer = document.createElement('canvas'), layerCtx = layer.getContext('2d');
    var soft = document.createElement('canvas'), softCtx = soft.getContext('2d');
    // The stage background (gradients, glows, ground, horizon, vignette) is screen-space
    // and only changes on resize. Painting it once per resize removes the largest per-frame
    // full-canvas gradient cost.
    var bg = document.createElement('canvas'), bgCtx = bg.getContext('2d');
    var bgDirty = true;
    // Small pre-rendered radial sprites replace per-frame createRadialGradient calls for
    // the dust and stream-tip glows.
    var dustSprite = document.createElement('canvas'), goldSprite = document.createElement('canvas');
    function makeGlow(cnv, stop) {
      cnv.width = cnv.height = 64;
      var g = cnv.getContext('2d');
      var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, stop); grd.addColorStop(0.7, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    }
    makeGlow(dustSprite, 'rgba(170,176,184,1)');
    makeGlow(goldSprite, 'rgba(223,174,57,1)');
    var models = scene.querySelector('[data-rz-hero-models]');
    var outgoing = models.cloneNode(true);
    outgoing.removeAttribute('data-rz-hero-models');
    scene.insertBefore(outgoing, foreground);
    var groups = [models, outgoing].map(function (node) {
      return Array.prototype.slice.call(node.querySelectorAll('[data-rz-landmark]'));
    });
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // The bare result shares this scene's clock; it never starts an independent animation.
    var peak = scene.parentElement.querySelector('[data-rz-scene-peak]');
    var peakValue = peak && peak.querySelector('[data-rz-peak]');
    var peakText = peakValue ? peakValue.textContent.trim() : '';
    var peakNumber = Number(peakText), peakDecimals = (peakText.split('.')[1] || '').length;
    var visible = !('IntersectionObserver' in window), focused = true, raf = 0, last = 0, lastDraw = 0, time = 0;
    var frameMs = 1000/30;   // the source is 180 frames at 30fps; 60fps only duplicated work
    var view = { scale: 1, x: 0, y: 0, dpr: 1, width: W, height: H };

    function reset(c) { c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,c.canvas.width,c.canvas.height); }
    function projectView(c) { var k = view.scale * view.dpr; c.setTransform(k,0,0,k,view.x*view.dpr,view.y*view.dpr); }
    function projectViewHalf(c) { var k = view.scale * view.dpr * 0.5; c.setTransform(k,0,0,k,view.x*view.dpr*0.5,view.y*view.dpr*0.5); }
    function line(c, a, b, width, color) {
      c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.lineWidth = width; c.strokeStyle = color; c.stroke();
    }
    function ellipse(c, x, y, rx, ry, color, opacity, end) {
      c.save(); c.translate(x,y); c.scale(rx,ry);
      var g = c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,rgba(color,opacity)); g.addColorStop(end || .7,rgba(color,0));
      c.fillStyle = g; c.fillRect(-1,-1,2,2); c.restore();
    }
    function placeLabels(frame, cam, alpha, nodes) {
      labels.forEach(function (l, order) {
        var node = nodes[l.index], pr = project(l.p,cam);
        if (!node) return;
        if (frame < l.appear || pr.z < 200 || alpha < .001) { node.style.opacity = '0'; return; }
        var k = Math.min(1.7,Math.max(.7,1500/pr.z));
        var fog = 1 - smooth(3600,8000,pr.z), tag = ramp(frame,l.appear+6,14);
        node.style.zIndex = order + 1;
        node.style.opacity = (alpha * fog * ramp(frame,l.appear,4,ease.out)).toFixed(3);
        node.style.transform = 'translate3d(' + (view.x+pr.x*view.scale).toFixed(2) + 'px,' + (view.y+pr.y*view.scale).toFixed(2) + 'px,0) scale(' + (k*view.scale).toFixed(4) + ')';
        node.style.setProperty('--pin',ramp(frame,l.appear,10,ease.overshoot).toFixed(4));
        node.style.setProperty('--stem',ramp(frame,l.appear+2,12).toFixed(4));
        node.style.setProperty('--tag',tag.toFixed(4));
        // A light depth-of-field pass only; the original projection and reveal remain intact.
        var farBlur = smooth(2800,6000,pr.z)*.8;
        var nearBlur = (1-smooth(550,1000,pr.z))*.9;
        node.style.setProperty('--depth-blur',(farBlur+nearBlur).toFixed(3)+'px');
      });
    }
    function paintBackground() {
      reset(bgCtx);
      var c = bgCtx;
      projectView(c);
      var xmin = -view.x/view.scale, ymin = -view.y/view.scale;
      var vw = view.width/view.scale, vh = view.height/view.scale;
      var bgGrad = c.createLinearGradient(0,0,0,H);
      bgGrad.addColorStop(0,'#111B26'); bgGrad.addColorStop(.52,'#0D151E'); bgGrad.addColorStop(1,'#0B121B');
      c.fillStyle = bgGrad; c.fillRect(xmin,ymin,vw,vh);
      c.globalCompositeOperation = 'screen';
      ellipse(c,1279,HY,W*.58,H*.62,LIGHT,.55*.55);
      ellipse(c,W*.12,H*.95,W*.5,H*.46,'255,255,255',.22*.55,.72);
      ellipse(c,W*.5,HY,W*.6,H*.09,LIGHT,.28*.55);
      c.globalCompositeOperation = 'source-over';
      var ground = c.createLinearGradient(0,HY,0,H);
      ground.addColorStop(0,'rgba(38,50,62,.55)'); ground.addColorStop(.3,'rgba(23,33,43,.3)'); ground.addColorStop(1,'rgba(11,18,27,0)');
      c.fillStyle = ground; c.fillRect(xmin,HY,vw,Math.max(H,ymin+vh)-HY);
      var horizon = c.createLinearGradient(0,0,W,0);
      horizon.addColorStop(0,'rgba(243,245,247,0)'); horizon.addColorStop(.4,'rgba(243,245,247,.16)');
      horizon.addColorStop(.66,rgba(ACCENT,.35)); horizon.addColorStop(.85,'rgba(243,245,247,.12)'); horizon.addColorStop(1,'rgba(243,245,247,0)');
      line(c,{x:xmin,y:HY-.5},{x:xmin+vw,y:HY-.5},1,horizon);
      c.save(); c.translate(W*.5,H*.46); c.scale(W*.72,H*.72);
      var vignette = c.createRadialGradient(0,0,0,0,0,1);
      vignette.addColorStop(.42,'rgba(0,0,0,0)'); vignette.addColorStop(.739,'rgba(0,0,0,.192)'); vignette.addColorStop(1,'rgba(0,0,0,.6)');
      c.fillStyle = vignette; c.fillRect(-3,-3,6,6); c.restore();
      bgDirty = false;
    }
    function paintFrame(frame, alpha, group, detailAlpha) {
      if (alpha < .001) { groups[group].forEach(function (n) { n.style.opacity = '0'; }); return; }
      var fade = .35+.65*ramp(frame,0,12,ease.out);
      if (detailAlpha === undefined) detailAlpha = alpha;
      var t = clamp(frame / 179), z = 950 * ease.camera(t);
      var cam = { z:z, x:SLOPE*z+mix(-140,110,ease.smooth(t)) };
      reset(layerCtx); projectView(layerCtx);
      var c = layerCtx;
      var xmin = -view.x/view.scale, ymin = -view.y/view.scale;
      var vw = view.width/view.scale, vh = view.height/view.scale;
      // Static stage is cached; only the moving grid, dust and streams are repainted.
      if (bgDirty) paintBackground();
      c.save(); c.setTransform(1,0,0,1,0,0); c.drawImage(bg,0,0); c.restore();
      // The source's deterministic sky dust, including slow drift and twinkle.
      for (var d = 0; d < 18; d++) {
        var dz = hash(7*31+d*7.1), size = 2+dz*dz*16;
        var dustX = ((hash(7*13+d*3.7)*2120+frame*.12*(.4+dz))%2120+2120)%2120-100;
        var dustY = hash(7*17+d*5.3)*1080-frame*.12*.3*(.5+dz);
        dustY = ((dustY%1180)+1180)%1180-50;
        if (dustY > HY) continue;
        var tw = .5+.5*Math.sin(frame/(14+dz*20)+d);
        var dustA = .35*(.25+.75*tw)*(.3+dz*.7);
        c.globalAlpha = dustA;
        c.drawImage(dustSprite, dustX-size/2, dustY-size/2, size, size);
      }
      c.globalAlpha = 1;

      var step = 560, zStart = Math.ceil((cam.z+300)/step)*step;
      for (var zz = zStart; zz < cam.z+9000; zz += step) {
        for (var xx = Math.floor((cam.x-5200)/step)*step; xx < cam.x+5200; xx += step) {
          var p = project({x:xx,z:zz},cam);
          if (p.x < xmin-20 || p.x > xmin+vw+20 || p.y > ymin+vh+20) continue;
          var op = .28*(1-smooth(2000,9000,p.z))*smooth(300,900,p.z);
          if (op < .01) continue;
          c.fillStyle = rgba(SILVER,op); c.beginPath(); c.arc(p.x,p.y,Math.max(.8,Math.min(3.2,2400/p.z)),0,Math.PI*2); c.fill();
        }
      }
      var sharp = [], near = [], tips = [];
      function emit(pts,growth,width,main,start,seed) {
        var n = pts.length-1, reach = growth*n;
        for (var k = 0; k < Math.min(n,Math.ceil(reach)); k++) {
          var a = pts[k], b = pts[k+1], f = Math.min(1,reach-k);
          if (f < 1) b = {x:mix(a.x,b.x,f),z:mix(a.z,b.z,f)};
          if (a.z-cam.z < 70 || b.z-cam.z < 70) continue;
          var pa = project(a,cam), pb = project(b,cam);
          if ((pa.x < xmin-200 && pb.x < xmin-200) || (pa.x > xmin+vw+200 && pb.x > xmin+vw+200) || (pa.y > ymin+vh+220 && pb.y > ymin+vh+220)) continue;
          var depth = (pa.z+pb.z)/2, u = (k+.5*f)/n;
          var fog = 1-smooth(2600,11000,depth), nearW = 1-smooth(420,1050,depth);
          var flow = ramp(frame,start,24,ease.smooth), ph = u*(main?4:2.2)-frame*(main?.022:.018)+seed;
          var pulse = .7+flow*.55*Math.pow(Math.max(0,Math.cos(ph*Math.PI*2)),4);
          var opacity = (main?.95:.62)*fog*(main?1:.3+.7*Math.pow(u,.8))*mix(1,pulse,smooth(500,1400,depth));
          if (opacity < .01) continue;
          var w = Math.max(.9,Math.min(46,width*F/depth));
          var seg = {a:pa,b:pb,w:w,color:main?ACCENT:SILVER,opacity:opacity,main:main};
          if (nearW < .98) sharp.push(Object.assign({},seg,{opacity:opacity*(1-nearW)}));
          if (nearW > .02) near.push(Object.assign({},seg,{w:w*1.3,opacity:opacity*nearW*.7}));
        }
        if (growth > 0 && growth < 1) {
          var ki = Math.min(n-1,Math.floor(reach)), fi = reach-ki;
          var tip = {x:mix(pts[ki].x,pts[ki+1].x,fi),z:mix(pts[ki].z,pts[ki+1].z,fi)};
          if (tip.z-cam.z > 70) tips.push({p:project(tip,cam),main:main});
        }
      }
      tributaries.forEach(function (trib,k) {
        var start = trib.start;
        emit(trib.pts,ramp(frame,start,34,ease.out),trib.width,false,start+34,k*.37);
      });
      emit(trunk,ramp(frame,0,36,ease.out),11,true,36,0);
      // Blur whole layers, matching the source's group filters and avoiding per-segment filter seams.
      // The soft layer runs at half resolution; the upscale hides the glow's aliasing and cuts blur cost.
      reset(softCtx); projectViewHalf(softCtx); softCtx.lineCap = 'butt';
      sharp.forEach(function (s) { if (s.main) line(softCtx,s.a,s.b,s.w*3,rgba(ACCENT,s.opacity*.45*.75)); });
      c.save(); c.setTransform(1,0,0,1,0,0); c.filter = 'blur('+(4*view.scale*view.dpr)+'px)'; c.drawImage(soft,0,0,canvas.width,canvas.height); c.restore();
      c.lineCap = 'butt';
      sharp.forEach(function (s) { line(c,s.a,s.b,s.w,rgba(s.color,s.opacity)); });
      tips.forEach(function (tip) {
        var r = Math.max(3,Math.min(18,(tip.main?7000:4200)/tip.p.z));
        c.globalAlpha = .35;
        c.drawImage(goldSprite, tip.p.x-r*5, tip.p.y-r*5, r*10, r*10);
        c.globalAlpha = 1;
        c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(tip.p.x,tip.p.y,r*.6,0,Math.PI*2); c.fill();
      });
      // The reference's focused handoff light, rather than the previous single flat dot.
      var handoff = ramp(frame,118,50,ease.swift), lightOpacity = .25+.75*handoff;
      c.save(); c.globalCompositeOperation = 'screen';
      c.save(); c.translate(1279,HY); c.scale(520,260);
      var handoffLight = c.createRadialGradient(0,0,0,0,0,1);
      handoffLight.addColorStop(0,'rgba(249,239,211,'+(.55*lightOpacity)+')');
      handoffLight.addColorStop(.22,rgba(ACCENT,.22*lightOpacity));
      handoffLight.addColorStop(.7,rgba(ACCENT,0));
      c.fillStyle = handoffLight; c.fillRect(-1,-1,2,2); c.restore();
      c.restore();
      c.shadowBlur = 18; c.shadowColor = rgba(ACCENT,.6);
      c.fillStyle = 'rgba(249,239,211,'+(.4+.6*handoff)+')'; c.beginPath(); c.arc(1279,HY,4,0,Math.PI*2); c.fill(); c.shadowBlur = 0;
      ctx.globalAlpha = alpha*fade; ctx.drawImage(layer,0,0); ctx.globalAlpha = 1;
      placeLabels(frame,cam,detailAlpha*fade,groups[group]);
      // Foreground passes above the tags, reproducing the source's near-field occlusion.
      reset(softCtx); projectViewHalf(softCtx);
      near.forEach(function (s) { line(softCtx,s.a,s.b,s.w,rgba(s.color,s.opacity)); });
      front.globalAlpha = detailAlpha*fade; front.filter = 'blur('+(5.5*view.scale*view.dpr)+'px)'; front.drawImage(soft,0,0,canvas.width,canvas.height); front.filter = 'none'; front.globalAlpha = 1;
    }
    function placePeak(frame, still) {
      if (!peak) return;
      var reveal = still ? 1 : ramp(frame,34,24,ease.out);
      var fade = still ? 1 : 1-smooth(148,162,frame);
      peak.style.setProperty('--peak-alpha',(reveal*fade).toFixed(3));
      peak.style.setProperty('--peak-y',((1-reveal)*12-(1-fade)*5).toFixed(2)+'px');
      peak.style.setProperty('--peak-blur',((1-reveal)*3+(1-fade)*1.5).toFixed(2)+'px');
      if (peakValue && Number.isFinite(peakNumber)) {
        var count = still ? 1 : ramp(frame,34,28,ease.out);
        var text = count >= 1 ? peakText : (peakNumber*count).toFixed(peakDecimals);
        if (peakValue.textContent !== text) peakValue.textContent = text;
      }
    }
    function render(seconds, still) {
      reset(ctx); reset(front);
      // Source: 180 frames at 30fps. Overlap 18 frames for a gentle, continuous loop reset.
      var frames = seconds*30, phase = frames%162;
      if (still) { paintFrame(150,1,0); groups[1].forEach(function (n) { n.style.opacity = '0'; }); }
      else if (frames >= 162 && phase < 18) {
        var cross = ease.swift(phase/18);
        paintFrame(162+phase,1,1,1-cross); paintFrame(phase,cross,0);
      } else {
        paintFrame(phase,1,0); groups[1].forEach(function (n) { n.style.opacity = '0'; });
      }
      placePeak(phase,still);
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; lastDraw = 0; }
    function tick(now) {
      raf = 0;
      if (!document.contains(scene) || !visible || !focused || document.hidden || motion.matches) { last = 0; lastDraw = 0; return; }
      if (last) time += Math.min((now-last)/1000,.1);
      last = now;
      if (!lastDraw || now-lastDraw >= frameMs-2) { lastDraw = now; render(time,false); }
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      if (motion.matches) { stop(); render(5,true); }
      else if (visible && !document.hidden && !raf) raf = requestAnimationFrame(tick);
      else if (!visible || document.hidden) stop();
    }
    function resize() {
      var box = scene.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1,1);
      if (!box.width || !box.height) return;
      // Uniform scaling: retain perspective and round dots on any banner aspect ratio.
      var scale = Math.max(box.width/W,box.height/H);
      view = {scale:scale,dpr:dpr,width:box.width,height:box.height,x:box.width*.666-1279*scale,y:box.height*.39-HY*scale};
      [canvas,foreground,layer].forEach(function (n) { n.width = Math.round(box.width*dpr); n.height = Math.round(box.height*dpr); });
      bg.width = layer.width; bg.height = layer.height; bgDirty = true;
      soft.width = Math.max(1, Math.round(box.width*dpr*.5)); soft.height = Math.max(1, Math.round(box.height*dpr*.5));
      render(time,motion.matches);
    }
    if (window.ResizeObserver) new ResizeObserver(resize).observe(scene);
    else window.addEventListener('resize',resize,{passive:true});
    if (window.IntersectionObserver) new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; sync(); },{threshold:.02}).observe(scene);
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('blur', function () { focused = false; sync(); });
    window.addEventListener('focus', function () { focused = true; sync(); });
    if (motion.addEventListener) motion.addEventListener('change',sync);
    resize(); sync();
  }
  window.RZ_LANDSCAPE = { mount: mount };
})();
