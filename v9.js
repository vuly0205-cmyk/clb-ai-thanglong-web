/* CLB AI Trường T · v9 – bổ sung cho trang công khai: Mầm AI thông minh, tìm bạn chuỗi đôi, thống kê câu hỏi ẩn danh, đổi tên hiển thị. Được chèn bởi functions/index.js */
(function () {
  'use strict';
  /* ---------- 1. Đổi tên hiển thị “Thăng Long” → “Trường T” (giữ nguyên địa danh lịch sử) ---------- */
  var PAIRS = [['CLB AI Thăng Long – Trường THCS&THPT Thăng Long', 'CLB AI Trường T'], ['Trường THCS&THPT Thăng Long', 'Trường T'], ['học sinh THCS và THPT Thăng Long', 'học sinh Trường T'], ['THCS&THPT Thăng Long', 'Trường T'], ['#THCSTHPTThangLong', '#TruongT'], ['#CLBAITHANGLONG', '#CLBAITruongT'], ['THĂNG LONG', 'TRƯỜNG T'], ['Thăng Long', 'Trường T']];
  function fix(t) { if (typeof t !== 'string' || (t.indexOf('Thăng Long') < 0 && t.indexOf('THĂNG LONG') < 0 && t.indexOf('ThangLong') < 0 && t.indexOf('THANGLONG') < 0)) return t; t = t.split('Hoa Lư về Thăng Long').join('\u0000HL\u0000'); PAIRS.forEach(function (p) { t = t.split(p[0]).join(p[1]); }); return t.split('\u0000HL\u0000').join('Hoa Lư về Thăng Long'); }
  function deep(o) { if (typeof o === 'string') return fix(o); if (Array.isArray(o)) return o.map(deep); if (o && typeof o === 'object') { Object.keys(o).forEach(function (k) { o[k] = deep(o[k]); }); } return o; }
  try { if (window.CLB_BASE) window.CLB_BASE = deep(window.CLB_BASE); if (window.CLB_ARTICLES) window.CLB_ARTICLES = deep(window.CLB_ARTICLES); } catch (_) {}
  try { var ft = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t) { var a = Array.prototype.slice.call(arguments); a[0] = fix(String(t)); return ft.apply(this, a); }; } catch (_) {}
  function fixNode(n) { if (n.nodeType === 3) { var v = fix(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } else if (n.nodeType === 1 && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE') { var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); var x; while ((x = w.nextNode())) { var v2 = fix(x.nodeValue); if (v2 !== x.nodeValue) x.nodeValue = v2; } ['alt', 'title', 'aria-label', 'placeholder'].forEach(function (a) { if (n.hasAttribute && n.hasAttribute(a)) { var v3 = fix(n.getAttribute(a)); if (v3 !== n.getAttribute(a)) n.setAttribute(a, v3); } }); } }

  var API = '/api/';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rich = function (t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function toast(m) { var t = $('toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 3200); }
  var token = function () { try { return localStorage.getItem('clb_token') || ''; } catch (_) { return ''; } };
  function api(path, opt) { opt = opt || {}; var h = { 'content-type': 'application/json' }; var tk = token(); if (tk) h.authorization = 'Bearer ' + tk; Object.assign(h, opt.headers || {}); return fetch(API + path, { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || 'Máy chủ chưa sẵn sàng, bạn thử lại sau nhé.'); return d; }); }); }

  /* ---------- 2. Mầm AI ---------- */
  var CRISIS = ["muon chet", "tu tu", "tu sat", "khong muon song", "chan song", "ket thuc cuoc doi", "bien mat khoi", "tu lam dau", "tu hai", "cat tay", "rach tay", "nhay cau", "uong thuoc ngu", "bi danh", "bi dap", "bi xam hai", "bi so mo", "bi ep", "bi de doa", "bi tong tien", "bi bat coc", "bi bao luc", "bi quay roi", "gui anh nong", "doi gui anh", "bi lo anh"];
  var norm = function (t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); };
  var isCrisis = function (m) { var t = ' ' + norm(m) + ' '; return CRISIS.some(function (k) { return t.indexOf(' ' + k + ' ') >= 0 || t.indexOf(' ' + k) >= 0; }); };
  var aiState = null, busy = false, bypass = false, hist = [];
  function context() {
    var B = window.CLB_BASE || {}, g = B.general || {};
    var news = (B.news || []).slice(0, 5).map(function (n) { return '- ' + (n.date || '') + ' ' + (n.title || '') + ': ' + (n.body || ''); }).join('\n');
    var docs = (B.docs || []).map(function (d) { return '- [' + d.category + '] ' + d.title; }).join('\n');
    var arts = (window.CLB_ARTICLES || []).filter(function (a) { return a.published !== false; }).slice(-8).map(function (a) { return '- ' + (a.date || '') + ' ' + (a.title || ''); }).join('\n');
    return ((g.schedule ? 'Lịch sinh hoạt: ' + g.schedule + '\n' : '') + (g.contact ? 'Liên hệ: ' + g.contact + '\n' : '') + (g.join_how ? 'Cách tham gia: ' + g.join_how + '\n' : '') + (news ? 'Bảng tin:\n' + news + '\n' : '') + (docs ? 'Kho tài liệu trên web:\n' + docs + '\n' : '') + (arts ? 'Bài viết mới trên web:\n' + arts + '\n' : '') + 'Trên web còn có: Cẩm nang tự học, 20 câu lệnh mẫu, Sân chơi game, Thử thách Cây Mầm 15 ngày, Chuỗi lửa và chuỗi đôi với bạn bè.\n' + ((B.chat || {}).extra_instructions ? 'Lời dặn của cô phụ trách: ' + B.chat.extra_instructions : '')).slice(0, 3800);
  }
  function post(payload, ms) { var ctl = new AbortController(); var tm = setTimeout(function () { ctl.abort(); }, ms || 30000); return fetch(API + 'mam', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload), signal: ctl.signal }).then(function (r) { if (!r.ok && r.status !== 429) throw new Error('http'); return r.json(); }).finally(function () { clearTimeout(tm); }); }
  function setStatus() { var s = $('chatStatus'); if (s && aiState === true) s.textContent = 'Trợ lý AI thông minh · hỏi gì cũng được'; }
  function bubble(type, msg) { var box = $('chatMessages'); var d = el('div', 'chat-line ' + type); if (type.indexOf('bot') === 0) d.innerHTML = rich(msg); else d.textContent = msg; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }
  function passThrough(form, m) { var inp = $('chatInput'); inp.value = m; bypass = true; try { if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); } finally { bypass = false; } }
  function ask(form, m) {
    if (isCrisis(m)) { if (aiState !== 'down') post({ urgent: true, messages: [{ role: 'user', content: '.' }] }, 8000).catch(function () {}); passThrough(form, m); return; }
    if (aiState === 'down') { passThrough(form, m); return; }
    busy = true; $('chatInput').value = '';
    var u = bubble('user', m), t = bubble('bot typing', 'Mầm đang suy nghĩ…');
    hist.push({ role: 'user', content: m.slice(0, 1500) }); var h = hist.slice(-12); while (h.length && h[0].role !== 'user') h.shift();
    post({ messages: h, context: context() }).then(function (d) {
      if (d && d.ai && d.answer) { aiState = true; setStatus(); t.classList.remove('typing'); t.innerHTML = rich(d.answer); hist.push({ role: 'assistant', content: d.answer.slice(0, 1500) }); $('chatMessages').scrollTop = $('chatMessages').scrollHeight; return; }
      if (d && d.reason === 'off') aiState = false; throw 0;
    }).catch(function (e) { if (e !== 0 && aiState === null) aiState = 'down'; u.remove(); t.remove(); hist.pop(); passThrough(form, m); }).finally(function () { busy = false; $('chatInput').focus(); });
  }
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f || f.id !== 'chatForm' || bypass) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (busy) return;
    var m = ($('chatInput').value || '').trim(); if (m) ask(f, m);
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-quick]'); if (!b || bypass) return;
    var f = $('chatForm'); if (!f) return; e.preventDefault(); e.stopImmediatePropagation(); if (busy) return; ask(f, b.dataset.quick);
  }, true);

  /* ---------- 3. Tìm bạn để kết chuỗi đôi ---------- */
  var findBox = null, findRes = null, findTimer = 0, seq = 0;
  function runFind(q) {
    var my = ++seq;
    api('friends/search?q=' + encodeURIComponent(q)).then(function (d) { if (my === seq) { findRes = d; draw(); } }).catch(function (ex) { if (my === seq) { findRes = { users: [], hint: ex.message }; draw(); } });
  }
  function viaForm(username) { var form = document.querySelector('#duoBody .duo-add'); var inp = form && form.querySelector('input'); if (!inp) return; inp.value = username; if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); setTimeout(function () { runFind(findBox.querySelector('input').value.trim()); }, 1200); }
  function draw() {
    if (!findBox) return; var out = findBox.querySelector('.duo-found'); out.innerHTML = ''; if (!findRes) return;
    if (findRes.hint) out.appendChild(el('p', 'duo-hint', findRes.hint));
    (findRes.users || []).forEach(function (p) {
      var r = el('div', 'duo-row found'); r.appendChild(el('span', 'duo-ava', ((p.name || '?').trim().split(/\s+/).pop().charAt(0) || '?').toUpperCase()));
      var nm = el('span', 'duo-name'); nm.appendChild(el('b', '', p.name)); nm.appendChild(el('small', '', '@' + p.username + (p.cls ? ' · lớp ' + p.cls : '') + (p.streak ? ' · 🔥' + p.streak : ''))); r.appendChild(nm);
      var b = el('button', 'mini'); b.type = 'button';
      if (p.rel === 'friend') { b.textContent = '🔥 Bạn chuỗi'; b.className += ' ok'; b.disabled = true; }
      else if (p.rel === 'sent') { b.textContent = '⏳ Đã mời'; b.disabled = true; }
      else { b.textContent = p.rel === 'incoming' ? '✅ Đồng ý' : '➕ Kết bạn'; b.className += ' ok'; b.addEventListener('click', function () { b.disabled = true; p.rel = p.rel === 'incoming' ? 'friend' : 'sent'; viaForm(p.username); draw(); }); }
      r.appendChild(b); out.appendChild(r);
    });
  }
  function ensureFind() {
    var duo = $('duoBody'); if (!duo) return; var form = duo.querySelector('.duo-add'); if (!form || !form.querySelector('#duoUser')) return;
    if (!findBox) {
      findBox = el('div', 'duo-search');
      findBox.innerHTML = '<label class="duo-find"><span aria-hidden="true">🔎</span><input type="search" placeholder="Tìm bạn theo tên, lớp hoặc tên đăng nhập…" maxlength="40" autocomplete="off" aria-label="Tìm bạn để kết chuỗi đôi"></label><div class="duo-found" aria-live="polite"></div>';
      var inp = findBox.querySelector('input');
      inp.addEventListener('input', function () { clearTimeout(findTimer); findTimer = setTimeout(function () { runFind(inp.value.trim()); }, 350); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(findTimer); runFind(inp.value.trim()); } });
      runFind('');
    }
    form.classList.add('v9-hidden');
    if (!duo.contains(findBox)) { duo.insertBefore(findBox, form); draw(); }
    var me = duo.querySelector('.soc-me'); if (me && me.textContent.indexOf('tìm bạn bằng') < 0) me.textContent = me.textContent.replace('gửi cho bạn bè để kết chuỗi nhé!', 'bạn bè có thể tìm bạn bằng tên, lớp hoặc tên này.');
  }

  /* ---------- 4. Thống kê câu hỏi Mầm trong trang quản lý của cô ---------- */
  function renderMamStats(box, d, reload, clear) {
  box.innerHTML = ''; const wrap = el('div', 'mam-stats');
  const tabs = el('div', 'ms-days'); [[7, '7 ngày'], [30, '30 ngày'], [90, '90 ngày']].forEach(([n, l]) => { const b = el('button', 'mini' + (d.days === n ? ' ok' : ''), l); b.type = 'button'; b.addEventListener('click', () => reload(n)); tabs.appendChild(b); });
  wrap.appendChild(tabs);
  const kp = el('div', 'ms-kpis');
  const top = (d.byTopic || []).filter((t) => t.topic !== '⚠️ Cần quan tâm')[0];
  const urgent = ((d.byTopic || []).find((t) => t.topic === '⚠️ Cần quan tâm') || {}).n || 0;
  [[d.total, 'câu hỏi'], [d.total ? Math.round((d.ai || 0) * 100 / d.total) + '%' : '–', 'trả lời bằng AI'], [top ? top.topic : '–', 'hỏi nhiều nhất'], [urgent, 'lần cần quan tâm']].forEach(([v, l], k) => { const c = el('div', 'ms-kpi' + (k === 3 && urgent ? ' warn' : '')); c.append(el('b', '', String(v)), el('small', '', l)); kp.appendChild(c); });
  wrap.appendChild(kp);
  if (d.aiOn === false) wrap.appendChild(el('p', 'ms-note', '⚠️ Máy chủ chưa gắn AI: học sinh đang nhận câu trả lời có sẵn. Thêm biến bí mật GEMINI_API_KEY trong Cloudflare Pages → Settings → Variables and Secrets để Mầm trả lời thông minh.'));
  if (urgent) wrap.appendChild(el('p', 'ms-note warn', `💚 Có ${urgent} lần học sinh nhắn về chuyện buồn, bị bắt nạt hoặc nguy hiểm. Nội dung được ẩn để bảo vệ các em; Mầm đã khuyên các em tìm người lớn tin cậy và gọi 111. Cô có thể nhắc lại kênh hỗ trợ trong buổi sinh hoạt CLB.`));
  if (!d.total) { wrap.appendChild(el('p', 'ms-note', 'Chưa có câu hỏi nào trong khoảng thời gian này.')); box.appendChild(wrap); return; }
  const sec = (title) => { const x = el('div', 'ms-sec'); x.appendChild(el('h5', '', title)); wrap.appendChild(x); return x; };
  const bars = (box2, rows, label, val) => { const mx = Math.max(1, ...rows.map(val)); rows.forEach((r) => { const row = el('div', 'ms-bar'); const lb = el('span', 'ms-lb', label(r)); const tr = el('span', 'ms-tr'); const fi = el('i'); fi.style.width = Math.max(3, val(r) * 100 / mx) + '%'; tr.appendChild(fi); row.append(lb, tr, el('b', '', String(val(r)))); box2.appendChild(row); }); };
  bars(sec('📚 Chủ đề học sinh hỏi'), d.byTopic || [], (r) => r.topic, (r) => r.n);
  const dd = sec('📅 Số câu hỏi mỗi ngày'); const col = el('div', 'ms-cols'); const mx = Math.max(1, ...(d.byDay || []).map((r) => r.n));
  (d.byDay || []).slice(-31).forEach((r) => { const c = el('span', 'ms-col'); c.title = `${r.day}: ${r.n} câu`; const fi = el('i'); fi.style.height = Math.max(4, r.n * 100 / mx) + '%'; c.append(fi, el('small', '', r.day.slice(8))); col.appendChild(c); }); dd.appendChild(col);
  const hh = sec('🕘 Giờ hay hỏi'); const hc = el('div', 'ms-cols hours'); const hm = {}; (d.byHour || []).forEach((r) => { hm[+r.h] = r.n; }); const hx = Math.max(1, ...Object.values(hm));
  for (let h = 0; h < 24; h++) { const c = el('span', 'ms-col'); c.title = `${h} giờ: ${hm[h] || 0} câu`; const fi = el('i'); fi.style.height = Math.max(2, (hm[h] || 0) * 100 / hx) + '%'; c.append(fi, el('small', '', h % 3 === 0 ? String(h) : '')); hc.appendChild(c); } hh.appendChild(hc);
  if ((d.words || []).length) { const ws = sec('🔎 Cụm từ hay gặp'); const cl = el('div', 'ms-words'); d.words.forEach((w) => cl.appendChild(el('span', '', `${w.w} · ${w.n}`))); ws.appendChild(cl); }
  const rs = sec('💬 Câu hỏi gần đây (không có tên người hỏi)'); const flt = el('select', 'ms-filter'); flt.innerHTML = '<option value="">Tất cả chủ đề</option>' + (d.byTopic || []).map((t) => `<option>${esc(t.topic)}</option>`).join(''); rs.appendChild(flt);
  const list = el('div', 'ms-recent'); rs.appendChild(list);
  const drawList = () => { list.innerHTML = ''; (d.recent || []).filter((r) => !flt.value || r.topic === flt.value).forEach((r) => { const it = el('div', 'ms-q'); it.append(el('small', '', `${r.ts.slice(8, 10)}/${r.ts.slice(5, 7)} ${r.ts.slice(11)} · ${r.topic}`), el('p', '', r.q || '')); list.appendChild(it); }); if (!list.children.length) list.appendChild(el('p', 'ms-note', 'Không có câu hỏi.')); };
  flt.addEventListener('change', drawList); drawList();
  if (clear) { const cb = el('button', 'mini danger', '🗑 Xoá toàn bộ nhật ký câu hỏi'); cb.type = 'button'; let armed = false; cb.addEventListener('click', () => { if (!armed) { armed = true; cb.textContent = 'Bấm lần nữa để xoá hết'; setTimeout(() => { armed = false; cb.textContent = '🗑 Xoá toàn bộ nhật ký câu hỏi'; }, 4000); return; } clear(); }); wrap.appendChild(cb); }
  box.appendChild(wrap);
}


  function ensureStats() {
    var list = document.querySelector('#adminBody .adm-list'); if (!list || !list.querySelector('.adm-row, .soc-note') || list.querySelector('.mam-stats-wrap')) return;
    var key = ''; try { key = sessionStorage.getItem('clb_admin') || ''; } catch (_) {} if (!key) return;
    var st = el('div', 'mam-stats-wrap'); var h1 = el('h3', 'adm-h', '📊 Học sinh hỏi Mầm gì? (ẩn danh)'); var h2 = el('h3', 'adm-h', '🗂️ Tài khoản học sinh');
    list.insertBefore(h2, list.firstChild); list.insertBefore(st, h2); list.insertBefore(h1, st);
    var call = function (p, o) { return api(p, Object.assign(o || {}, { headers: { 'x-admin-key': key } })); };
    var load = function (days) { st.textContent = 'Đang tải thống kê…'; call('admin/mam-stats?days=' + (days || 30)).then(function (d) { renderMamStats(st, d, load, function () { call('admin/mam-clear', { method: 'POST' }).then(function () { toast('Đã xoá nhật ký câu hỏi.'); load(days); }).catch(function (ex) { toast(ex.message); }); }); }).catch(function (ex) { st.textContent = ex.message; }); };
    load(30);
    var t = document.querySelector('#adminModal h2'); if (t) t.textContent = '🗂️ Quản lý của cô';
  }

  /* ---------- 5. Khởi động ---------- */
  function start() {
    var s = document.createElement('style'); s.textContent = '/* ===== v9: tìm bạn chuỗi đôi + thống kê Mầm ===== */.duo-search{margin:4px 0 6px}.duo-find{display:flex;align-items:center;gap:8px;border:2px solid #d9ccff;border-radius:14px;padding:4px 12px;background:#fbfaff}.duo-find:focus-within{border-color:#8f74f0;background:#fff}.duo-find input{flex:1;min-width:0;border:0;background:transparent;outline:none;font-size:16px;padding:8px 0}.duo-found{max-height:330px;overflow-y:auto}.duo-hint{font-size:14px;color:#6c6f8f;margin:8px 2px 0}.duo-row.found .duo-ava{width:36px;height:36px;flex:0 0 36px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#e9e3ff,#ffe4ea);font-weight:900;color:#6a52c7}.duo-row.found .duo-name{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.35}.duo-row.found .duo-name small{color:#7d7f9e;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.duo-row.found .mini{white-space:nowrap}.adm-h{font-size:18px;margin:18px 0 8px;color:var(--navy)}.mam-stats{display:grid;gap:12px}.ms-days{display:flex;gap:6px;flex-wrap:wrap}.ms-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.ms-kpi{background:#f6f3ff;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column}.ms-kpi b{font-size:20px;color:#3d2f97;line-height:1.3;overflow-wrap:anywhere}.ms-kpi small{font-size:13px;color:#6c6f8f}.ms-kpi.warn{background:#fff1f4}.ms-kpi.warn b{color:#c63d63}.ms-note{font-size:14px;color:#5d6386;background:#f7f6ff;border-radius:10px;padding:8px 12px;margin:0}.ms-note.warn{background:#eefaf4;color:#2a6f58}.ms-sec h5{font-size:15px;margin:4px 0 8px;color:var(--navy)}.ms-bar{display:grid;grid-template-columns:minmax(90px,150px) 1fr 36px;gap:8px;align-items:center;font-size:14px;margin:4px 0}.ms-lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#3d4166}.ms-tr{height:12px;background:#eeeaf9;border-radius:8px;overflow:hidden}.ms-tr i{display:block;height:100%;background:linear-gradient(90deg,#8f74f0,#f16d88);border-radius:8px}.ms-bar b{text-align:right;color:#3d2f97}.ms-cols{display:flex;align-items:flex-end;gap:3px;height:110px;padding-bottom:16px;position:relative}.ms-col{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}.ms-col i{display:block;width:100%;max-width:22px;background:#9f88f5;border-radius:5px 5px 2px 2px}.ms-cols.hours .ms-col i{background:#5cc9a4}.ms-col small{position:absolute;bottom:-17px;font-size:11px;color:#8b8fa8}.ms-words{display:flex;flex-wrap:wrap;gap:6px}.ms-words span{background:#fff4d6;color:#7b5a17;border-radius:999px;padding:3px 10px;font-size:13px;font-weight:700}.ms-filter{border:1.5px solid #e4dcff;border-radius:10px;padding:6px 10px;margin-bottom:8px;max-width:100%}.ms-recent{max-height:340px;overflow-y:auto;display:grid;gap:6px}.ms-q{background:#faf9ff;border:1px solid #eee9fb;border-radius:10px;padding:7px 10px}.ms-q small{font-size:12px;color:#8b8fa8;font-weight:700}.ms-q p{margin:2px 0 0;font-size:14.5px;line-height:1.5;color:#3c4062;overflow-wrap:anywhere}@media(max-width:520px){.ms-bar{grid-template-columns:96px 1fr 30px}}.duo-add.v9-hidden{display:none!important}'; document.head.appendChild(s);
    fixNode(document.body); document.title = fix(document.title);
    var tt = document.querySelector('title'); if (tt) new MutationObserver(function () { var v = fix(document.title); if (v !== document.title) document.title = v; }).observe(tt, { childList: true, characterData: true, subtree: true });
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') fixNode(m.target); else m.addedNodes.forEach(fixNode); }); ensureFind(); ensureStats(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
    ensureFind();
    fetch(API + 'mam/status').then(function (r) { return r.json(); }).then(function (d) { aiState = !!(d && d.ai); setStatus(); setTimeout(setStatus, 1500); }).catch(function () { aiState = 'down'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
