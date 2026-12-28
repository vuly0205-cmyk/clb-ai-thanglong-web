/* CLB AI Trường T · v18 – Nhạc nền vui nhộn cho Sân chơi & Photobooth (nhạc 8-bit do CLB tự soạn, phát bằng trình duyệt, không cần tải file, không lo bản quyền). Nếu có file assets/nhac-nen.mp3 thì dùng file đó. */
(function () {
  'use strict';
  var KEY = 'clbmam_music';
  function on() { try { return localStorage.getItem(KEY) !== '0'; } catch (_) { return true; } }
  function setOn(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (_) {} }
  var VIEWS = ['tro-choi', 'photobooth', 'thu-thach'];
  var ctx = null, master = null, timer = null, playing = false, step = 0, nextT = 0, mp3 = null, useMp3 = false;
  var BPM = 138, S16 = 60 / BPM / 4;
  /* giai điệu tự soạn: số = nốt MIDI, 0 = nghỉ; mỗi ô = 1 nốt móc kép */
  var A = [72, 0, 76, 79, 0, 76, 72, 0, 74, 0, 77, 81, 0, 77, 74, 0, 76, 0, 79, 84, 0, 79, 76, 79, 77, 76, 74, 72, 74, 0, 0, 0];
  var B = [69, 0, 72, 76, 0, 72, 69, 72, 71, 0, 74, 77, 0, 74, 71, 74, 72, 0, 76, 79, 81, 79, 76, 74, 72, 0, 74, 0, 72, 0, 0, 0];
  var MEL = A.concat(B, A, [69, 0, 72, 76, 79, 0, 77, 76, 74, 0, 77, 81, 79, 0, 77, 74, 76, 79, 84, 0, 83, 0, 81, 0, 79, 0, 76, 74, 72, 0, 0, 0]);
  var BASS = [48, 55, 50, 57, 52, 55, 53, 55, 45, 52, 47, 55, 48, 52, 43, 55];
  var f = function (n) { return 440 * Math.pow(2, (n - 69) / 12); };
  function note(type, freq, t, dur, vol) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  var noiseBuf = null;
  function hat(t, vol) {
    if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = ctx.createBufferSource(), g = ctx.createGain(), hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000;
    s.buffer = noiseBuf; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04); s.connect(hp); hp.connect(g); g.connect(master); s.start(t);
  }
  function kick(t) { var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.16); }
  function schedule() {
    while (nextT < ctx.currentTime + 0.12) {
      var i = step % MEL.length, m = MEL[i];
      if (m) note('square', f(m), nextT, S16 * 1.6, 0.12);
      if (i % 2 === 0) note('triangle', f(BASS[(i / 2) % BASS.length]), nextT, S16 * 1.8, 0.28);
      if (i % 4 === 0) kick(nextT);
      hat(nextT, i % 4 === 2 ? 0.12 : 0.05);
      if (i % 32 === 28) note('triangle', f(96), nextT, 0.08, 0.06);
      nextT += S16; step++;
    }
  }
  function start() {
    if (playing) return; playing = true;
    if (useMp3 && mp3) { mp3.play().catch(function () { playing = false; }); paint(); return; }
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { playing = false; return; }
    if (ctx.state === 'suspended') ctx.resume();
    master = ctx.createGain(); master.gain.value = 0.0001; master.connect(ctx.destination);
    master.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 1.2);
    nextT = ctx.currentTime + 0.05; timer = setInterval(schedule, 40); paint();
  }
  function stop() {
    if (!playing) return; playing = false;
    if (mp3) mp3.pause();
    if (ctx && master) { var m = master; try { m.gain.cancelScheduledValues(ctx.currentTime); m.gain.setValueAtTime(m.gain.value, ctx.currentTime); m.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4); } catch (_) {} setTimeout(function () { try { m.disconnect(); } catch (_) {} }, 500); }
    clearInterval(timer); timer = null; paint();
  }
  function inView() { return VIEWS.some(function (v) { var s = document.getElementById(v); return s && !s.classList.contains('view-off') && !s.hidden && s.offsetParent !== null; }); }
  var btn = null;
  function paint() { if (!btn) return; btn.textContent = playing ? '🎵 Nhạc: Bật' : '🔇 Nhạc: Tắt'; btn.classList.toggle('on', playing); btn.hidden = !inView(); }
  function check() { if (on() && inView() && !document.hidden && gestured) start(); else stop(); paint(); }
  var gestured = false;
  function boot() {
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'v18-music'; btn.hidden = true;
    btn.addEventListener('click', function () { setOn(!playing); if (!playing) { start(); var m = window.MamLi; if (m) m.play('laugh', 'Hí hí, bật nhạc lên quẩy nào!'); } else stop(); });
    document.body.appendChild(btn);
    var st = document.createElement('style'); st.textContent = '.v18-music{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:155;border:0;border-radius:99px;padding:9px 16px;font:inherit;font-weight:900;font-size:14.5px;cursor:pointer;background:#2a1f7a;color:#fff;box-shadow:0 5px 0 #17104d,0 10px 24px rgba(42,31,122,.3)}.v18-music.on{background:linear-gradient(135deg,#ff9f1c,#ff6b9a);box-shadow:0 5px 0 #c64a63}@media(min-width:900px){.v18-music{left:auto;right:180px;transform:none;bottom:24px}}';
    document.head.appendChild(st);
    /* dùng file nhạc riêng nếu cô tải lên assets/nhac-nen.mp3 */
    fetch('assets/nhac-nen.mp3', { method: 'HEAD' }).then(function (r) { if (r.ok && /audio|mpeg|octet/.test(r.headers.get('content-type') || '')) { mp3 = new Audio('assets/nhac-nen.mp3'); mp3.loop = true; mp3.volume = 0.35; useMp3 = true; } }).catch(function () {});
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { if (!gestured) { gestured = true; setTimeout(check, 50); } }, { capture: true, passive: true }); });
    document.addEventListener('visibilitychange', check);
    var pend = false; new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; check(); }, 250); }).observe(document.querySelector('main') || document.body, { attributes: true, attributeFilter: ['class', 'hidden'], subtree: true });
    setInterval(check, 2000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 900); }); else setTimeout(boot, 900);
})();
