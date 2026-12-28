/* CLB AI Trường T · v18 – Nhạc nền 8-bit do CLB tự soạn, MỖI TRÒ CHƠI MỘT BẢN NHẠC hợp không khí (đấu trường dồn dập, mật thư bí ẩn, đua xe tốc độ…), phát bằng trình duyệt – không cần file, không lo bản quyền. Nếu có assets/nhac-nen.mp3 thì dùng file đó cho mọi trò. */
(function () {
  'use strict';
  var KEY = 'clbmam_music';
  function on() { try { return localStorage.getItem(KEY) !== '0'; } catch (_) { return true; } }
  function setOn(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (_) {} }
  var SCALES = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], hmin: [0, 2, 3, 5, 7, 8, 11], pent: [0, 2, 4, 7, 9], dor: [0, 2, 3, 5, 7, 9, 10] };
  /* motif: bậc trong thang âm tính từ hợp âm của ô nhịp (null = nghỉ), 16 nốt móc kép/ô nhịp */
  var _ = null;
  var TRACKS = {
    arena: { t: '⚔️ Đấu trường dồn dập', bpm: 150, root: 57, sc: 'min', prog: [0, 5, 3, 4], lead: 'square', lv: 0.11, drum: 'rock',
      mot: [[0, _, 2, 4, _, 2, 4, 7, _, 4, 2, _, 4, _, 2, _], [4, _, 4, 5, 4, 2, _, 0, _, 2, 4, _, 7, _, 6, _]], bass: '8' },
    drag: { t: '🧲 Kéo thả tung tăng', bpm: 116, root: 65, sc: 'maj', prog: [0, 3, 4, 0], lead: 'triangle', lv: 0.18, drum: 'light',
      mot: [[0, _, 4, _, 2, _, 4, _, 7, _, 4, _, 2, _, _, _], [5, _, 4, _, 2, 4, _, 2, 0, _, _, 2, 4, _, _, _]], bass: 'bounce' },
    match: { t: '🧩 Ghép cặp nhẹ nhàng', bpm: 104, root: 67, sc: 'pent', prog: [0, 3, 1, 4], lead: 'triangle', lv: 0.17, drum: 'soft',
      mot: [[0, _, _, 2, _, 4, _, _, 3, _, 2, _, 0, _, _, _], [4, _, 3, _, 2, _, _, 3, 4, _, 5, _, 4, _, _, _]], bass: '4' },
    cipher: { t: '🔐 Mật thư bí ẩn', bpm: 92, root: 62, sc: 'hmin', prog: [0, 5, 6, 4], lead: 'sine', lv: 0.2, drum: 'tick', echo: true,
      mot: [[0, _, _, 4, _, _, 7, _, 6, _, _, 4, _, _, _, _], [5, _, 4, _, 2, _, _, 1, 0, _, _, _, 6, _, _, _]], bass: 'drone' },
    race: { t: '🏁 Đua tốc độ', bpm: 172, root: 67, sc: 'maj', prog: [0, 4, 5, 3], lead: 'square', lv: 0.1, drum: 'rock',
      mot: [[0, 2, 4, 7, 4, 2, 0, 2, 4, 7, 9, 7, 4, 2, 4, 7], [7, _, 7, 6, 7, _, 4, _, 5, 4, 2, 4, 0, _, _, _]], bass: '8' },
    shield: { t: '🛡️ Lá chắn hành động', bpm: 160, root: 64, sc: 'dor', prog: [0, 3, 6, 4], lead: 'square', lv: 0.1, drum: 'rock',
      mot: [[0, _, 0, 2, _, 4, _, 2, 0, _, 0, 2, _, 6, 4, _], [4, _, 5, 4, 2, _, 0, _, 2, _, 4, _, 7, _, _, _]], bass: '8' },
    tower: { t: '🧱 Xây tháp thong thả', bpm: 108, root: 60, sc: 'maj', prog: [0, 5, 3, 4], lead: 'triangle', lv: 0.18, drum: 'light',
      mot: [[0, _, 2, _, 4, _, 7, _, 4, _, 2, _, 4, _, _, _], [2, _, 4, _, 5, _, 4, _, 2, _, 0, _, 2, _, _, _]], bass: 'bounce' },
    garden: { t: '🌱 Vườn Mầm thư thái', bpm: 84, root: 65, sc: 'pent', prog: [0, 3, 2, 4], lead: 'sine', lv: 0.2, drum: 'none', echo: true,
      mot: [[0, _, _, _, 2, _, 4, _, _, _, 3, _, 2, _, _, _], [4, _, _, 3, _, 2, _, _, 0, _, _, _, _, _, _, _]], bass: '4' },
    song: { t: '🎶 Bài hát CLB: Năm điều nhớ nha' },
    chill: { t: '☕ Lo-fi chill tập trung', bpm: 72, root: 62, sc: 'dor', prog: [0, 3, 6, 2], lead: 'sine', lv: 0.07, drum: 'lofi', echo: true, pad: true, swing: 0.18,
      mot: [[_, _, 4, _, _, _, 2, _, _, _, _, _, 0, _, _, _], [_, _, _, _, 6, _, 4, _, _, _, 2, _, _, _, _, _], [_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _]], bass: 'lofi' },
    party: { t: '📸 Photobooth quẩy', bpm: 124, root: 60, sc: 'maj', prog: [0, 4, 5, 3], lead: 'square', lv: 0.1, drum: 'party',
      mot: [[0, _, 4, 7, _, 4, 0, _, 2, _, 5, 9, _, 5, 2, _], [4, _, 7, 11, _, 7, 4, 7, 5, 4, 2, 0, 2, _, _, _]], bass: 'bounce' }
  };
  function pickTrack() {
    if (visible('mo-hinh')) return 'song';
    if (visible('uom-mam') && focusing()) return 'chill';
    if (visible('photobooth')) return 'party';
    if (visible('thu-thach')) return 'garden';
    if (visible('tro-choi')) { var a = document.querySelector('#tro-choi .gtab.active'); var g = a && a.dataset.g; return TRACKS[g] ? g : 'arena'; }
    return null;
  }
  function focusing() { var b = document.querySelector('#uom-mam .x13-timer button'); return !!(b && /Tạm dừng/.test(b.textContent)); }
  function visible(id) { var s = document.getElementById(id); return !!(s && !s.classList.contains('view-off') && !s.hidden && s.offsetParent !== null); }

  var song = null, ctx = null, master = null, echoIn = null, timer = null, cur = null, T = null, step = 0, nextT = 0, mp3 = null, useMp3 = false, playing = false;
  var hz = function (n) { return 440 * Math.pow(2, (n - 69) / 12); };
  function deg(tr, chord, d) { var S = SCALES[tr.sc], L = S.length; var k = chord + d; var o = Math.floor(k / L); return tr.root + S[((k % L) + L) % L] + 12 * o; }
  function note(type, f, t, dur, vol, out) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (type === 'square' || type === 'sawtooth') { var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; o.connect(lp); lp.connect(g); } else o.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(out || master); o.start(t); o.stop(t + dur + 0.03);
  }
  function pad(f, t, dur, vol) {
    [-6, 6].forEach(function (det) { var o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.detune.value = det; lp.type = 'lowpass'; lp.frequency.value = 1400;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.25); g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(lp); lp.connect(g); g.connect(echoIn || master); o.start(t); o.stop(t + dur + 0.05); });
  }
  var nb = null;
  function noise(t, vol, hp, dur) {
    if (!nb) { nb = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate); var d = nb.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; s.buffer = nb;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
  }
  function kick(t, v) { var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.18); }
  function drums(kind, i, t) {
    var b = i % 16;
    if (kind === 'none') return;
    if (kind === 'lofi') { if (b === 0 || b === 10) kick(t, 0.32); if (b === 4 || b === 12) { var s2 = ctx.createBufferSource(), g2 = ctx.createGain(), lp = ctx.createBiquadFilter(); if (!nb) noise(t, 0.0001, 9000, 0.01); s2.buffer = nb; lp.type = 'bandpass'; lp.frequency.value = 1800; lp.Q.value = 0.7; g2.gain.setValueAtTime(0.09, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); s2.connect(lp); lp.connect(g2); g2.connect(master); s2.start(t); s2.stop(t + 0.2); } if (b % 2 === 0) noise(t, 0.012, 9000, 0.02); if (Math.random() < 0.25) noise(t + Math.random() * 0.1, 0.008 + Math.random() * 0.01, 3000, 0.008); return; }
    if (kind === 'tick') { if (b % 4 === 0) noise(t, 0.05, 8000, 0.03); if (b === 0) kick(t, 0.25); return; }
    if (kind === 'soft') { if (b % 8 === 0) kick(t, 0.25); if (b % 4 === 2) noise(t, 0.04, 7000, 0.03); return; }
    if (kind === 'light') { if (b % 8 === 0) kick(t, 0.35); if (b % 2 === 0) noise(t, b % 4 === 2 ? 0.08 : 0.035, 7000, 0.03); if (b === 12) noise(t, 0.1, 1800, 0.08); return; }
    if (kind === 'party') { if (b % 4 === 0) kick(t, 0.5); if (b % 8 === 4) { noise(t, 0.18, 1500, 0.12); noise(t + 0.02, 0.12, 1500, 0.1); } noise(t, b % 2 ? 0.03 : 0.07, 8000, 0.03); return; }
    /* rock */ if (b % 4 === 0 || b === 10) kick(t, 0.5); if (b % 8 === 4) noise(t, 0.2, 1200, 0.12); noise(t, b % 2 ? 0.035 : 0.08, 8000, 0.03);
  }
  function bassLine(tr, i, t, chord) {
    var b = i % 16, S16 = 60 / tr.bpm / 4, r = deg(tr, chord, 0) - 24;
    if (tr.bass === '8') { if (b % 2 === 0) note('triangle', hz(b % 4 === 2 ? r + 12 : r), t, S16 * 1.7, 0.32); }
    else if (tr.bass === 'bounce') { if (b % 4 === 0) note('triangle', hz(r), t, S16 * 1.8, 0.34); if (b % 4 === 2) note('triangle', hz(deg(tr, chord, 4) - 24), t, S16 * 1.5, 0.26); }
    else if (tr.bass === 'lofi') { if (b === 0) note('sine', hz(r), t, S16 * 7, 0.3); if (b === 8) note('sine', hz(r + 7), t, S16 * 6, 0.22); }
    else if (tr.bass === 'drone') { if (b === 0) note('sine', hz(r), t, S16 * 15, 0.3); }
    else if (b % 4 === 0) note('triangle', hz(r), t, S16 * 3.5, 0.3);
  }
  function schedule() {
    var S16 = 60 / T.bpm / 4;
    while (nextT < ctx.currentTime + 0.12) {
      var bar = Math.floor(step / 16), b = step % 16, chord = T.prog[bar % T.prog.length], mot = T.mot[Math.floor(bar / 2) % T.mot.length];
      var d = mot[b];
      if (d !== null && d !== undefined) { var n = deg(T, chord, d); if (bar % 8 >= 6) n += 12 * (b % 2 ? 0 : 0); note(T.lead, hz(n), nextT, S16 * (T.lead === 'sine' ? 3 : 1.6), T.lv, T.echo ? echoIn : null); if (T.lead === 'square' && bar % 4 === 3 && b % 4 === 0) note('triangle', hz(n + 12), nextT, S16, 0.05); }
      if (b % 8 === 0 && (T.bass === '4' || T.drum === 'none')) note('triangle', hz(deg(T, chord, 2)), nextT, S16 * 6, 0.07);
      if (T.pad && b === 0) { [0, 2, 4, 6].forEach(function (dd, q) { pad(hz(deg(T, chord, dd) - 12), nextT + q * 0.03, S16 * 16, 0.045); }); }
      bassLine(T, step, nextT, chord); drums(T.drum, step, nextT);
      nextT += S16 * (T.swing ? (b % 2 ? 1 - T.swing : 1 + T.swing) : 1); step++;
    }
  }
  function ensureCtx() {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { return false; }
    if (ctx.state === 'suspended') ctx.resume(); return true;
  }
  function startTrack(id) {
    if (id === 'song') {
      if (cur === 'song' && playing) return;
      if (playing) stop();
      song = song || new Audio('assets/nam-dieu-nho-nha.m4a'); song.loop = true; song.volume = 0; cur = 'song'; playing = true;
      song.play().then(function () { var v = 0; var f = setInterval(function () { v = Math.min(0.7, v + 0.07); song.volume = v; if (v >= 0.7) clearInterval(f); }, 120); }).catch(function () { playing = false; cur = null; paint(); });
      paint(); return;
    }
    if (song && cur === 'song') { song.pause(); }
    if (useMp3 && mp3) { if (!playing) { mp3.play().catch(function () {}); playing = true; } cur = 'mp3'; paint(); return; }
    if (!ensureCtx()) return;
    if (cur === id && playing) return;
    var old = master; if (old) { try { old.gain.cancelScheduledValues(ctx.currentTime); old.gain.setValueAtTime(old.gain.value, ctx.currentTime); old.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35); } catch (_) {} setTimeout(function () { try { old.disconnect(); } catch (_) {} }, 450); }
    clearInterval(timer);
    T = TRACKS[id]; cur = id; step = 0; playing = true;
    master = ctx.createGain(); master.gain.value = 0.0001; master.connect(ctx.destination); master.gain.exponentialRampToValueAtTime(id === 'chill' ? 0.22 : 0.3, ctx.currentTime + (id === 'chill' ? 2.5 : 0.9));
    echoIn = ctx.createGain(); echoIn.connect(master);
    if (T.echo) { var dl = ctx.createDelay(1); dl.delayTime.value = 60 / T.bpm * 0.75; var fb = ctx.createGain(); fb.gain.value = 0.35; echoIn.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(master); }
    nextT = ctx.currentTime + 0.08; timer = setInterval(schedule, 40); paint();
  }
  function stop() {
    if (!playing) return; playing = false; cur = null;
    if (mp3) mp3.pause(); if (song) song.pause();
    if (ctx && master) { var m = master; try { m.gain.cancelScheduledValues(ctx.currentTime); m.gain.setValueAtTime(m.gain.value, ctx.currentTime); m.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4); } catch (_) {} setTimeout(function () { try { m.disconnect(); } catch (_) {} }, 500); master = null; }
    clearInterval(timer); timer = null; paint();
  }
  var btn = null, gestured = false;
  function paint() {
    if (!btn) return; var id = pickTrack(); btn.hidden = !id;
    btn.innerHTML = playing ? '🎵 <b>' + (cur === 'mp3' ? 'Nhạc nền' : (TRACKS[cur] || {}).t || 'Nhạc') + '</b> · Tắt' : '🔇 Bật nhạc ' + (id && TRACKS[id] ? TRACKS[id].t : '');
    btn.classList.toggle('on', playing);
  }
  function check() { var id = pickTrack(); if (on() && id && !document.hidden && gestured) startTrack(id); else stop(); paint(); }
  function boot() {
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'v18-music'; btn.hidden = true;
    btn.addEventListener('click', function () { if (playing) { setOn(false); stop(); } else { setOn(true); gestured = true; check(); var m = window.MamLi; if (m) m.play('laugh', 'Bật nhạc rồi đó. Chơi cho đàng hoàng nha!'); } });
    document.body.appendChild(btn);
    var st = document.createElement('style'); st.textContent = '.v18-music{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:155;border:0;border-radius:99px;padding:9px 16px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;background:#2a1f7a;color:#fff;box-shadow:0 5px 0 #17104d,0 10px 24px rgba(42,31,122,.3);max-width:calc(100vw - 150px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.v18-music.on{background:linear-gradient(135deg,#ff9f1c,#ff6b9a);box-shadow:0 5px 0 #c64a63}@media(min-width:900px){.v18-music{left:auto;right:180px;transform:none;bottom:24px}}';
    document.head.appendChild(st);
    fetch('assets/nhac-nen.mp3', { method: 'HEAD' }).then(function (r) { if (r.ok && /audio|mpeg/.test(r.headers.get('content-type') || '')) { mp3 = new Audio('assets/nhac-nen.mp3'); mp3.loop = true; mp3.volume = 0.35; useMp3 = true; } }).catch(function () {});
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { if (!gestured) { gestured = true; setTimeout(check, 50); } }, { capture: true, passive: true }); });
    document.addEventListener('visibilitychange', check);
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.gtab, a[href^="#"], #uom-mam .x13-timer button')) setTimeout(check, 120); }, true);
    window.addEventListener('hashchange', function () { setTimeout(check, 150); });
    setInterval(check, 2500);
  }
  /* ⏳ Đếm ngược kì thi: mỗi giây kêu “tích – tắc” (chỉ khi ô đếm ngược đang hiện trên màn hình) */
  var TK = 'clbmam_tick'; function tickOn() { try { return localStorage.getItem(TK) !== '0'; } catch (_) { return true; } }
  var lastTick = 0, flip = false, seen = new WeakSet(), inView = new Set();
  function tickSound() {
    if (!gestured || document.hidden || !tickOn() || !ensureCtx()) return;
    var now = Date.now(); if (now - lastTick < 600) return; lastTick = now; flip = !flip;
    var t = ctx.currentTime + 0.01, o = ctx.createOscillator(), g = ctx.createGain(), bp = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(flip ? 1900 : 1350, t); o.frequency.exponentialRampToValueAtTime(flip ? 1500 : 1000, t + 0.04);
    bp.type = 'bandpass'; bp.frequency.value = flip ? 1800 : 1250; bp.Q.value = 4;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(bp); bp.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.09);
  }
  function hookCountdowns() {
    document.querySelectorAll('.x13-cd').forEach(function (box) {
      if (seen.has(box)) return; seen.add(box);
      var sec = box.querySelector('.x13-cd-nums > div:nth-child(4) > b'); if (!sec) return;
      var top = box.querySelector('.x13-cd-top');
      if (top && !top.querySelector('.v18-tick')) { var b = document.createElement('button'); b.type = 'button'; b.className = 'v18-tick'; var pt = function () { b.textContent = tickOn() ? '🔊' : '🔇'; b.title = tickOn() ? 'Tắt tiếng tích tắc' : 'Bật tiếng tích tắc'; }; pt(); b.addEventListener('click', function () { try { localStorage.setItem(TK, tickOn() ? '0' : '1'); } catch (_) {} document.querySelectorAll('.v18-tick').forEach(function (x) { x.textContent = tickOn() ? '🔊' : '🔇'; }); }); top.appendChild(b); }
      if (window.IntersectionObserver) new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) inView.add(box); else inView.delete(box); }); }).observe(box);
      new MutationObserver(function () { var msg = (box.querySelector('.x13-cd-msg') || {}).textContent || ''; if (/Đã thi xong/.test(msg)) return; if (inView.has(box) && box.offsetParent !== null) tickSound(); }).observe(sec, { childList: true, characterData: true, subtree: true });
    });
  }
  function bootTick() {
    var st = document.createElement('style'); st.textContent = '.x13-cd-top{position:relative}.v18-tick{position:absolute;top:0;right:0;border:0;background:#f1edff;border-radius:50%;width:30px;height:30px;cursor:pointer;font-size:15px}';
    document.head.appendChild(st); hookCountdowns(); setInterval(hookCountdowns, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 900); setTimeout(bootTick, 1500); }); else { setTimeout(boot, 900); setTimeout(bootTick, 1500); }
})();
