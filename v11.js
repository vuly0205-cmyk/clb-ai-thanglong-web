/* CLB AI Thăng Long · v11 – thử thách: 7 ngày giấy khen, 10 ngày tuyên dương trước CLB, 15 ngày phần thưởng lớn */
(function () {
  'use strict';
  var GIFTS = [
    { at: 7, emoji: '🏅', title: 'Giấy khen Người tự học chăm chỉ', desc: 'Tuyệt vời! Bạn đã kiên trì 7 ngày tự học cùng AI đúng cách. Ghi tên, thêm ảnh rồi lưu giấy khen về máy và đưa cô phụ trách CLB xem nhé!', cert: true, cert_title: 'GIẤY KHEN', cert_badge: '🌟 NGƯỜI TỰ HỌC CHĂM CHỈ 🌟' },
    { at: 10, emoji: '📣', title: 'Tuyên dương trước CLB', desc: '10 ngày kiên trì! Bạn sẽ được tuyên dương trước toàn CLB ở buổi sinh hoạt gần nhất. Ghi tên rồi chụp màn hình phiếu này gửi cô phụ trách CLB nhé!', proof: true },
    { at: 15, emoji: '🏆', title: 'Phần thưởng lớn – Người cầm lái AI', desc: 'Bạn đã hoàn thành trọn thử thách 15 ngày! Lưu giấy chứng nhận và đưa cô phụ trách CLB xem để nhận phần thưởng lớn của CLB 🎁', cert: true, cert_title: 'GIẤY CHỨNG NHẬN', cert_badge: '🌳 NGƯỜI CẦM LÁI AI 🌳' }
  ];
  try { window.CLB_BASE = window.CLB_BASE || {}; window.CLB_BASE.tree = window.CLB_BASE.tree || {}; window.CLB_BASE.tree.gifts = GIFTS; } catch (_) {}
  var DATA = window.CLB_BASE;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var get = function (k, d) { try { var v = localStorage.getItem('clbmam_' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } };
  var put = function (k, v) { try { localStorage.setItem('clbmam_' + k, JSON.stringify(v)); } catch (_) {} };
  var todayVN = function () { return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }); };
  var certPhoto = null, certLogo = null;
  function drawCert(cv, name, gift) {
  const GG = gift || {}; const dayN = GG.at || (DATA.days || []).length || 15; const titleTxt = GG.cert_title || 'GIẤY CHỨNG NHẬN'; const badgeTxt = GG.cert_badge || '🌳 NGƯỜI CẦM LÁI AI 🌳';
  const c = cv.getContext('2d'), W = cv.width, H = cv.height; const F = '"Baloo 2","Quicksand",system-ui,sans-serif';
  const rr = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const star = (x, y, r, col) => { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * .45 : r; const ang = Math.PI / 5 * i - Math.PI / 2; c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad); } c.closePath(); c.fill(); c.restore(); };
  // nền pastel + chấm bi
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fff3fb'); g.addColorStop(.5, '#f3efff'); g.addColorStop(1, '#e9fbff'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { c.fillStyle = ['#ffd45c55', '#ff8fb155', '#9a7bff44', '#5fd0e855'][i % 4]; c.beginPath(); c.arc((i * 173) % W, (i * 97) % H, 4 + (i % 5) * 2, 0, 7); c.fill(); }
  // khung bo tròn 2 lớp
  rr(30, 30, W - 60, H - 60, 46); c.lineWidth = 16; c.strokeStyle = '#ffd45c'; c.stroke();
  rr(56, 56, W - 112, H - 112, 34); c.lineWidth = 5; c.setLineDash([16, 12]); c.strokeStyle = '#9a7bff'; c.stroke(); c.setLineDash([]);
  // ruy băng tiêu đề
  c.fillStyle = '#ff6b9a'; c.beginPath(); c.moveTo(250, 92); c.lineTo(W - 250, 92); c.lineTo(W - 220, 140); c.lineTo(W - 250, 188); c.lineTo(250, 188); c.lineTo(220, 140); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 56px ${F}`; c.fillText(titleTxt, W / 2, 142);
  c.fillStyle = '#5b3fd6'; c.font = `800 26px ${F}`; c.fillText(((DATA.profile && DATA.profile.club_name) || 'CLB AI THĂNG LONG').toUpperCase() + ' · THỬ THÁCH 15 NGÀY', W / 2, 222);
  // khung ảnh tròn
  const px = 270, py = 470, pr = 160;
  c.save(); c.beginPath(); c.arc(px, py, pr + 18, 0, 7); c.fillStyle = '#fff'; c.shadowColor = '#5b3fd655'; c.shadowBlur = 24; c.fill(); c.restore();
  const rg = c.createLinearGradient(px - pr, py - pr, px + pr, py + pr); rg.addColorStop(0, '#7b5cff'); rg.addColorStop(1, '#ff6b9a'); c.beginPath(); c.arc(px, py, pr + 12, 0, 7); c.lineWidth = 12; c.strokeStyle = rg; c.stroke();
  c.save(); c.beginPath(); c.arc(px, py, pr, 0, 7); c.clip();
  if (certPhoto) { const s = Math.max(pr * 2 / certPhoto.width, pr * 2 / certPhoto.height); const w = certPhoto.width * s, h = certPhoto.height * s; c.drawImage(certPhoto, px - w / 2, py - h / 2, w, h); }
  else { c.fillStyle = '#f1edff'; c.fillRect(px - pr, py - pr, pr * 2, pr * 2); c.font = `120px ${F}`; c.fillText('🧑‍🎓', px, py - 10); c.fillStyle = '#7b5cff'; c.font = `700 22px ${F}`; c.fillText('Thêm ảnh của bạn', px, py + 100); }
  c.restore();
  ['#ffd45c', '#ff6b9a', '#5fd0e8', '#22c39a'].forEach((col, i) => star(px + Math.cos(i * 1.6 + .6) * (pr + 40), py + Math.sin(i * 1.6 + .6) * (pr + 40), 16 + i * 2, col));
  // chữ bên phải
  const tx = 760; c.fillStyle = '#4a4f73'; c.font = `700 30px ${F}`; c.fillText('Chúc mừng bạn', tx, 330);
  let fs = 66; c.font = `800 ${fs}px ${F}`; while (c.measureText(name).width > 640 && fs > 30) { fs -= 3; c.font = `800 ${fs}px ${F}`; }
  const ng = c.createLinearGradient(tx - 300, 0, tx + 300, 0); ng.addColorStop(0, '#5b3fd6'); ng.addColorStop(1, '#e2508a'); c.fillStyle = ng; c.fillText(name, tx, 400);
  c.strokeStyle = '#ffd45c'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx - 230, 448); c.quadraticCurveTo(tx, 468, tx + 230, 448); c.stroke();
  c.fillStyle = '#4a4f73'; c.font = `600 27px ${F}`; c.fillText(`đã kiên trì ${dayN} ngày tự học thông minh`, tx, 505); c.fillText(GG.cert_title === 'GIẤY KHEN' ? 'xứng đáng được khen tặng danh hiệu' : 'và chính thức trở thành', tx, 545);
  c.fillStyle = '#12a884'; let bfs = 52; c.font = `800 ${bfs}px ${F}`; while (c.measureText(badgeTxt).width > 660 && bfs > 30) { bfs -= 2; c.font = `800 ${bfs}px ${F}`; } c.fillText(badgeTxt, tx, 615);
  c.fillStyle = '#7b5cff'; c.font = `italic 700 25px ${F}`; c.fillText('“Tự nghĩ trước, hỏi AI sau”', tx, 672);
  // con dấu tròn
  const sx = W - 170, sy = H - 165; c.save(); c.translate(sx, sy); c.rotate(-.18); c.beginPath(); c.arc(0, 0, 72, 0, 7); c.fillStyle = '#ffd45c'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#e09b00'; c.setLineDash([6, 5]); c.beginPath(); c.arc(0, 0, 60, 0, 7); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#7a4a00'; c.font = `800 22px ${F}`; c.fillText(dayN + ' NGÀY', 0, -14); c.font = `800 34px ${F}`; c.fillText('🌱✓', 0, 22); c.restore();
  // logo CLB + chân
  if (certLogo) { c.save(); c.beginPath(); c.arc(140, H - 150, 54, 0, 7); c.clip(); c.drawImage(certLogo, 86, H - 204, 108, 108); c.restore(); c.beginPath(); c.arc(140, H - 150, 54, 0, 7); c.lineWidth = 4; c.strokeStyle = '#9a7bff'; c.stroke(); }
  c.fillStyle = '#6b6894'; c.font = `600 23px ${F}`; c.fillText(`${(DATA.profile && DATA.profile.school) || 'Trường THCS&THPT Thăng Long'} · ${new Date().toLocaleDateString('vi-VN')}`, W / 2, H - 92);
}

  function addCert(card, g) {
    var word = g.cert_title.toLowerCase();
    var f = el('div', 'fld'); f.appendChild(el('label', '', 'Tên của bạn (để in lên ' + word + ')')); var inp = el('input'); inp.maxLength = 40; inp.placeholder = 'VD: Nguyễn Văn An – 10A1'; inp.value = get('certName', ''); f.appendChild(inp); card.appendChild(f);
    var ph = el('label', 'cert-photo-btn'); var fi = el('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.hidden = true; ph.appendChild(fi); ph.appendChild(document.createTextNode('📷 Ghép ảnh của bạn vào ' + word)); card.appendChild(ph);
    card.appendChild(el('small', 'hint', 'Ảnh chỉ dùng để vẽ ' + word + ' ngay trên máy bạn, không gửi đi đâu cả.'));
    var cv = el('canvas', 'cert-canvas'); cv.width = 1200; cv.height = 850; card.appendChild(cv);
    var draw = function () { put('certName', inp.value.trim()); drawCert(cv, inp.value.trim() || 'Người cầm lái AI', g); };
    fi.addEventListener('change', function () { var f2 = fi.files && fi.files[0]; if (!f2) return; var im = new Image(); im.onload = function () { certPhoto = im; draw(); }; im.src = URL.createObjectURL(f2); });
    if (!certLogo && DATA.profile && DATA.profile.logo) { var lg = new Image(); lg.onload = function () { certLogo = lg; draw(); }; lg.src = DATA.profile.logo; }
    inp.addEventListener('input', draw); draw();
    var act = el('div', 'doc-actions'); var sv = el('button', 'btn btn-small btn-primary', '⬇ Lưu ' + word); sv.type = 'button';
    sv.addEventListener('click', function () { try { var a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'Giay_khen_' + g.at + '_ngay.png'; a.click(); } catch (_) {} });
    act.appendChild(sv); act.appendChild(el('small', 'hint', 'Không lưu được thì chụp màn hình nhé!')); card.appendChild(act);
  }
  function addProof(card, g) {
    var f = el('div', 'fld'); f.appendChild(el('label', '', 'Tên và lớp của bạn')); var inp = el('input'); inp.maxLength = 40; inp.placeholder = 'VD: Nguyễn Văn An – 10A1'; inp.value = get('certName', ''); f.appendChild(inp); card.appendChild(f);
    var dates = get('cdates', {}); var when = Object.keys(dates).map(function (k) { return dates[k]; }).sort().pop() || todayVN();
    var pf = el('div', 'proof-card'); var nm = el('b', 'proof-name');
    pf.appendChild(el('span', 'proof-kicker', '📣 PHIẾU TUYÊN DƯƠNG')); pf.appendChild(nm); pf.appendChild(el('span', 'proof-line', 'đã kiên trì ' + g.at + ' ngày trong thử thách tự học cùng Mầm'));
    pf.appendChild(el('small', 'proof-date', ((DATA.profile && DATA.profile.club_name) || 'CLB AI Thăng Long') + ' · đạt mốc ngày ' + when.split('-').reverse().join('/')));
    var paint = function () { put('certName', inp.value.trim()); nm.textContent = inp.value.trim() || '(ghi tên của bạn ở trên)'; };
    inp.addEventListener('input', paint); paint(); card.appendChild(pf);
    card.appendChild(el('small', 'hint', '📸 Chụp màn hình phiếu này gửi cô phụ trách CLB để được tuyên dương nhé!'));
  }
  function check() {
    var md = $('giftModal'), card = $('giftCard'); if (md && card && !md.hidden) {
      var h = card.querySelector('h3'); var t = h && h.textContent; var g = GIFTS.find(function (x) { return x.title === t; });
      if (g && card.dataset.v11 !== t && !card.querySelector('canvas, .proof-card')) { card.dataset.v11 = t; if (g.cert && g.at !== 15) addCert(card, g); else if (g.proof) addProof(card, g); }
      if (!g || !t) card.dataset.v11 = '';
    }
    var row = $('giftRow'); if (row) row.querySelectorAll('small').forEach(function (s) { if (/ lần$/.test(s.textContent)) s.textContent = s.textContent.replace(/ lần$/, ' ngày'); });
  }
  function start() {
    var st = document.createElement('style'); st.textContent = '.proof-card{margin:12px 0 6px;padding:16px 18px;border-radius:18px;background:linear-gradient(135deg,#fff6d6,#ffe4ea);border:2px dashed #f5a8bd;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}.proof-kicker{font-weight:900;letter-spacing:.08em;color:#c94a6c;font-size:14px}.proof-name{font-size:24px;color:#4a35b8;line-height:1.3}.proof-line{font-size:15px;color:#4e5373}.proof-date{font-size:13px;color:#7d7f9e}'; document.head.appendChild(st);
    new MutationObserver(check).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); check();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
