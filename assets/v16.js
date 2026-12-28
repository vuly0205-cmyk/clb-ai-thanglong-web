/* CLB AI Trường T · v16 – Mầm Anh ngữ: đọc to, ghi âm, Mầm nghe rồi nhận xét (khen/chê/trêu); Ký cam kết: hiện danh sách các bạn đã ký */
(function () {
  'use strict';
  var P = 'clbmam_';
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
  function put(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (_) {} }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ML() { return window.MamLi || null; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  var API = '/api/';

  /* ================= ĐỌC TO CHO MẦM NGHE ================= */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var enVoice = null;
  function findEn() { try { var vs = speechSynthesis.getVoices(); enVoice = vs.filter(function (v) { return /^en[-_]US/i.test(v.lang) && /natural|google|online/i.test(v.name); })[0] || vs.filter(function (v) { return /^en[-_]US/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null; } catch (_) {} }
  if (window.speechSynthesis) { findEn(); try { speechSynthesis.addEventListener('voiceschanged', findEn); } catch (_) {} }
  function sayEn(t, slow) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); if (enVoice) u.voice = enVoice; u.lang = enVoice ? enVoice.lang : 'en-US'; u.rate = slow ? 0.65 : 0.95; speechSynthesis.speak(u); } catch (_) {} }
  function toks(s) { return String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean); }
  function scoreOf(target, said) {
    var T = toks(target), S = toks(said); if (!T.length) return { p: 0, miss: [] };
    var pool = S.slice(), hit = [], miss = [];
    T.forEach(function (w) { var i = pool.indexOf(w); if (i >= 0) { hit.push(w); pool.splice(i, 1); } else miss.push(w); });
    return { p: hit.length / T.length, miss: miss, hit: hit };
  }
  function verdict(sc, said, target) {
    var m = sc.miss.slice(0, 2).map(function (w) { return '“' + w + '”'; }).join(' với ');
    if (!said) return ['Haha, nói gì nhỏ xíu Mầm nghe không ra luôn! Nói to lên, rõ từng chữ nha! 😜', 'laugh', 0, 'Nói gì nhỏ xíu, Mầm nghe không ra luôn! Nói to lên, rõ từng chữ nha!'];
    if (sc.p >= 0.9) return [pick(['Ờ, chuẩn đó. Đừng vội tự hào, đọc thêm lần nữa cho chắc 😏', 'Được! Phát âm ổn rồi. Mai Mầm kiểm tra lại đó 😎', 'Chuẩn. Hứ, không có gì để chê luôn 😤']), 'praise', 3];
    if (sc.p >= 0.7) return ['Tạm được. ' + m + ' còn lơ lớ lắm đó. Nghe mẫu rồi đọc lại! 😏', 'tsk', 2, 'Tạm được. Vẫn còn lơ lớ lắm đó. Nghe mẫu rồi đọc lại!'];
    if (sc.p >= 0.4) return ['Mầm chỉ nghe ra “' + said + '” thôi! ' + (m ? m + ' đâu rồi? ' : '') + 'Đọc to, rõ từng chữ coi nào! 😤', 'tsk', 1, 'Mầm nghe không ra mấy chữ cuối! Đọc to, rõ từng chữ coi nào!'];
    return ['Haha, Mầm nghe thành “' + said + '” luôn á! Đọc kiểu gì vậy? Bấm 🐢 nghe chậm rồi đọc lại ngay! 😤', 'laugh', 0, 'Haha, Mầm nghe thành chữ khác luôn á! Đọc kiểu gì vậy? Nghe chậm rồi đọc lại ngay!'];
  }
  function reader() {
    var card = document.querySelector('#anh-ngu .x13-word'); if (!card || document.getElementById('v16-read')) return !!document.getElementById('v16-read');
    var word = (card.querySelector('.x13-w-en') || {}).textContent || '';
    var sent = (card.querySelector('.x13-w-ex b') || {}).textContent || '';
    var box = h('div', 'v16-read'); box.id = 'v16-read';
    box.appendChild(h('div', 'v16-hd', '<span class="v16-mam">🌱</span><div><b>🎙️ Đọc to cho Mầm nghe!</b><small>Mầm bắt bạn đọc thật to, ghi âm lại, rồi Mầm nhận xét. Đọc chuẩn 3 lần là xong bài hôm nay.</small></div>'));
    var tabs = h('div', 'v16-tabs'); var target = word;
    [['Từ', word], ['Câu ví dụ', sent]].forEach(function (t, i) { if (!t[1]) return; var b = h('button', 'v16-tab' + (i ? '' : ' on'), t[0] + ': <b>' + esc(t[1]) + '</b>'); b.type = 'button'; b.addEventListener('click', function () { target = t[1]; tabs.querySelectorAll('.v16-tab').forEach(function (x) { x.classList.toggle('on', x === b); }); res.innerHTML = ''; }); tabs.appendChild(b); });
    box.appendChild(tabs);
    var row = h('div', 'v16-row');
    var bListen = h('button', 'v16-btn', '🔊 Nghe mẫu'); bListen.type = 'button'; bListen.addEventListener('click', function () { sayEn(target); });
    var bSlow = h('button', 'v16-btn', '🐢 Nghe chậm'); bSlow.type = 'button'; bSlow.addEventListener('click', function () { sayEn(target, true); });
    var bRec = h('button', 'v16-btn v16-rec', '🎙️ Bấm để đọc'); bRec.type = 'button';
    var bMine = h('button', 'v16-btn', '▶ Nghe lại giọng mình'); bMine.type = 'button'; bMine.hidden = true;
    row.append(bListen, bSlow, bRec, bMine); box.appendChild(row);
    var meter = h('div', 'v16-meter', '<i></i>'); box.appendChild(meter);
    var res = h('div', 'v16-res'); box.appendChild(res);
    var good = get('en_reads', {}); var day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); if (good.day !== day) good = { day: day, n: 0 };
    var cnt = h('div', 'v16-cnt'); function paintCnt() { cnt.innerHTML = 'Đọc chuẩn hôm nay: ' + '<b>' + Math.min(good.n, 3) + '/3</b> ' + '🟢'.repeat(Math.min(good.n, 3)) + '⚪'.repeat(Math.max(0, 3 - good.n)); } paintCnt(); box.appendChild(cnt);
    box.appendChild(h('small', 'v16-note', '🔒 Bản ghi âm chỉ nằm trên máy bạn, web CLB không lưu. Phần nhận dạng giọng nói do trình duyệt (Chrome, Edge…) thực hiện.' + (SR ? '' : ' Trình duyệt này chưa nhận dạng được giọng nói: bạn vẫn ghi âm, nghe lại và tự so với giọng mẫu nhé.')));
    var url = null, rec = null, stream = null, recog = null, busy = false, raf = 0;
    function stopAll() { try { if (rec && rec.state !== 'inactive') rec.stop(); } catch (_) {} try { if (recog) recog.stop(); } catch (_) {} if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; cancelAnimationFrame(raf); meter.firstChild.style.width = '0'; document.body.classList.remove('v16-rec'); }
    function finish(said) {
      if (!busy) return; busy = false; stopAll(); bRec.textContent = '🎙️ Đọc lại'; bRec.classList.remove('on');
      var sc = scoreOf(target, said); var v = verdict(sc, said, target);
      var words = toks(target).map(function (w) { return '<span class="' + (sc.miss && sc.miss.indexOf(w) >= 0 ? 'no' : 'ok') + '">' + esc(w) + '</span>'; }).join(' ');
      res.innerHTML = (said ? '<div class="v16-said">👂 Mầm nghe được: <b>“' + esc(said) + '”</b></div><div class="v16-words">' + words + '</div><div class="v16-score">' + '⭐'.repeat(v[2]) + '☆'.repeat(3 - v[2]) + ' · ' + Math.round(sc.p * 100) + '% đúng</div>' : '') + '<p class="v16-v">' + esc(v[0]) + '</p>';
      var m = ML(); if (m) m.play(v[1], v[3] || v[0], v[2] < 2 ? 'scold' : null);
      if (v[2] >= 2) { good.n++; put('en_reads', good); paintCnt(); if (good.n === 3) setTimeout(function () { var b = [].slice.call(document.querySelectorAll('#anh-ngu button')).filter(function (x) { return /đã đọc to 3 lần/i.test(x.textContent) && !x.disabled; })[0]; if (b) b.click(); }, 2600); }
    }
    function selfCheck() {
      res.innerHTML = '<p class="v16-v">Nghe lại giọng mình rồi so với giọng mẫu. Bạn thấy sao?</p>';
      var r = h('div', 'v16-row'); [['😎 Giống y chang', 3], ['🙂 Gần giống', 2], ['😅 Chưa giống', 0]].forEach(function (o) { var b = h('button', 'v16-btn', o[0]); b.type = 'button'; b.addEventListener('click', function () { var t = o[1] === 3 ? 'Tự tin ghê! Hí hí, nhưng mai Mầm kiểm tra lại đó nha 😏' : o[1] === 2 ? 'Gần rồi! Nghe chậm thêm một lần rồi đọc lại cho chuẩn nha 💪' : 'Thật thà ghê, Mầm thích! Nghe 🐢 chậm rồi đọc lại từng chữ nhé 🌱'; res.innerHTML = '<p class="v16-v">' + esc(t) + '</p>'; var m = ML(); if (m) m.play(o[1] ? 'praise' : 'laugh', t); if (o[1] >= 2) { good.n++; put('en_reads', good); paintCnt(); } }); r.appendChild(b); }); res.appendChild(r);
    }
    bRec.addEventListener('click', function () {
      if (busy) { finish(lastSaid); return; }
      var m = ML(); if (m) m.play('pop', pick(['Đọc to lên nào! Mầm đang nghe nè!', 'Nói rõ từng chữ nha, Mầm nghe hết đó!', 'Ba, hai, một… đọc!']));
      busy = true; lastSaid = ''; res.innerHTML = '<p class="v16-v">🎧 Mầm đang nghe… đọc to “' + esc(target) + '” rồi bấm lại nút để dừng.</p>'; bRec.textContent = '⏹ Đọc xong'; bRec.classList.add('on');
      setTimeout(function () {
        document.body.classList.add('v16-rec');
        if (navigator.mediaDevices && window.MediaRecorder) navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
          stream = s; var chunks = []; try { rec = new MediaRecorder(s); } catch (_) { rec = null; }
          if (rec) { rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); }; rec.onstop = function () { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); bMine.hidden = false; if (!SR) selfCheck(); }; rec.start(); }
          try { var actx = new (window.AudioContext || window.webkitAudioContext)(); var an = actx.createAnalyser(); actx.createMediaStreamSource(s).connect(an); var buf = new Uint8Array(an.fftSize); (function loop() { an.getByteTimeDomainData(buf); var mx = 0; for (var i = 0; i < buf.length; i++) mx = Math.max(mx, Math.abs(buf[i] - 128)); meter.firstChild.style.width = Math.min(100, mx * 1.6) + '%'; raf = requestAnimationFrame(loop); })(); } catch (_) {}
        }).catch(function () { res.innerHTML = '<p class="v16-v">Mầm chưa được dùng micro 🙈 Bấm biểu tượng ổ khóa cạnh địa chỉ web → cho phép Micro rồi thử lại nhé.</p>'; busy = false; bRec.textContent = '🎙️ Bấm để đọc'; bRec.classList.remove('on'); });
        if (SR) {
          try {
            recog = new SR(); recog.lang = 'en-US'; recog.interimResults = true; recog.maxAlternatives = 3; recog.continuous = false;
            recog.onresult = function (e) { var best = '', bp = -1; for (var i = 0; i < e.results.length; i++) { for (var j = 0; j < e.results[i].length; j++) { var t = e.results[i][j].transcript.trim(); var p = scoreOf(target, t).p; if (p > bp) { bp = p; best = t; } } } lastSaid = best; if (e.results[e.results.length - 1].isFinal) setTimeout(function () { finish(lastSaid); }, 400); };
            recog.onerror = function (e) { if (e.error === 'not-allowed') { res.innerHTML = '<p class="v16-v">Mầm chưa được dùng micro 🙈 Cho phép Micro rồi thử lại nhé.</p>'; } };
            recog.onend = function () { setTimeout(function () { finish(lastSaid); }, 500); };
            recog.start();
          } catch (_) { recog = null; }
        } else setTimeout(function () { if (busy) { busy = false; stopAll(); bRec.textContent = '🎙️ Đọc lại'; bRec.classList.remove('on'); } }, 6000);
      }, 900);
    });
    var lastSaid = '';
    bMine.addEventListener('click', function () { if (url) { var a = new Audio(url); a.play().catch(function () {}); } });
    var host = card.parentNode; if (host && host.id !== 'anh-ngu' && host.parentNode && host.children.length > 1) host.parentNode.insertBefore(box, host.nextSibling); else card.parentNode.insertBefore(box, card.nextSibling);
    return true;
  }

  /* ================= KÝ CAM KẾT: DANH SÁCH CÁC BẠN ĐÃ KÝ ================= */
  var listBox = null;
  function fmt(d) { return d ? d.slice(8, 10) + '/' + d.slice(5, 7) : ''; }
  function loadList() {
    if (!listBox) return;
    fetch(API + 'pledges', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      var L = (d && d.list) || []; var admin = ''; try { admin = sessionStorage.getItem('clb_admin') || ''; } catch (_) {}
      listBox.innerHTML = '<div class="v16-pl-hd">👥 Đã có <b>' + (d.n || L.length) + '</b> bạn ký cam kết' + (L.length ? '' : ' – bạn hãy là người đầu tiên!') + '</div>';
      var g = h('div', 'v16-pl-grid'); var me = get('pledge', null);
      L.forEach(function (p, i) { var c = h('div', 'v16-pl' + (me && me.name && me.name.trim().toLowerCase() === String(p.name).trim().toLowerCase() ? ' me' : ''), '<span>' + (i < 3 ? ['🥇', '🥈', '🥉'][i] : '✍️') + '</span><b>' + esc(p.name) + '</b><small>' + fmt(p.day) + '</small>'); if (admin) { var x = h('button', 'v16-del', '🗑'); x.type = 'button'; x.title = 'Xóa tên này (cô)'; x.addEventListener('click', function () { if (!confirm('Xóa “' + p.name + '” khỏi danh sách?')) return; fetch(API + 'pledges', { method: 'POST', headers: { 'content-type': 'application/json', 'x-admin-key': admin }, body: JSON.stringify({ del: p.id }) }).then(loadList); }); c.appendChild(x); } g.appendChild(c); });
      listBox.appendChild(g);
    }).catch(function () { listBox.innerHTML = '<div class="v16-pl-hd">👥 Danh sách các bạn đã ký sẽ hiện ở đây (cần mở trên web CLB).</div>'; });
  }
  function sendPledge(name) {
    return fetch(API + 'pledges', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: name }) }).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'Lỗi'); return d; }); }).then(function () { put('pledge_sent', name); loadList(); });
  }
  function pledge() {
    var card = document.querySelector('#quy-tac .x13-pledge'); if (!card) return false; if (listBox) return true;
    listBox = h('div', 'v16-plist'); card.parentNode.parentNode.insertBefore(listBox, card.parentNode.nextSibling);
    loadList();
    /* khi bấm “Ký cam kết” xong (web lưu trên máy) → gửi tên lên danh sách chung */
    var btn = [].slice.call(card.querySelectorAll('button')).filter(function (b) { return /Ký cam kết/.test(b.textContent); })[0];
    if (btn) btn.addEventListener('click', function () { setTimeout(function () { var s = get('pledge', null); if (s && s.name && get('pledge_sent', '') !== s.name) sendPledge(s.name).catch(function (e) { var t = document.getElementById('toast'); if (t) { t.textContent = '⚠ ' + e.message; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 3500); } }); }, 200); });
    /* đã ký trước đây mà chưa có trên danh sách */
    var s = get('pledge', null); if (s && s.name && get('pledge_sent', '') !== s.name) sendPledge(s.name).catch(function () {});
    return true;
  }

  function boot() {
    if (!document.getElementById('v16-css')) { var st = document.createElement('style'); st.id = 'v16-css'; st.textContent = CSS; document.head.appendChild(st); }
    var n = 0; (function wait() { var a = reader(), b = pledge(); if (!(a && b) && n++ < 80) setTimeout(wait, 300); })();
    setInterval(function () { var s = document.getElementById('quy-tac'); if (s && !s.classList.contains('view-off')) loadList(); }, 60000);
  }
  var CSS = [
    '.v16-read{margin-top:18px;background:#fff;border:3px solid #c9f0dd;border-radius:22px;padding:16px;display:grid;gap:10px;box-shadow:0 6px 0 #b4e9cf}',
    '.v16-hd{display:flex;gap:12px;align-items:center}.v16-mam{font-size:38px;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#d7ffe9,#5fd39f);flex:none}.v16-hd b{display:block;font-size:18px;color:#2a1f7a}.v16-hd small{color:#5b6380;font-size:14px;line-height:1.45}',
    '.v16-tabs,.v16-row{display:flex;flex-wrap:wrap;gap:8px}.v16-tab{border:2px solid #e1dbff;background:#faf8ff;border-radius:14px;padding:8px 12px;font:inherit;font-size:14.5px;color:#4b4f78;cursor:pointer;text-align:left}.v16-tab b{color:#2a1f7a}.v16-tab.on{border-color:#1fb488;background:#eafaf2}',
    '.v16-btn{border:0;border-radius:99px;padding:10px 15px;font:inherit;font-weight:900;font-size:15px;cursor:pointer;background:#f1edff;color:#2a1f7a}.v16-rec{background:linear-gradient(135deg,#ff6b7f,#ff9f1c);color:#fff;box-shadow:0 4px 0 #d2475a}.v16-rec.on{animation:v16p 1s infinite}',
    '@keyframes v16p{0%,100%{box-shadow:0 0 0 0 rgba(255,107,127,.6)}50%{box-shadow:0 0 0 10px rgba(255,107,127,0)}}',
    '.v16-meter{height:8px;background:#f1edff;border-radius:99px;overflow:hidden}.v16-meter i{display:block;height:100%;width:0;background:linear-gradient(90deg,#1fb488,#ffc94a,#ff6b7f);transition:width .08s}',
    '.v16-res{display:grid;gap:6px}.v16-said{font-size:15px;color:#3a3f66}.v16-words{display:flex;flex-wrap:wrap;gap:5px}.v16-words span{padding:3px 9px;border-radius:9px;font-weight:800}.v16-words .ok{background:#e3f9ee;color:#0e6b4c}.v16-words .no{background:#ffe9ec;color:#9b2c3a;text-decoration:underline wavy}',
    '.v16-score{font-weight:900;color:#c76f00}.v16-v{margin:0;font-weight:800;color:#2a1f7a;font-size:15.5px;line-height:1.5;background:#fff8e1;border-radius:12px;padding:9px 12px}',
    '.v16-cnt{font-size:15px;color:#3a3f66}.v16-note{color:#6a6690;font-size:12.5px;line-height:1.45}',
    '.v16-plist{margin:18px 0;background:#fff;border:2px solid #ffd6e3;border-radius:20px;padding:14px 16px}.v16-pl-hd{font-weight:900;color:#2a1f7a;font-size:16.5px;margin-bottom:10px}.v16-pl-hd b{color:#e0457b;font-size:20px}',
    '.v16-pl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;max-height:420px;overflow:auto}.v16-pl{display:flex;align-items:center;gap:8px;background:#fff6f9;border-radius:12px;padding:8px 10px;font-size:14.5px}.v16-pl b{flex:1;color:#2a1f7a;min-width:0;line-height:1.35}.v16-pl small{color:#8a84b5}.v16-pl.me{background:#eafaf2;outline:2px solid #1fb488}',
    '.v16-del{border:0;background:#ffe9ec;border-radius:8px;cursor:pointer;padding:2px 6px}'
  ].join('\n');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 500); }); else setTimeout(boot, 500);
})();
