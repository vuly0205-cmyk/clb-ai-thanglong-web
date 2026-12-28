/* CLB AI Trường T · v17 – Photobooth CLB AI: chụp 4 tấm, khung ảnh chủ đề AI & CLB, Mầm lì hô tạo dáng, tải ảnh về máy (ảnh không tải lên web) */
(function () {
  'use strict';
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function ML() { return window.MamLi || null; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function say(t, s) { var m = ML(); if (m) m.play(s || 'pop', t); }

  var FRAMES = [
    { id: 'clb', t: '🌱 CLB AI Trường T', bg: ['#7b5cff', '#ff6b9a'], ink: '#fff', top: 'CLB AI TRƯỜNG T', bot: 'Tự nghĩ trước – Hỏi AI sau', st: ['🌱', '✨', '💡', '🤖'] },
    { id: 'robot', t: '🤖 Robot AI', bg: ['#0f2a5c', '#1fb3c9'], ink: '#bff6ff', top: 'I ❤ AI · HỌC THẬT', bot: 'Làm chủ AI – Làm chủ tri thức', st: ['🤖', '⚡', '💻', '🛰️'], circuit: true },
    { id: 'mamli', t: '😤 Mầm lì', bg: ['#1fb488', '#c8f7a0'], ink: '#0b3d2c', top: 'MẦM LÌ ĐANG CANH', bot: 'Không học là Mầm mắng đó nha!', st: ['🌱', '😤', '🔥', '📚'] },
    { id: 'prompt', t: '💬 Prompt xịn', bg: ['#ffb020', '#ffe38a'], ink: '#4a2a00', top: 'CÂU LỆNH XỊN', bot: '“Gợi ý bước tiếp, đừng giải hộ!”', st: ['💬', '🧠', '✍️', '⭐'], bubbles: true },
    { id: 'tet', t: '🧧 Tết cùng AI', bg: ['#c8102e', '#ff7a45'], ink: '#ffe48a', top: 'XUÂN 2027 · CLB AI', bot: 'Năm mới học giỏi, dùng AI thông minh', st: ['🧧', '🌸', '🎆', '🐐'] }
  ];
  var FILTERS = [['Tự nhiên', 'none'], ['Sáng mịn', 'brightness(1.1) contrast(1.05) saturate(1.15)'], ['Trắng đen', 'grayscale(1) contrast(1.1)'], ['Hoài cổ', 'sepia(.55) contrast(1.05)'], ['Lạnh', 'saturate(1.1) hue-rotate(-12deg) brightness(1.05)']];
  var POSE = ['Cười thật tươi nào! 😁', 'Tạo dáng ngầu như robot AI coi! 🤖', 'Giơ hai ngón tay chữ V! ✌️', 'Làm mặt suy nghĩ như đang tự nghĩ trước nè! 🤔', 'Mặt lì như Mầm lì! 😤', 'Tay tim cho CLB AI nào! 🫶'];

  var st = { frame: FRAMES[0], filter: 'none', layout: 'strip', delay: 3, shots: [], stream: null, busy: false, cap: '' };
  var video, stage, out, cdEl, flash, grid, startBtn, shootBtn, saveBtn, capIn;

  function build() {
    var sec = document.createElement('section'); sec.id = 'photobooth'; sec.className = 'section-pad v17-sec'; sec.dataset.view = 'photobooth';
    sec.innerHTML = '<div class="container"><div class="section-heading centered"><span class="section-kicker coral">KẾT NỐI CÙNG CLB · PHOTOBOOTH</span><h2>Photobooth <span class="text-purple">CLB AI</span> 📸</h2><p>Chụp 4 tấm liền, chọn khung chủ đề AI &amp; CLB, Mầm lì hô tạo dáng. Ảnh <b>chỉ lưu trên máy bạn</b>, web không tải ảnh lên đâu nhé!</p></div><div class="v17-wrap"></div></div>';
    var wrap = sec.querySelector('.v17-wrap');
    var left = h('div', 'v17-cam'); var right = h('div', 'v17-side');
    stage = h('div', 'v17-stage'); video = h('video'); video.setAttribute('playsinline', ''); video.muted = true; video.autoplay = true;
    cdEl = h('div', 'v17-cd'); flash = h('div', 'v17-flash');
    var ph = h('div', 'v17-ph', '<span>📷</span><b>Bấm “Bật máy ảnh” để bắt đầu</b><small>Trình duyệt sẽ hỏi quyền dùng camera – bấm Cho phép nhé.</small>');
    stage.append(ph, video, cdEl, flash); left.appendChild(stage);
    var ctr = h('div', 'v17-ctr');
    startBtn = h('button', 'v17-btn main', '📷 Bật máy ảnh'); startBtn.type = 'button';
    shootBtn = h('button', 'v17-btn go', '🎬 Chụp 4 tấm'); shootBtn.type = 'button'; shootBtn.disabled = true;
    ctr.append(startBtn, shootBtn); left.appendChild(ctr);
    var thumbs = h('div', 'v17-thumbs'); grid = thumbs; left.appendChild(thumbs);
    /* tuỳ chọn */
    right.appendChild(h('b', 'v17-lb', '🖼️ Chọn khung'));
    var fw = h('div', 'v17-chips'); FRAMES.forEach(function (f) { var b = h('button', 'v17-chip' + (f === st.frame ? ' on' : ''), f.t); b.type = 'button'; b.addEventListener('click', function () { st.frame = f; fw.querySelectorAll('.v17-chip').forEach(function (x) { x.classList.toggle('on', x === b); }); render(); }); fw.appendChild(b); }); right.appendChild(fw);
    right.appendChild(h('b', 'v17-lb', '🎨 Màu ảnh'));
    var fl = h('div', 'v17-chips'); FILTERS.forEach(function (f, i) { var b = h('button', 'v17-chip' + (i ? '' : ' on'), f[0]); b.type = 'button'; b.addEventListener('click', function () { st.filter = f[1]; video.style.filter = f[1]; fl.querySelectorAll('.v17-chip').forEach(function (x) { x.classList.toggle('on', x === b); }); render(); }); fl.appendChild(b); }); right.appendChild(fl);
    right.appendChild(h('b', 'v17-lb', '📐 Kiểu ảnh · ⏱️ Đếm ngược'));
    var lw = h('div', 'v17-chips'); [['strip', '🎞️ Dải dọc'], ['grid', '🔲 Lưới 2×2']].forEach(function (o, i) { var b = h('button', 'v17-chip' + (i ? '' : ' on'), o[1]); b.type = 'button'; b.addEventListener('click', function () { st.layout = o[0]; lw.querySelectorAll('[data-l]').forEach(function (x) { x.classList.toggle('on', x === b); }); render(); }); b.dataset.l = 1; lw.appendChild(b); });
    [3, 5].forEach(function (s, i) { var b = h('button', 'v17-chip' + (i ? '' : ' on'), s + ' giây'); b.type = 'button'; b.dataset.d = 1; b.addEventListener('click', function () { st.delay = s; lw.querySelectorAll('[data-d]').forEach(function (x) { x.classList.toggle('on', x === b); }); }); lw.appendChild(b); });
    right.appendChild(lw);
    right.appendChild(h('b', 'v17-lb', '✍️ Dòng chữ trên ảnh'));
    capIn = h('input', 'v17-in'); capIn.maxLength = 34; capIn.placeholder = 'VD: Nhóm Mầm Non – 10A1'; capIn.addEventListener('input', function () { st.cap = capIn.value; render(); }); right.appendChild(capIn);
    out = h('canvas', 'v17-out'); right.appendChild(out);
    saveBtn = h('button', 'v17-btn main', '⬇️ Tải ảnh về máy'); saveBtn.type = 'button'; saveBtn.disabled = true; right.appendChild(saveBtn);
    right.appendChild(h('small', 'v17-note', '💡 Đăng ảnh lên nhóm lớp thì nhớ hỏi ý kiến các bạn có trong ảnh trước nha. Không chụp giấy tờ, thông tin cá nhân.'));
    wrap.append(left, right);
    startBtn.addEventListener('click', startCam); shootBtn.addEventListener('click', shoot); saveBtn.addEventListener('click', save);
    return sec;
  }
  function startCam() {
    if (st.stream) { stopCam(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { say('Máy này chưa mở được camera trên trình duyệt. Thử Chrome hoặc Safari mới nhé!', 'tsk'); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false }).then(function (s) {
      st.stream = s; video.srcObject = s; video.play().catch(function () {}); stage.classList.add('live'); shootBtn.disabled = false; startBtn.textContent = '⏹ Tắt máy ảnh';
      say(pick(['Ồ, xinh ghê! Sẵn sàng tạo dáng chưa? Hí hí!', 'Camera lên rồi! Chải tóc lại đi kìa, haha!']), 'laugh');
    }).catch(function () { say('Ơ, chưa cho Mầm dùng camera kìa! Bấm cho phép rồi thử lại nha 😤', 'tsk'); });
  }
  function stopCam() { if (st.stream) st.stream.getTracks().forEach(function (t) { t.stop(); }); st.stream = null; stage.classList.remove('live'); shootBtn.disabled = true; startBtn.textContent = '📷 Bật máy ảnh'; }
  function beep(f) { var m = ML(); if (m && m.sfx) m.sfx(f || 'pop'); }
  function grab() {
    var c = document.createElement('canvas'); var vw = video.videoWidth || 640, vh = video.videoHeight || 480; var W = 800, H = 600; c.width = W; c.height = H;
    var x = c.getContext('2d'); var r = Math.max(W / vw, H / vh); var dw = vw * r, dh = vh * r;
    x.translate(W, 0); x.scale(-1, 1); x.drawImage(video, (W - dw) / 2, (H - dh) / 2, dw, dh); return c;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function shoot() {
    if (st.busy || !st.stream) return; st.busy = true; st.shots = []; grid.innerHTML = ''; shootBtn.disabled = true; saveBtn.disabled = true;
    var i = 0;
    (function next() {
      if (i >= 4) { st.busy = false; shootBtn.disabled = false; shootBtn.textContent = '🔁 Chụp lại'; saveBtn.disabled = false; render(); say(pick(['Xong 4 tấm! Đẹp muốn xỉu luôn! Hí hí 🤩', 'Haha, tấm thứ 3 mặt hơi lì đó nha! Nhưng mà dễ thương!', 'Chuẩn idol CLB AI luôn! Tải về khoe đi!']), 'yay'); return; }
      say(POSE[(i + Math.floor(Math.random() * POSE.length)) % POSE.length]);
      var n = st.delay;
      (function tick() {
        if (n > 0) { cdEl.textContent = n; cdEl.classList.remove('pop'); void cdEl.offsetWidth; cdEl.classList.add('pop'); beep('pop'); n--; setTimeout(tick, 1000); return; }
        cdEl.textContent = ''; flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on'); beep('praise');
        var c = grab(); st.shots.push(c); var t = h('img'); t.src = c.toDataURL('image/jpeg', .7); grid.appendChild(t); i++; render(); setTimeout(next, 900);
      })();
    })();
  }
  function rr(x, X, Y, W, H, R) { x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R); x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); }
  function render() {
    var F = st.frame, strip = st.layout === 'strip';
    var pw = strip ? 520 : 500, ph = pw * 0.75, pad = 34, gap = 22, head = 120, foot = 150;
    var W = strip ? pw + pad * 2 : pw * 2 + gap + pad * 2;
    var H = strip ? head + (ph * 4) + gap * 3 + foot : head + ph * 2 + gap + foot;
    out.width = W; out.height = H; var x = out.getContext('2d');
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, F.bg[0]); g.addColorStop(1, F.bg[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (F.circuit) { x.strokeStyle = 'rgba(191,246,255,.25)'; x.lineWidth = 3; for (var k = 0; k < 22; k++) { var sx = (k * 97) % W, sy = (k * 173) % H; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 60, sy); x.lineTo(sx + 60, sy + 50); x.stroke(); x.beginPath(); x.arc(sx + 60, sy + 50, 6, 0, 7); x.stroke(); } }
    if (F.bubbles) { x.fillStyle = 'rgba(255,255,255,.35)'; for (var b = 0; b < 9; b++) { rr(x, (b * 131) % (W - 120), (b * 211) % (H - 60), 110, 44, 20); x.fill(); } }
    x.fillStyle = F.ink; x.textAlign = 'center'; x.font = '900 44px "Baloo 2","Be Vietnam Pro",system-ui,sans-serif'; x.fillText(F.top, W / 2, 78);
    for (var i = 0; i < 4; i++) {
      var cx = strip ? pad : pad + (i % 2) * (pw + gap), cy = strip ? head + i * (ph + gap) : head + Math.floor(i / 2) * (ph + gap);
      x.save(); rr(x, cx - 6, cy - 6, pw + 12, ph + 12, 22); x.fillStyle = 'rgba(255,255,255,.9)'; x.fill(); rr(x, cx, cy, pw, ph, 16); x.clip();
      if (st.shots[i]) { x.filter = st.filter; x.drawImage(st.shots[i], cx, cy, pw, ph); x.filter = 'none'; } else { x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(cx, cy, pw, ph); x.fillStyle = 'rgba(0,0,0,.25)'; x.font = '700 30px system-ui'; x.fillText('Ảnh ' + (i + 1), cx + pw / 2, cy + ph / 2 + 10); }
      x.restore();
      x.font = '56px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.fillText(F.st[i % F.st.length], cx + (i % 2 ? 26 : pw - 26), cy + ph - 8);
    }
    var fy = H - foot + 52; x.fillStyle = F.ink; x.font = '800 30px "Be Vietnam Pro",system-ui,sans-serif'; x.fillText(F.bot, W / 2, fy);
    var d = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10).split('-').reverse().join('/');
    x.font = '700 26px "Be Vietnam Pro",system-ui,sans-serif'; x.fillText((st.cap ? st.cap + ' · ' : '') + '📸 ' + d, W / 2, fy + 46);
    x.font = '700 20px system-ui'; x.globalAlpha = .8; x.fillText('Photobooth CLB AI Trường T', W / 2, H - 22); x.globalAlpha = 1;
  }
  function save() {
    render(); var name = 'photobooth-clb-ai-' + Date.now() + '.png';
    out.toBlob(function (b) { if (!b) return; var u = URL.createObjectURL(b); var a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); say('Tải về rồi đó! Khoe ảnh nhớ ghi “Photobooth CLB AI” nha. Hí hí!', 'laugh'); }, 'image/png');
  }
  var CSS = [
    '.v17-wrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;align-items:start}',
    '.v17-cam,.v17-side{background:#fff;border-radius:26px;padding:16px;box-shadow:0 10px 30px rgba(60,40,140,.12);border:3px solid #efe9ff}',
    '.v17-stage{position:relative;aspect-ratio:4/3;border-radius:18px;overflow:hidden;background:linear-gradient(135deg,#2a1f7a,#7b5cff)}',
    '.v17-stage video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1);display:none}.v17-stage.live video{display:block}.v17-stage.live .v17-ph{display:none}',
    '.v17-ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;text-align:center;padding:16px}.v17-ph span{font-size:56px}.v17-ph b{font-size:19px}.v17-ph small{opacity:.85}',
    '.v17-cd{position:absolute;inset:0;display:grid;place-items:center;font-size:140px;font-weight:900;color:#fff;text-shadow:0 6px 24px rgba(0,0,0,.45);pointer-events:none}.v17-cd.pop{animation:v17pop .9s}',
    '@keyframes v17pop{0%{transform:scale(1.6);opacity:0}30%{transform:scale(1);opacity:1}100%{opacity:.2}}',
    '.v17-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}.v17-flash.on{animation:v17f .45s}@keyframes v17f{0%{opacity:.95}100%{opacity:0}}',
    '.v17-ctr{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;justify-content:center}',
    '.v17-btn{border:0;border-radius:99px;padding:12px 20px;font:inherit;font-weight:900;font-size:16px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#7b5cff,#ff6b9a);box-shadow:0 5px 0 #5a3fd6}.v17-btn.go{background:linear-gradient(135deg,#1fb488,#3fd0a5);box-shadow:0 5px 0 #128a66}.v17-btn:disabled{opacity:.5;cursor:default}',
    '.v17-thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.v17-thumbs img{width:100%;border-radius:10px;aspect-ratio:4/3;object-fit:cover}',
    '.v17-side{display:grid;gap:9px}.v17-lb{color:#2a1f7a;font-size:15px}.v17-chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.v17-chip{border:2px solid #e1dbff;background:#faf8ff;border-radius:99px;padding:6px 11px;font:inherit;font-size:14px;font-weight:800;color:#2a1f7a;cursor:pointer}.v17-chip.on{background:#7b5cff;border-color:#7b5cff;color:#fff}',
    '.v17-in{font:inherit;font-size:15px;padding:9px 12px;border-radius:12px;border:2px solid #e1dbff}',
    '.v17-out{width:100%;max-height:520px;object-fit:contain;border-radius:14px;background:#f4f0ff}',
    '.v17-note{color:#6a6690;font-size:13px;line-height:1.45}',
    '@media(max-width:860px){.v17-wrap{grid-template-columns:1fr}}'
  ].join('\n');
  function mount() {
    if (document.getElementById('photobooth')) return true;
    var main = document.getElementById('main') || document.querySelector('main'); var join = document.getElementById('tham-gia'); if (!main || !document.getElementById('mainNav')) return false;
    var sec = build(); if (join && join.parentNode === main) main.insertBefore(sec, join); else main.appendChild(sec);
    if (!document.querySelector('#mainNav a[href="#photobooth"]')) {
      var ref = document.querySelector('#mainNav a[href="#mo-hinh"]') || document.querySelector('#mainNav a[href="#tham-gia"]');
      var a = document.createElement('a'); a.href = '#photobooth'; a.dataset.v = 'photobooth'; a.innerHTML = '<span class="nav-ic" style="--ic:var(--p-pink)" aria-hidden="true">📸</span><span>Photobooth CLB AI</span>';
      if (ref) ref.parentNode.insertBefore(a, ref.nextSibling); else document.getElementById('mainNav').appendChild(a);
    }
    if (!document.getElementById('v17-css')) { var s = document.createElement('style'); s.id = 'v17-css'; s.textContent = CSS; document.head.appendChild(s); }
    sec.classList.add('view-off'); render();
    if (location.hash === '#photobooth') setTimeout(function () { var t = document.createElement('a'); t.href = '#photobooth'; document.body.appendChild(t); t.click(); t.remove(); }, 300);
    document.addEventListener('click', function (e) { var l = e.target.closest && e.target.closest('a[href^="#"]'); if (l && l.getAttribute('href') !== '#photobooth' && st.stream && !l.closest('.v17-sec')) stopCam(); }, true);
    return true;
  }
  function boot() { var n = 0; (function w() { if (!mount() && n++ < 80) setTimeout(w, 300); })(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 800); }); else setTimeout(boot, 800);
})();
