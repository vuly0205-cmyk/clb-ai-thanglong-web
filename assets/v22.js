/* CLB AI Trường T · v22 – Tuyết thật: tuyết rơi, ĐỌNG trên mép các ô/thẻ và mép dưới màn hình; rê chuột (hoặc vuốt tay) qua là tuyết TAN thành giọt nước. Chỉ chạy mùa đông (theo v20), có nút bật/tắt ❄️. */
(function () {
  'use strict';
  var KEY = 'clbmam_snow';
  function get() { try { return localStorage.getItem(KEY); } catch (_) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (_) {} }
  var CARDS = ['.x13-w', '.x13-role', '.x13-card', '.x13-pr', '.x13-dlc', '.x13-step', '.x13-cd', '.x13-word', '.x13-tip', '.x13-rule', '.feature-card', '.process-grid article', '.doc-card', '.poster-card', '.v14-card', '.v15-try', '.v16-read', '.v16-plist', '.v15-pick', '.v21-card', '.journey-detail', '.join-card', '.news-card', '.v14-st', '.hero-card', '.today-card'];
  var SEL = CARDS.map(function (c) { return 'main ' + c; }).join(',');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv, ctx, W = 0, H = 0, DPR = 1, on = false, raf = 0, flakes = [], drops = [], puffs = [];
  var COL = 6;                 /* bề rộng một cột tuyết (px) */
  var MAXC = 16, MAXG = 22;    /* độ dày tối đa trên ô / mép dưới màn hình */
  var surf = new Map();        /* phần tử -> mảng độ dày từng cột */
  var ground = [];             /* tuyết đọng mép dưới màn hình */
  var visible = new Set(), io = null;
  var mouse = { x: -999, y: -999, px: -999, py: -999, t: 0 };

  /* hạt tuyết vẽ sẵn: trắng, viền xanh nhạt để nhìn rõ trên nền sáng */
  var sprite = document.createElement('canvas'); sprite.width = sprite.height = 32;
  (function () { var c = sprite.getContext('2d'); var g = c.createRadialGradient(16, 16, 2, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.55, 'rgba(245,250,255,.95)'); g.addColorStop(.8, 'rgba(150,185,235,.55)'); g.addColorStop(1, 'rgba(150,185,235,0)'); c.fillStyle = g; c.beginPath(); c.arc(16, 16, 15, 0, 7); c.fill(); })();

  function size() {
    DPR = Math.min(1.5, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = Math.ceil(W / COL) + 1; if (ground.length !== n) { var g = new Array(n).fill(0); for (var i = 0; i < Math.min(n, ground.length); i++) g[i] = ground[i]; ground = g; }
  }
  function count() { var lite = document.documentElement.classList.contains('clb-lite'); var base = W < 700 ? 38 : 75; return lite ? Math.round(base * .7) : base; }
  function newFlake(top) { var r = 1.6 + Math.random() * 3.2; return { x: Math.random() * W, y: top ? -10 - Math.random() * H : Math.random() * H, r: r, vy: .35 + r * .18 + Math.random() * .3, ph: Math.random() * 6.28, sw: .3 + Math.random() * .8 }; }

  function track() {
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); }); }, { rootMargin: '80px' });
    document.querySelectorAll(SEL).forEach(function (el) { if (!el._v22) { el._v22 = 1; io.observe(el); } });
  }
  function arr(el, w) { var a = surf.get(el), n = Math.max(1, Math.ceil(w / COL)); if (!a || a.length !== n) { var b = new Array(n).fill(0); if (a) for (var i = 0; i < Math.min(n, a.length); i++) b[i] = a[i]; a = b; surf.set(el, a); } return a; }
  function pile(a, i, amt, max) { for (var k = -2; k <= 2; k++) { var j = i + k; if (j < 0 || j >= a.length) continue; var w = k === 0 ? 1 : Math.abs(k) === 1 ? .55 : .2; a[j] = Math.min(max, a[j] + amt * w); } }
  function smooth(a, max) { for (var i = 1; i < a.length - 1; i++) { var d = a[i] - (a[i - 1] + a[i + 1]) / 2; if (d > 3) { a[i] -= .4; a[i - 1] += .2; a[i + 1] += .2; } } a[0] = Math.min(a[0], max * .5); a[a.length - 1] = Math.min(a[a.length - 1], max * .5); }

  function melt(x, y, speed) {
    var R = 34 + Math.min(30, speed * .6), hit = false;
    var gy = H; if (Math.abs(y - gy) < R + MAXG) { var i0 = Math.max(0, Math.floor((x - R) / COL)), i1 = Math.min(ground.length - 1, Math.ceil((x + R) / COL)); for (var i = i0; i <= i1; i++) if (ground[i] > .3) { var dx = i * COL - x, f = 1 - Math.min(1, Math.abs(dx) / R); var m = Math.min(ground[i], 2.2 * f + .3); ground[i] -= m; if (m > .5 && Math.random() < .25) drop(i * COL, gy - ground[i]); hit = true; } }
    surf.forEach(function (a, el) {
      if (!visible.has(el)) return; var r = el.getBoundingClientRect(); if (!r.width) return;
      if (x < r.left - R || x > r.right + R || Math.abs(y - r.top) > R + MAXC) return;
      var i0 = Math.max(0, Math.floor((x - R - r.left) / COL)), i1 = Math.min(a.length - 1, Math.ceil((x + R - r.left) / COL));
      for (var i = i0; i <= i1; i++) if (a[i] > .3) { var cx = r.left + i * COL, f = 1 - Math.min(1, Math.abs(cx - x) / R); var m = Math.min(a[i], 2.4 * f + .3); a[i] -= m; if (m > .5 && Math.random() < .3) drop(cx, r.top - a[i]); hit = true; }
    });
    if (hit && Math.random() < .35) puffs.push({ x: x + (Math.random() - .5) * 20, y: y - 6, r: 6, a: .6 });
  }
  function drop(x, y) { if (drops.length < 160) drops.push({ x: x + (Math.random() - .5) * 4, y: y, vy: .5 + Math.random(), vx: (Math.random() - .5) * .4, a: 1 }); }

  function frame() {
    raf = 0; if (!on) return; if (document.hidden) { raf = requestAnimationFrame(frame); return; }
    ctx.clearRect(0, 0, W, H);
    /* các mặt đọng tuyết đang hiện trên màn hình */
    var rects = []; visible.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.width > 40 && r.bottom > 0 && r.top < H && r.top > 4) rects.push({ el: el, r: r, a: arr(el, r.width) }); });
    if (rects.length > 40) rects.length = 40;
    /* tuyết rơi */
    var t = performance.now() / 1000;
    for (var k = 0; k < flakes.length; k++) {
      var f = flakes[k]; f.y += f.vy; f.x += Math.sin(t * f.sw + f.ph) * .35;
      var landed = false;
      for (var j = 0; j < rects.length && !landed; j++) {
        var q = rects[j]; if (f.x < q.r.left || f.x > q.r.right) continue; var i = Math.floor((f.x - q.r.left) / COL); var top = q.r.top - (q.a[i] || 0);
        if (f.y >= top - 1 && f.y <= top + f.vy + 2) { pile(q.a, i, f.r * .7, MAXC); landed = true; }
      }
      if (!landed && f.y >= H - (ground[Math.floor(f.x / COL)] || 0)) { pile(ground, Math.floor(f.x / COL), f.r * .3, MAXG); landed = true; }
      if (landed || f.x < -20 || f.x > W + 20) { flakes[k] = newFlake(true); flakes[k].y = -10; continue; }
      ctx.globalAlpha = .95; ctx.drawImage(sprite, f.x - f.r * 1.6, f.y - f.r * 1.6, f.r * 3.2, f.r * 3.2);
    }
    ctx.globalAlpha = 1;
    /* vẽ lớp tuyết đọng */
    function drawPile(a, x0, baseY) {
      var any = false; for (var i = 0; i < a.length; i++) if (a[i] > .4) { any = true; break; } if (!any) return;
      ctx.beginPath(); ctx.moveTo(x0, baseY);
      for (var i = 0; i < a.length; i++) { var x = x0 + i * COL + COL / 2; ctx.lineTo(x, baseY - a[i]); }
      ctx.lineTo(x0 + a.length * COL, baseY); ctx.closePath();
      ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(110,150,210,.55)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.strokeStyle = 'rgba(170,200,240,.9)'; ctx.lineWidth = 1; ctx.stroke();
    }
    for (var j = 0; j < rects.length; j++) { var q = rects[j]; smooth(q.a, MAXC); drawPile(q.a, q.r.left, q.r.top + 1); }
    smooth(ground, MAXG); drawPile(ground, 0, H + 1);
    /* giọt nước tan */
    for (var d = drops.length - 1; d >= 0; d--) { var p = drops[d]; p.vy += .12; p.y += p.vy; p.x += p.vx; p.a -= .012; if (p.a <= 0 || p.y > H) { drops.splice(d, 1); continue; } ctx.globalAlpha = p.a; ctx.fillStyle = 'rgba(90,160,240,.85)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 1.6, 2.6, 0, 0, 7); ctx.fill(); }
    for (var u = puffs.length - 1; u >= 0; u--) { var s = puffs[u]; s.r += .8; s.a -= .03; if (s.a <= 0) { puffs.splice(u, 1); continue; } ctx.globalAlpha = s.a; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.stroke(); }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }

  function pointer(e) {
    var x = e.clientX, y = e.clientY; if (x == null) return;
    var now = performance.now(), sp = mouse.t ? Math.hypot(x - mouse.x, y - mouse.y) / Math.max(1, now - mouse.t) * 16 : 0;
    mouse.x = x; mouse.y = y; mouse.t = now; if (on) melt(x, y, sp);
  }
  var css = '#v22-snow{position:fixed;left:0;top:0;pointer-events:none;z-index:45}' +
    '#v22-tg{position:fixed;right:30px;bottom:84px;z-index:149;width:38px;height:38px;border-radius:50%;border:2px solid #cfe3ff;background:#fff;box-shadow:0 4px 12px rgba(60,90,160,.18);font-size:18px;cursor:pointer;line-height:1;padding:0}' +
    '#v22-tg.off{opacity:.55;filter:grayscale(1)}' +
    'html.v22-on .v20-snow{display:none!important}' +
    'html.v22-on ' + CARDS.map(function (c) { return 'main ' + c + ':before'; }).join(',html.v22-on ') + '{background-image:none!important}';
  function start() {
    if (on) return; on = true; document.documentElement.classList.add('v22-on');
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'v22-snow'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); ctx = cv.getContext('2d'); }
    cv.style.display = ''; size(); var n = count(); flakes = []; for (var i = 0; i < n; i++) flakes.push(newFlake(false));
    track(); if (!raf) raf = requestAnimationFrame(frame);
  }
  function stop() { on = false; document.documentElement.classList.remove('v22-on'); if (cv) { cv.style.display = 'none'; ctx.clearRect(0, 0, W, H); } }
  function boot() {
    if (!document.documentElement.classList.contains('v20-winter')) return;
    var st = document.createElement('style'); st.id = 'v22-css'; st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button'); b.id = 'v22-tg'; b.type = 'button'; b.textContent = '❄️';
    var want = get() !== '0' && !reduce;
    b.title = want ? 'Tắt tuyết' : 'Bật tuyết'; if (!want) b.classList.add('off');
    b.addEventListener('click', function () { if (on) { stop(); put('0'); b.classList.add('off'); b.title = 'Bật tuyết'; } else { start(); put('1'); b.classList.remove('off'); b.title = 'Tắt tuyết'; } });
    document.body.appendChild(b);
    window.addEventListener('pointermove', pointer, { passive: true });
    window.addEventListener('touchmove', function (e) { var t = e.touches && e.touches[0]; if (t) pointer(t); }, { passive: true });
    window.addEventListener('resize', function () { if (on) size(); });
    setInterval(function () { if (on) track(); }, 2500);
    if (want) start();
  }
  function go() { var n = 0; (function w() { if (document.documentElement.classList.contains('v20-winter') || n++ > 20) boot(); else setTimeout(w, 200); })(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 600); }); else setTimeout(go, 600);
})();
