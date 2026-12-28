window.__V14_ML_CSS = "\n/* ===== Mầm lì ===== */\n.ml-box{position:fixed;right:22px;bottom:86px;z-index:160;display:flex;align-items:flex-end;gap:10px;max-width:min(380px,calc(100vw - 28px));opacity:0;transform:translateY(16px) scale(.96);transition:opacity .25s,transform .25s;pointer-events:none}\n.ml-box.in{opacity:1;transform:none;pointer-events:auto}\n.ml-ava{position:relative;flex:none;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d7ffe9,#5fd39f);box-shadow:0 8px 20px rgba(30,120,80,.35),inset 0 -6px 0 rgba(0,0,0,.08);display:grid;place-items:center;order:2}\n.ml-leaf{position:absolute;top:-20px;left:50%;transform:translateX(-50%);font-size:30px}\n.ml-face{font-size:34px;line-height:1}\n.ml-box.scold .ml-ava{background:radial-gradient(circle at 35% 30%,#ffe1e1,#ff7b7b);box-shadow:0 8px 20px rgba(200,40,60,.35),inset 0 -6px 0 rgba(0,0,0,.08)}\n.ml-ava.shake{animation:mlShake .5s 2}.ml-ava.hop{animation:mlHop .6s 2}\n@keyframes mlShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(6deg)}}\n@keyframes mlHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-14px) scale(1.06)}70%{transform:translateY(0) scale(.97)}}\n.ml-bub{position:relative;background:#fff;border:3px solid #2a1f7a;border-radius:20px 20px 6px 20px;padding:10px 14px 12px;box-shadow:0 6px 0 #2a1f7a,0 16px 34px rgba(42,31,122,.28);order:1;min-width:0}\n.ml-box.scold .ml-bub{border-color:#d93a54;box-shadow:0 6px 0 #d93a54,0 16px 34px rgba(217,58,84,.25)}\n.ml-top{display:flex;align-items:center;gap:6px}.ml-top b{font-family:var(--fd,inherit);font-size:15px;color:#2a1f7a;flex:1}\n.ml-box.scold .ml-top b{color:#d93a54}\n.ml-gear,.ml-x,.ml-mute{border:0;background:#f1edff;border-radius:50%;width:28px;height:28px;font-size:15px;line-height:1;cursor:pointer;display:grid;place-items:center;color:#2a1f7a}\n.ml-txt{margin:6px 0 0;font-size:16px;line-height:1.5;font-weight:700;color:#2b2f55}\n.ml-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}\n.ml-cta{border:0;cursor:pointer;font-family:inherit;background:linear-gradient(135deg,#1fb488,#3fd0a5);color:#fff!important;font-weight:900;font-size:14.5px;padding:8px 14px;border-radius:99px;text-decoration:none;box-shadow:0 4px 0 #128a66}\n.ml-later{border:2px solid #d9d4f2;background:#fff;color:#6a6690;font-weight:800;font-size:14px;padding:6px 12px;border-radius:99px;cursor:pointer}\n@media(max-width:600px){.ml-box{right:12px;left:12px;bottom:78px;max-width:none}.ml-ava{width:54px;height:54px}.ml-face{font-size:28px}.ml-leaf{font-size:24px;top:-16px}.ml-txt{font-size:15px}}\n@media (prefers-reduced-motion:reduce){.ml-ava.shake,.ml-ava.hop{animation:none}}\n@media print{.ml-box{display:none!important}}\n";
/* CLB AI Trường T · v14 – Tờ rơi 5 bước NotebookLM (có hình minh hoạ chỉ từng chỗ + ví dụ), 1 nhiệm vụ/ngày ở Sân chơi, bớt phần lặp, Mầm lì (mắng yêu rồi khen, có tiếng) */
(function () {
  'use strict';
  var P = 'clbmam_';
  function lget(k, d) { try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
  function lput(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (_) {} }
  function todayVN() { return new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); }

  /* ---------- 1 nhiệm vụ/ngày: nhiệm vụ “tưới cây” không tính vào rương nữa (tưới cây vẫn có thưởng riêng ở Thử thách 15 ngày) ---------- */
  (function oneMission() {
    var t = todayVN(); var d = lget('daystats', {}) || {};
    if (d.date !== t) d = { date: t, done: {}, chest: false };
    d.done = d.done || {}; if (!d.done.tree) { d.done.tree = true; lput('daystats', d); }
  })();

  /* ---------- CSS ---------- */
  var CSS = [
    '#pcMissions li:nth-child(n+2){display:none!important}',
    '#hom-nay,#bon-buoc,.ft-head,.ft-links{display:none!important}',
    /* tờ rơi */
    '.v14-tools{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:26px 0 12px;font-weight:800;color:#4b4f78}',
    '.v14-print{border:0;border-radius:99px;padding:10px 16px;font:inherit;font-weight:900;color:#fff;background:linear-gradient(135deg,#7b5cff,#ff6b9a);box-shadow:0 4px 0 #5a3fd6;cursor:pointer}',
    '.v14-fly{position:relative;background:#fffdf7;border:3px dashed #c9b8ff;border-radius:28px;padding:28px 26px 22px;box-shadow:0 18px 40px rgba(60,40,140,.12);overflow:hidden;margin-bottom:28px}',
    '.v14-fly:before{content:"";position:absolute;left:0;right:0;top:0;height:12px;background:linear-gradient(90deg,#ff7a8a,#a98bff,#3fd0a5,#ffc94a,#5aaeff)}',
    '.v14-hd{text-align:center;margin:6px 0 16px}.v14-badge{display:inline-block;background:#2a1f7a;color:#ffe58a;font-weight:900;font-size:13px;letter-spacing:.08em;padding:6px 14px;border-radius:99px}',
    '.v14-hd h3{font-family:var(--fd,inherit);font-size:clamp(24px,3.6vw,36px);line-height:1.2;margin:10px 0 4px;color:#2a1f7a}.v14-hd p{margin:0;color:#4b4f78;font-size:16.5px}',
    '.v14-map{display:flex;justify-content:center;align-items:stretch;gap:6px;flex-wrap:wrap;background:#f4f0ff;border-radius:20px;padding:12px;margin-bottom:22px}',
    '.v14-ar{align-self:center;color:#8f78f0;font-size:22px;font-weight:900}',
    '.v14-stop{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:104px;max-width:150px;padding:10px 8px;border-radius:16px;border:2px solid transparent;background:#fff;font:inherit;color:#2a1f7a;cursor:pointer;transition:transform .2s}',
    '.v14-stop i{font-style:normal;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;color:#fff;font-weight:900;background:var(--fc)}.v14-stop span{font-size:24px}.v14-stop b{font-size:14px;line-height:1.25;text-align:center}',
    '.v14-stop:hover,.v14-stop.on{transform:translateY(-3px);border-color:var(--fc)}',
    '.v14-c0{--fc:#ff6b7f;--fs:#fff0f2}.v14-c1{--fc:#7b5cff;--fs:#f2eeff}.v14-c2{--fc:#1fb488;--fs:#e6faf3}.v14-c3{--fc:#e9a400;--fs:#fff7dc}.v14-c4{--fc:#2f8fe6;--fs:#e8f3ff}',
    /* hình minh hoạ NotebookLM */
    '.v14-shot{position:relative;margin:0 auto 26px;max-width:860px}',
    '.v14-shot-cap{text-align:center;font-weight:900;color:#2a1f7a;margin:0 0 10px;font-size:16px}',
    '.v14-app{display:grid;grid-template-columns:1fr 1.7fr 1fr;gap:10px;background:#eef1f8;border:2px solid #cfd6e6;border-radius:18px;padding:34px 10px 10px;position:relative;font-size:13.5px;color:#26304a}',
    '.v14-app:before{content:"Màn hình NotebookLM (hình minh hoạ)";position:absolute;left:14px;top:8px;font-weight:800;font-size:12.5px;color:#5b6380}',
    '.v14-pane{background:#fff;border-radius:12px;padding:10px;min-height:150px;position:relative}.v14-pane>small{display:block;font-weight:900;color:#5b6380;margin-bottom:6px;font-size:12px;letter-spacing:.04em}',
    '.v14-src{display:flex;gap:6px;align-items:center;background:#f3f6fb;border-radius:8px;padding:6px 8px;margin-bottom:6px}.v14-src input{accent-color:#1fb488}',
    '.v14-msg{border-radius:10px;padding:7px 9px;margin-bottom:7px;line-height:1.45}.v14-msg.me{background:#e8f3ff;margin-left:18%}.v14-msg.bot{background:#f6f6f6;margin-right:8%}',
    '.v14-cite{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:50%;background:#e9a400;box-shadow:0 0 0 3px #ffe7a3;color:#fff;font-size:11px;font-weight:900;margin:0 2px}',
    '.v14-ask{display:flex;gap:6px;align-items:center;border:2px solid #1fb488;border-radius:99px;padding:6px 10px;color:#7b8299;margin-top:8px}',
    '.v14-note{background:#fff7dc;border-radius:8px;padding:7px 8px;margin-bottom:6px}',
    '.v14-pin{display:inline-flex;align-items:center;gap:6px;margin:2px 0 6px;padding:3px 10px 3px 3px;border-radius:99px;background:var(--fc);color:#fff;font-weight:800;font-size:12.5px;line-height:1.2;box-shadow:0 4px 10px rgba(0,0,0,.15)}.v14-pin i{font-style:normal;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--fc);font-weight:900;font-size:14px;animation:v14pulse 1.8s infinite}',
    '.v14-hl{outline:3px solid var(--fc);outline-offset:2px}.v14-pane.v14-hl{outline-offset:-3px}',
    '@keyframes v14pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}',
    /* các bước */
    '.v14-road{position:relative;display:flex;flex-direction:column;gap:20px}.v14-road:before{content:"";position:absolute;left:33px;top:20px;bottom:20px;border-left:4px dotted #c9b8ff}',
    '.v14-st{position:relative;display:grid;grid-template-columns:70px 1fr;gap:16px;align-items:start;scroll-margin-top:110px}',
    '.v14-num{position:relative;z-index:1;width:70px;height:70px;border-radius:50%;background:var(--fc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 6px #fffdf7,0 8px 18px rgba(0,0,0,.15)}.v14-num b{font-size:30px;line-height:1}.v14-num small{font-size:10px;font-weight:900;letter-spacing:.08em}',
    '.v14-card{position:relative;background:#fff;border:2px solid var(--fc);border-radius:20px;padding:16px 18px}.v14-card:before{content:"";position:absolute;left:-13px;top:24px;border:11px solid transparent;border-right-color:var(--fc);border-left:0}',
    '.v14-st.on .v14-card{box-shadow:0 0 0 5px var(--fs),0 14px 30px rgba(44,42,101,.14)}',
    '.v14-top{display:flex;gap:12px;align-items:center}.v14-ic{font-size:32px;width:54px;height:54px;border-radius:15px;display:grid;place-items:center;background:var(--fs);flex:none}',
    '.v14-top small{display:block;color:var(--fc);font-weight:900;font-size:13px;letter-spacing:.04em}.v14-top h4{margin:2px 0 0;font-size:21px;line-height:1.25;color:#2a1f7a}',
    '.v14-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:14px;margin-top:12px}',
    '.v14-do{background:var(--fs);border-radius:14px;padding:12px 14px;align-self:start}.v14-lbl{display:block;font-size:14.5px;font-weight:900;color:#2a1f7a;margin-bottom:6px}',
    '.v14-do ul{margin:0;padding:0;list-style:none;display:grid;gap:7px}.v14-do li{position:relative;padding-left:25px;font-size:15px;line-height:1.5;color:#3a3f66}',
    '.v14-do li:before{content:"✓";position:absolute;left:0;top:1px;width:18px;height:18px;border-radius:50%;background:var(--fc);color:#fff;font-size:11px;font-weight:900;display:grid;place-items:center}',
    '.v14-ex{border:2px dashed var(--fc);border-radius:14px;padding:12px 14px}.v14-ex p{margin:0 0 8px;font-size:15px;line-height:1.5;color:#3a3f66}',
    '.v14-say{border-radius:11px;padding:8px 11px;margin-bottom:7px;font-size:14.5px;line-height:1.5}.v14-say em{display:block;font-style:normal;font-weight:900;font-size:12.5px;margin-bottom:2px}',
    '.v14-say.bad{background:#fff1f1;color:#9b2c3a}.v14-say.good{background:#eafaf2;color:#106b4f}.v14-say.note{background:#fff8e1;color:#6b4c00}',
    '.v14-copy{border:0;background:#2a1f7a;color:#fff;border-radius:99px;padding:5px 11px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;margin-top:4px}',
    '.v14-foot{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin-top:22px}.v14-foot span{background:#2a1f7a;color:#fff;font-weight:800;font-size:14px;padding:8px 14px;border-radius:99px}',
    '@media(max-width:860px){.v14-grid{grid-template-columns:1fr}.v14-app{grid-template-columns:1fr;padding-top:34px}.v14-pane{min-height:0}}',
    '@media(max-width:600px){.v14-fly{padding:22px 12px 16px;border-radius:20px}.v14-road:before{left:22px}.v14-st{grid-template-columns:48px 1fr;gap:11px}.v14-num{width:48px;height:48px}.v14-num b{font-size:21px}.v14-num small{display:none}.v14-card{padding:13px}.v14-card:before{top:13px}.v14-top h4{font-size:18px}.v14-ic{width:44px;height:44px;font-size:26px}',
    '.v14-map{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:8px}.v14-stop{min-width:0;padding:6px 2px;border-radius:12px}.v14-stop i{width:24px;height:24px;font-size:13px}.v14-stop span{font-size:18px}.v14-stop b{font-size:10.5px}.v14-ar{display:none}}',
    '@media print{body.v14-printing *{visibility:hidden!important}body.v14-printing .v14-fly,body.v14-printing .v14-fly *{visibility:visible!important}body.v14-printing .v14-fly{position:absolute;left:0;top:0;width:100%;box-shadow:none}.v14-st{break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}.v14-pin i{animation:none}}'
  ].join('\n');

  /* ---------- Nội dung tờ rơi ---------- */
  var STEPS = [
    { ic: '📖', name: 'Tự học', t: 'Đọc bài trong SGK, vở ghi', pin: 'SGK, vở ghi',
      do: ['Đọc kĩ bài trong SGK và vở ghi trước, chưa mở NotebookLM.', 'Gạch chân mốc thời gian, sự kiện, khái niệm chính.', 'Ghi ra giấy 1–2 chỗ mình chưa hiểu.'],
      ex: 'Bài “Cách mạng tháng Tám năm 1945”: gạch chân 19/8 (Hà Nội), 23/8 (Huế), 25/8 (Sài Gòn), 2/9 (Tuyên ngôn Độc lập).',
      note: 'Chỗ chưa hiểu: Vì sao gọi là “thời cơ ngàn năm có một”?' },
    { ic: '✏️', name: 'Tự làm', t: 'Làm bài bằng sức mình trước', pin: 'Vở bài tập',
      do: ['Tự trả lời câu hỏi, tự giải bài tập bằng sức mình.', 'Sai cũng được, quan trọng là mình đã tự nghĩ.', 'Đánh dấu câu nào mình còn phân vân.'],
      ex: 'Câu hỏi: “Nêu nguyên nhân thắng lợi của Cách mạng tháng Tám.” Tự viết 3 ý vào vở trong 10 phút.',
      note: 'Chưa làm xong thì chưa hỏi. Tự nghĩ trước – Hỏi AI sau!' },
    { ic: '💬', name: 'Hỏi NotebookLM', t: 'Nhờ gợi ý, chỉ lỗi, tạo câu hỏi', pin: 'Ô hỏi đáp',
      do: ['Tích chọn đúng tài liệu bài học ở cột Nguồn.', 'Gõ câu hỏi vào ô hỏi đáp: xin gợi ý, nhờ chỉ lỗi, nhờ ra câu hỏi.', 'Không xin “làm hộ”, không đưa thông tin cá nhân.'],
      bad: 'Viết giúp mình câu trả lời về nguyên nhân thắng lợi.',
      good: 'Đây là 3 ý mình viết về nguyên nhân thắng lợi: … Dựa vào tài liệu, chỉ ra ý nào đúng, ý nào còn thiếu, đừng viết lại giúp mình.' },
    { ic: '🔍', name: 'Đối chiếu', t: 'Bấm trích dẫn, so với tài liệu gốc', pin: 'Số trích dẫn',
      do: ['Bấm vào số trích dẫn [1], [2] trong câu trả lời.', 'Đọc đoạn gốc hiện ra, so với điều NotebookLM nói.', 'Thấy khác SGK thì tin SGK và hỏi thầy cô.'],
      ex: 'NotebookLM ghi “thời cơ khi Nhật đầu hàng Đồng minh [1]”. Bấm [1] → mở đúng đoạn SGK nói về thời cơ → khớp, mình yên tâm.',
      note: 'Câu trả lời không có số trích dẫn thì phải kiểm tra kĩ hơn.' },
    { ic: '📝', name: 'Tự ghi lại', t: 'Viết điều đã hiểu bằng lời mình', pin: 'Sổ tự học',
      do: ['Gấp máy lại, viết 3–5 dòng bằng lời của mình.', 'Ghi vào Sổ tự học cùng AI (Google Trang tính) hoặc vở.', 'Khai báo rõ phần nào có AI hỗ trợ.'],
      ex: 'Ghi: “Thắng lợi nhờ có Đảng lãnh đạo, chuẩn bị lực lượng lâu dài và chớp đúng thời cơ khi Nhật đầu hàng.”',
      note: 'Khai báo: Dùng NotebookLM: kiểm tra ý | Tự làm: dàn ý, câu trả lời.' }
  ];

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function copyText(t, b) { var done = function () { var o = b.textContent; b.textContent = '✅ Đã chép'; setTimeout(function () { b.textContent = o; }, 1500); }; try { navigator.clipboard.writeText(t).then(done, done); } catch (_) { done(); } }

  function goStep(i) {
    document.querySelectorAll('.v14-st').forEach(function (s, j) { s.classList.toggle('on', j === i); });
    document.querySelectorAll('.v14-stop').forEach(function (s, j) { s.classList.toggle('on', j === i); });
    var t = document.getElementById('buoc-' + (i + 1)); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function buildFlyer() {
    var fly = h('article', 'v14-fly'); fly.setAttribute('aria-label', 'Tờ rơi 5 bước học cùng NotebookLM');
    fly.appendChild(h('header', 'v14-hd', '<div class="v14-badge">TỜ RƠI · CLB AI TRƯỜNG T</div><h3>5 bước học cùng NotebookLM</h3><p>Học từ chính tài liệu của lớp. <b>Tự nghĩ trước – Hỏi AI sau.</b></p>'));
    var map = h('nav', 'v14-map'); map.setAttribute('aria-label', 'Bản đồ 5 bước');
    STEPS.forEach(function (s, i) {
      if (i) map.appendChild(h('span', 'v14-ar', '➜'));
      var b = h('button', 'v14-stop v14-c' + i, '<i>' + (i + 1) + '</i><span>' + s.ic + '</span><b>' + esc(s.name) + '</b>'); b.type = 'button';
      b.addEventListener('click', function () { goStep(i); }); map.appendChild(b);
    });
    fly.appendChild(map);
    /* hình minh hoạ màn hình NotebookLM, đánh số từng chỗ */
    var shot = h('figure', 'v14-shot');
    var pin = function (n, t) { return '<span class="v14-pin v14-c' + (n - 1) + '"><i>' + n + '</i>' + t + '</span>'; };
    shot.innerHTML = '<p class="v14-shot-cap">🖼️ Nhìn hình: mỗi số chỉ đúng chỗ bạn làm bước đó</p>' +
      '<div class="v14-app">' +
      '<div class="v14-pane v14-c0 v14-hl"><small>NGUỒN (tài liệu của lớp)</small>' + pin(1, 'Đọc kĩ nguồn trước') + '<div class="v14-src"><input type="checkbox" checked disabled>📕 SGK Lịch sử 12 – Bài CMT8</div><div class="v14-src"><input type="checkbox" checked disabled>📓 Vở ghi – Đề cương ôn</div><div class="v14-src"><input type="checkbox" disabled>📄 Tài liệu khác</div></div>' +
      '<div class="v14-pane"><small>CUỘC TRÒ CHUYỆN</small><div class="v14-msg me">Đây là 3 ý mình viết… chỉ ra ý nào còn thiếu, đừng viết lại giúp mình.</div><div class="v14-msg bot">Ý 1 và ý 2 đúng <span class="v14-cite">1</span>. Ý 3 còn thiếu vai trò của thời cơ khi Nhật đầu hàng <span class="v14-cite">2</span>.</div>' + pin(4, 'Bấm số trích dẫn để xem đoạn gốc') +
      '<div class="v14-ask v14-c2 v14-hl">💬 Bắt đầu nhập câu hỏi…</div>' + pin(3, 'Gõ câu hỏi ở đây') + '</div>' +
      '<div class="v14-pane"><small>GHI CHÚ CỦA MÌNH</small>' + pin(2, 'Tự làm trước') + '<div class="v14-note v14-c1 v14-hl">✏️ Bài tự viết: 3 ý nguyên nhân thắng lợi</div>' + pin(5, 'Tự ghi lại') + '<div class="v14-note v14-c4 v14-hl">📝 Điều mình hiểu, viết bằng lời mình…</div></div>' +
      '</div>';
    fly.appendChild(shot);
    var road = h('div', 'v14-road');
    STEPS.forEach(function (s, i) {
      var st = h('section', 'v14-st v14-c' + i); st.id = 'buoc-' + (i + 1);
      st.appendChild(h('div', 'v14-num', '<b>' + (i + 1) + '</b><small>BƯỚC</small>'));
      var c = h('div', 'v14-card');
      c.appendChild(h('div', 'v14-top', '<span class="v14-ic">' + s.ic + '</span><div><small>BƯỚC ' + (i + 1) + ' · TRÊN HÌNH: ' + esc(s.pin).toUpperCase() + '</small><h4>' + esc(s.name) + ': ' + esc(s.t) + '</h4></div>'));
      var g = h('div', 'v14-grid');
      g.appendChild(h('div', 'v14-do', '<span class="v14-lbl">📌 Làm thế nào?</span><ul>' + s.do.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'));
      var ex = h('div', 'v14-ex', '<span class="v14-lbl">📝 Ví dụ</span>');
      if (s.ex) ex.appendChild(h('p', '', esc(s.ex)));
      if (s.bad) ex.appendChild(h('div', 'v14-say bad', '<em>❌ Đừng hỏi</em>“' + esc(s.bad) + '”'));
      if (s.good) { var gd = h('div', 'v14-say good', '<em>✅ Hãy hỏi</em>“' + esc(s.good) + '”'); var cb = h('button', 'v14-copy', '📋 Chép câu này'); cb.type = 'button'; cb.addEventListener('click', function () { copyText(s.good, cb); }); gd.appendChild(h('br')); gd.appendChild(cb); ex.appendChild(gd); }
      if (s.note) ex.appendChild(h('div', 'v14-say note', '💡 ' + esc(s.note)));
      g.appendChild(ex); c.appendChild(g); st.appendChild(c); road.appendChild(st);
    });
    fly.appendChild(road);
    fly.appendChild(h('footer', 'v14-foot', '<span>🌱 Tự nghĩ trước – Hỏi AI sau</span><span>🔍 Có trích dẫn mới tin</span><span>🙋 Dùng AI thì khai báo</span>'));
    return fly;
  }

  function placeFlyer() {
    var flow = document.querySelector('#thu-vien .x13-flow'); if (!flow || document.querySelector('.v14-fly')) return !!document.querySelector('.v14-fly');
    var tools = h('div', 'v14-tools', '<span>📄 Tờ rơi 5 bước: xem hình, đọc ví dụ, rồi làm theo nhé!</span>');
    var pb = h('button', 'v14-print', '🖨️ In / lưu tờ rơi'); pb.type = 'button';
    pb.addEventListener('click', function () { document.body.classList.add('v14-printing'); setTimeout(function () { window.print(); }, 60); });
    window.addEventListener('afterprint', function () { document.body.classList.remove('v14-printing'); });
    tools.appendChild(pb);
    flow.parentNode.insertBefore(tools, flow); flow.parentNode.insertBefore(buildFlyer(), flow); flow.remove();
    return true;
  }

  /* ---------- Sắp xếp lại tên mục cho khớp 4 khu ---------- */
  var KICK = { '01 / VỀ CHÚNG MÌNH': 'VỀ CLB', '02 / HỌC LIỆU CỦA CLB': 'KHU 1 · HIỂU', '20 CÂU LỆNH MẪU': 'KHU 1 · HIỂU · 20 CÂU LỆNH MẪU', 'GÓC TUYÊN TRUYỀN': 'KHU 1 · HIỂU · INFOGRAPHIC', '04 / SÂN CHƠI AI': 'KHU 2 · LUYỆN', '05 / THỬ THÁCH TỰ HỌC': 'KHU 2 · LUYỆN', 'KHO TÀI LIỆU': 'KHU 3 · TRA CỨU', 'BÀI VIẾT & HOẠT ĐỘNG': 'KHU 3 · TRA CỨU · BÀI VIẾT', '🔥 CHUỖI LỬA & THÚ CƯNG': 'KHU 4 · KIỂM TRA · CHUỖI LỬA', '06 / KẾT NỐI CÙNG CLB': 'KẾT NỐI CÙNG CLB' };
  function tidy() {
    document.querySelectorAll('.section-kicker').forEach(function (k) { var t = k.textContent.trim(); if (KICK[t]) k.textContent = KICK[t]; });
    var ch = document.getElementById('pcChest'); if (ch && /cả 3/.test(ch.title || '')) ch.title = 'Xong nhiệm vụ hôm nay để mở rương +50 XP';
    document.querySelectorAll('.arcade-section .section-heading p').forEach(function (p) { if (/Hoàn thành nhiệm vụ hôm nay/.test(p.textContent) && !p.dataset.v14) { p.dataset.v14 = 1; p.innerHTML = p.innerHTML.replace('Hoàn thành nhiệm vụ hôm nay để mở rương thưởng', 'Mỗi ngày có <b>1 nhiệm vụ</b>: làm xong là mở rương thưởng'); } });
  }

  function boot() {
    if (!document.getElementById('v14-css')) { var st = document.createElement('style'); st.id = 'v14-css'; st.textContent = CSS + '\n' + window.__V14_ML_CSS; document.head.appendChild(st); }
    var tries = 0; (function wait() { tidy(); if (!placeFlyer() && tries++ < 60) setTimeout(wait, 250); })();
    setInterval(tidy, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); }); else setTimeout(boot, 300);
})();

/* ===== MẦM LÌ: mắng yêu rồi khen (kiểu chú cú Duo) ===== */
(function () {
  'use strict';
  var P = 'clbmam_';
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
  function put(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (_) {} }
  function sget(k) { try { return sessionStorage.getItem(P + k); } catch (_) { return null; } }
  function sput(k, v) { try { sessionStorage.setItem(P + k, v); } catch (_) {} }
  function today() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }); }
  function shift(ymd, n) { var d = new Date(ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function hourVN() { return Number(new Date().toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh', hour: 'numeric', hour12: false })) % 24; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function name() { var n = get('certName', ''); n = typeof n === 'string' ? n.split(/\s+[–-]\s+/)[0].trim() : ''; return n ? n.split(/\s+/).slice(-1)[0] : 'bạn'; }
  var LV = ['Tắt', 'Hiền', 'Lì', 'Siêu lì']; var LVE = ['🔕', '🙂', '😤', '🔥'];
  function lv() { var l = get('li_level', 2); return (l >= 0 && l <= 3) ? l : 2; }

  function state() {
    var p = get('player', {}) || {}; var t = today(); var days = p.days || {};
    var ds = get('daystats', {}) || {}; if (ds.date !== t) ds = { done: {}, chest: false };
    var active = (days[t] || 0) > 0 || get('checkin', '') === t;
    var alive = p.lastPlay === t || p.lastPlay === shift(t, -1);
    return { xp: p.xp || 0, streak: alive ? (p.streak || 0) : 0, lost: !alive && (p.xp || 0) > 0 ? (p.streak || 0) : 0,
      active: active, chest: !!ds.chest, checked: get('checkin', '') === t, hour: hourVN(), n: name() };
  }

  /* Mỗi câu: [mắng, khen, nút, hành động] */
  function lines(s, why) {
    var N = s.n, S = s.streak;
    if (why === 'back') return [pick(['Ơ kìa, ' + N + ' bỏ Mầm đi đâu nãy giờ vậy hả? 😒', 'Đi đâu mà lâu thế? Mầm đứng đợi mỏi cả lá luôn! 😾']),
      pick(['Thôi, quay lại là Mầm vui rồi. Làm 1 game cho ấm người nào! 🥰', 'Nhưng biết đường quay lại là giỏi rồi đó. Tiếp tục thôi! 💪']), '🎮 Vào sân chơi', '#tro-choi'];
    if (why === 'idle') return [pick(['Ngồi nhìn màn hình hoài vậy, định để Mầm làm hộ hả? 🤨', 'Lướt lướt nãy giờ mà chưa học chữ nào nha! 👀', 'Mầm thấy hết rồi đó, chưa làm gì cả! 😤']),
      pick(['Mầm biết ' + N + ' chỉ đang khởi động thôi. 1 game 3 phút là xong! ✨', 'Bắt đầu bằng việc nhỏ thôi, Mầm tin ' + N + ' làm được! 🌱']), '🎮 Chơi 1 game', '#tro-choi'];
    if (s.hour >= 23 || s.hour < 5) return [pick(['Giờ này mà còn thức hả?! Đi ngủ ngay cho Mầm! 😠', 'Khuya lắm rồi đó nha! Ai cho thức giờ này? 🌙😤']),
      pick(['Học chăm vậy Mầm thương lắm, nhưng não cần ngủ mới nhớ bài. Mai gặp nha! 💤', 'Chuỗi lửa để mai Mầm giữ giùm. Ngủ ngon, mai học tiếp nha! 🥰']), '😴 Đi ngủ thôi', 'close'];
    if (s.xp === 0 && !s.active) return [pick(['Ủa, bạn mới hả? Mầm đợi bạn lâu lắm rồi đó! 😤', 'Vào web mà chưa điểm danh, tính làm khách à? 🤨']),
      pick(['Nhưng mà chịu vào đây là giỏi lắm rồi! Điểm danh cái để nhận 5 XP đầu tiên nào 👋', 'Chào mừng nha! Bấm điểm danh là bắt đầu hành trình cùng Mầm 🌱']), '👋 Điểm danh', 'checkin'];
    if (!s.active && S > 0) return [pick(['Chuỗi 🔥 ' + S + ' ngày sắp tắt rồi kìa! Định để Mầm buồn thật hả? 😾', 'Hôm nay chưa học gì mà dám ngồi đây à? Lửa ' + S + ' ngày đang run cầm cập kìa! 🥶', 'Mầm đếm rồi: ' + S + ' ngày liền đó. Bỏ hôm nay là về 0 nha! 😤']),
      pick(['Nhưng Mầm biết ' + N + ' lì hơn thế! Điểm danh 1 cái là cứu được lửa 💪', 'Giữ ' + S + ' ngày được thì ngày ' + (S + 1) + ' dễ ợt. Làm thôi! 🔥']), '🔥 Cứu chuỗi ngay', 'checkin'];
    if (!s.active && s.lost > 0) return [pick(['Mấy hôm nay ' + N + ' trốn đâu vậy hả?! Mầm khô héo luôn rồi nè 🥀', 'Chuỗi ' + s.lost + ' ngày tắt ngúm rồi đó! Ai làm? Ai làm?! 😭']),
      pick(['Thôi, quay lại là quý rồi. Làm lại từ ngày 1, lần này lì hơn Mầm nha! 🌱', 'Ngã thì đứng dậy thôi. Mầm vẫn ở đây đợi ' + N + ' nè 🥰']), '🌱 Bắt đầu lại', 'checkin'];
    if (!s.active) return [pick(['Hôm nay chưa điểm danh nha! Định lặn luôn hả? 🤨', 'Ơ, vào web mà không chào Mầm một tiếng à? 😒']),
      pick(['Bấm điểm danh đi, Mầm tặng 5 XP liền! 🎁', 'Một cái bấm thôi là lửa sáng. Mầm tin bạn! 🔥']), '👋 Điểm danh', 'checkin'];
    if (!s.chest) return [pick(['Điểm danh rồi mà chưa làm nhiệm vụ, định “điểm danh cho có” hả? 🤨', 'Nhiệm vụ hôm nay vẫn nằm đó chờ kìa! Bỏ rơi nó à? 😾']),
      pick(['Chỉ 1 nhiệm vụ thôi, ' + N + ' xử đẹp là mở rương +50 XP! 🎁', 'Làm xong nhiệm vụ là Mầm khen cả ngày luôn! 🥰']), '🎯 Làm nhiệm vụ', '#tro-choi'];
    return [pick(['Hôm nay xong hết rồi á? Ghê vậy trời! 🤩', 'Nhiệm vụ xong, rương mở, lửa sáng… ' + N + ' làm Mầm hết chỗ chê luôn! 😳']),
      pick(['Nhưng mai mà không ghé là Mầm canh đó nha 👀', 'Giỏi lắm! Giờ đọc 1 bài viết để thông minh thêm chút nữa nhé 📰']), '📰 Đọc bài viết', '#bai-viet'];
  }


  /* ----- Âm thanh & giọng nói của Mầm ----- */
  var SND = ['🔇', '🎵', '🔊']; var SNDT = ['Tắt tiếng', 'Chỉ âm thanh', 'Âm thanh + giọng Mầm'];
  function snd() { var v = get('li_sound', 2); return (v >= 0 && v <= 2) ? v : 2; }
  var AC = null, unlocked = false, pending = null, pendAt = 0;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { AC = null; } } return AC; }
  function tone(f1, f2, t0, dur, type, vol, ctx) {
    var o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
    o.type = type; o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    fl.type = 'lowpass'; fl.frequency.value = type === 'triangle' || type === 'sine' ? 6000 : 1400;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(fl); fl.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  var SFX = {
    pop: function (c, t) { tone(500, 900, t, 0.12, 'sine', 0.25, c); },
    scold: function (c, t) { tone(260, 170, t, 0.22, 'sawtooth', 0.22, c); tone(240, 140, t + 0.28, 0.32, 'sawtooth', 0.22, c); tone(90, 70, t + 0.6, 0.18, 'square', 0.12, c); },
    praise: function (c, t) { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, f * 1.01, t + i * 0.08, 0.28, 'triangle', 0.2, c); }); tone(2093, 2637, t + 0.45, 0.35, 'sine', 0.08, c); },
    sulk: function (c, t) { tone(420, 180, t, 0.5, 'triangle', 0.22, c); tone(200, 120, t + 0.5, 0.3, 'sine', 0.15, c); },
    yay: function (c, t) { tone(392, 784, t, 0.18, 'square', 0.12, c); [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, f, t + 0.2 + i * 0.07, 0.25, 'triangle', 0.2, c); }); }
  };
  var VOICE = null;
  function findVoice() { try { var vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; VOICE = vs.filter(function (v) { return /^vi/i.test(v.lang); })[0] || null; } catch (_) { VOICE = null; } }
  if (window.speechSynthesis) { findVoice(); try { speechSynthesis.addEventListener('voiceschanged', findVoice); } catch (_) { speechSynthesis.onvoiceschanged = findVoice; } }
  function clean(t) { return String(t).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '').replace(/[“”"|]/g, ' ').replace(/\bXP\b/g, 'điểm').replace(/\s+/g, ' ').trim(); }
  function speak(t, cancel) {
    if (snd() < 2 || !window.speechSynthesis || !VOICE) return;
    try { if (cancel) speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(clean(t)); u.voice = VOICE; u.lang = VOICE.lang; u.rate = 1.08; u.pitch = 1.6; u.volume = 1; speechSynthesis.speak(u); } catch (_) {}
  }
  function play(name, line, cancel) {
    if (snd() === 0) return;
    var run = function () { var c = ac(); if (c && SFX[name]) { try { SFX[name](c, c.currentTime + 0.02); } catch (_) {} } if (line) setTimeout(function () { speak(line, cancel); }, name === 'praise' || name === 'yay' ? 350 : 550); };
    var c = ac(); if (c && c.state === 'running' && unlocked) run(); else { pending = run; pendAt = Date.now(); }
  }
  function unlock() {
    if (unlocked) return; var c = ac(); if (c && c.resume) c.resume(); unlocked = true;
    if (pending && Date.now() - pendAt < 20000 && box && !box.hidden) { var p = pending; pending = null; setTimeout(p, 80); } else pending = null;
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, unlock, { capture: true, passive: true }); });

  var box, ava, face, txt, cta, later, gear, mute, timer, hideT, typing = false;
  function build() {
    box = document.createElement('div'); box.className = 'ml-box'; box.hidden = true; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    box.innerHTML = '<div class="ml-ava"><span class="ml-leaf">🌱</span><span class="ml-face">😤</span></div><div class="ml-bub"><div class="ml-top"><b>Mầm lì</b><button type="button" class="ml-mute" title="Âm thanh"></button><button type="button" class="ml-gear" title="Đổi mức lì"></button><button type="button" class="ml-x" aria-label="Đóng">×</button></div><p class="ml-txt"></p><div class="ml-act"><button type="button" class="ml-cta"></button><button type="button" class="ml-later">Để sau</button></div></div>';
    document.body.appendChild(box);
    ava = box.querySelector('.ml-ava'); face = box.querySelector('.ml-face'); txt = box.querySelector('.ml-txt'); cta = box.querySelector('.ml-cta'); later = box.querySelector('.ml-later'); gear = box.querySelector('.ml-gear'); mute = box.querySelector('.ml-mute');
    mute.addEventListener('click', function () { var v = (snd() + 2) % 3; put('li_sound', v); paintGear(); if (window.speechSynthesis) speechSynthesis.cancel(); var m = v === 2 ? (VOICE ? 'Bật cả giọng Mầm rồi nè! Nghe rõ chưa? 🔊' : 'Bật âm thanh rồi! (Máy này chưa có giọng đọc tiếng Việt nên Mầm chỉ kêu “bíp” thôi 🎵)') : v === 1 ? 'Chỉ bật âm thanh, Mầm không nói nữa 🎵' : 'Tắt tiếng rồi. Mầm mắng thầm vậy 🤐'; showRaw(m, SND[v], null); if (v) play('pop', v === 2 ? m : null, true); clearTimeout(hideT); hideT = setTimeout(hide, 3800); });
    box.querySelector('.ml-x').addEventListener('click', function () { hide(); snooze(10); });
    later.addEventListener('click', function () {
      var m = pick(['“Để sau” là bao giờ? 😑 Thôi được, Mầm đợi 10 phút nha. Đúng 10 phút đó!', 'Lại “để sau”… Mầm ghi sổ rồi nha 📒😤 Hẹn 10 phút nữa!', 'Hứ! 😤 Nhưng Mầm vẫn thương. Lát quay lại nha!']);
      showRaw(m, '😑', null); play('sulk', m, true);
      snooze(10); clearTimeout(hideT); hideT = setTimeout(hide, 3800);
    });
    gear.addEventListener('click', function () { var l = (lv() + 1) % 4; put('li_level', l); paintGear(); showRaw(l === 0 ? 'Ờ, tắt thì tắt. Mầm im lặng… nhưng vẫn buồn đó 🥲 (bấm 🔕 để bật lại)' : l === 1 ? 'Chế độ Hiền 🙂: Mầm chỉ nhắc nhẹ lúc bạn mới vào thôi.' : l === 2 ? 'Chế độ Lì 😤: Mầm nhắc lúc mới vào, khi bạn ngồi không và khi bạn bỏ đi lâu.' : 'Chế độ SIÊU LÌ 🔥: Mầm bám theo nhắc liên tục. Chịu nổi không đó?', LVE[l], null); if (l) play('pop', null); clearTimeout(hideT); hideT = setTimeout(hide, 4200); });
    function go(href) { var a = document.createElement('a'); a.href = href; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove(); }
    cta.addEventListener('click', function () {
      var a = cta.dataset.act; hide();
      if (a === 'checkin') { go('#trang-chu'); setTimeout(function () { var b = document.getElementById('checkinBtn'); if (b) b.click(); }, 300); }
      else if (a && a.charAt(0) === '#') go(a);
    });
    paintGear();
  }
  function paintGear() { gear.textContent = LVE[lv()]; gear.title = 'Mức lì: ' + LV[lv()] + ' (bấm để đổi)'; if (mute) { mute.textContent = SND[snd()]; mute.title = SNDT[snd()] + ' (bấm để đổi)'; } }
  function snooze(min) { sput('li_snooze', String(Date.now() + min * 60000)); }
  function snoozed() { return Number(sget('li_snooze') || 0) > Date.now(); }
  function hide() { if (!box) return; box.classList.remove('in'); clearTimeout(timer); setTimeout(function () { box.hidden = true; }, 250); }
  function showRaw(t, f, act) {
    if (!box) build(); box.hidden = false; requestAnimationFrame(function () { box.classList.add('in'); });
    txt.textContent = t; face.textContent = f; box.classList.remove('scold', 'praise');
    box.querySelector('.ml-act').hidden = !act;
  }
  function say(why) {
    if (lv() === 0 && why !== 'praise') return; if (!box) build();
    var s = state(); var L = lines(s, why);
    showRaw(L[0], pick(['😤', '😾', '🤨', '😒']), null); play('scold', L[0], true);
    box.classList.add('scold'); void ava.offsetWidth; ava.classList.remove('shake'); void ava.offsetWidth; ava.classList.add('shake');
    clearTimeout(timer); clearTimeout(hideT);
    timer = setTimeout(function () {
      txt.textContent = L[1]; play('praise', L[1], false); face.textContent = pick(['🥰', '🤩', '😊', '😘']); box.classList.remove('scold'); box.classList.add('praise');
      ava.classList.remove('shake'); void ava.offsetWidth; ava.classList.add('hop');
      var act = box.querySelector('.ml-act'); act.hidden = false; cta.textContent = L[2]; cta.dataset.act = L[3]; hideT = setTimeout(hide, 15000);
    }, 2600);
  }
  function praise(t) {
    if (lv() === 0) return; if (!box) build();
    var s = state(); var wow = pick(['Ơ… làm thật luôn hả? Mầm tưởng bạn chỉ nói thôi chứ! 😳', 'Khoan, ai cho giỏi vậy?! 😤', 'Hứ, giỏi vậy ai chịu nổi! 😤']);
    showRaw(wow, '😳', null); play('scold', wow, true); box.classList.add('scold'); clearTimeout(timer); clearTimeout(hideT);
    timer = setTimeout(function () {
      txt.textContent = t + ' ' + pick(['Mầm tự hào về ' + s.n + ' lắm! 🥰', 'Cứ lì như vầy là Mầm ra hoa mất! 🌸', 'Tuyệt vời! Mai tiếp tục nha 🔥']); play('yay', txt.textContent, false);
      face.textContent = '🤩'; box.classList.remove('scold'); box.classList.add('praise'); ava.classList.remove('hop'); void ava.offsetWidth; ava.classList.add('hop');
      hideT = setTimeout(hide, 5200);
    }, 1700);
  }

  /* Nghe các thông báo nhỏ của web để khen đúng lúc */
  function watchToast() {
    var t = document.getElementById('toast'); if (!t) return;
    var last = '';
    new MutationObserver(function () {
      var m = t.textContent || ''; if (!m || m === last) return; last = m;
      if (/Xong nhiệm vụ/.test(m)) praise('Xong nhiệm vụ hôm nay rồi!');
      else if (/Mở rương/.test(m)) praise('Rương mở rồi, +50 XP về túi!');
      else if (/LÊN CẤP/.test(m)) praise('Lên cấp mới rồi kìa!');
      else if (/Điểm danh xong/.test(m)) praise('Điểm danh ngon lành!');
      else if (/Chuỗi \d+ ngày/.test(m)) praise('Chuỗi lửa vẫn sáng rực!');
    }).observe(t, { childList: true, characterData: true, subtree: true });
  }

  function start() {
    watchToast();
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b && /đã đọc to/i.test(b.textContent || '')) setTimeout(function () { praise('Đọc to 3 lần rồi, phát âm sẽ chuẩn dần đều!'); }, 300); }, true);
    var l = lv();
    if (l > 0 && !snoozed()) setTimeout(function () { if (!snoozed()) say('load'); }, l === 3 ? 2200 : 3800);
    // ngồi không, chưa học gì hôm nay
    var idle = 0; function poke() { idle = 0; }
    ['click', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, poke, { passive: true }); });
    setInterval(function () {
      idle += 5; var L2 = lv(); if (L2 < 2 || document.hidden || snoozed()) return;
      if (idle >= (L2 === 3 ? 45 : 90) && !state().active) { idle = 0; say('idle'); }
    }, 5000);
    // bỏ đi lâu rồi quay lại
    var away = 0;
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { away = Date.now(); return; }
      var L3 = lv(); if (L3 < 2 || snoozed() || !away) return;
      if (Date.now() - away > (L3 === 3 ? 30000 : 120000) && !state().chest) say('back');
    });
  }
  window.MamLi = { play: play, praise: praise, say: say };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 1200); }); else setTimeout(start, 1200);
})();
