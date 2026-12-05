/* CLB AI Trường T · v10 – ô “Lượt truy cập” trong trang quản lý của cô (#quan-tri-tk) */
(function () {
  'use strict';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var st = document.createElement('style');
  st.textContent = '.vis-wrap{display:grid;gap:12px;margin-bottom:6px}.vis-wrap .ms-cols i{background:#f59ab5}.vis-legend{font-size:13px;color:#6c6f8f;margin:0}';
  document.head.appendChild(st);
  function render(box, d, load) {
    box.innerHTML = ''; var w = el('div', 'vis-wrap');
    var tabs = el('div', 'ms-days'); [[7, '7 ngày'], [30, '30 ngày'], [90, '90 ngày']].forEach(function (x) { var b = el('button', 'mini' + (d.days === x[0] ? ' ok' : ''), x[1]); b.type = 'button'; b.addEventListener('click', function () { load(x[0]); }); tabs.appendChild(b); }); w.appendChild(tabs);
    var kp = el('div', 'ms-kpis');
    [[d.today.views, 'lượt xem hôm nay'], [d.today.uniq, 'người xem hôm nay'], [d.yesterday.views, 'lượt xem hôm qua'], [d.period.views, 'lượt xem ' + d.days + ' ngày'], [d.all.views, 'tổng lượt xem']].forEach(function (x) { var c = el('div', 'ms-kpi'); c.appendChild(el('b', '', String(x[0] || 0))); c.appendChild(el('small', '', x[1])); kp.appendChild(c); });
    w.appendChild(kp);
    var sec = el('div', 'ms-sec'); sec.appendChild(el('h5', '', '📅 Lượt xem mỗi ngày'));
    var col = el('div', 'ms-cols'); var mx = Math.max.apply(null, [1].concat((d.byDay || []).map(function (r) { return r.views; })));
    (d.byDay || []).slice(-31).forEach(function (r) { var c = el('span', 'ms-col'); c.title = r.day + ': ' + r.views + ' lượt xem, ' + r.uniq + ' người'; var fi = el('i'); fi.style.height = Math.max(4, r.views * 100 / mx) + '%'; c.appendChild(fi); c.appendChild(el('small', '', r.day.slice(8))); col.appendChild(c); });
    sec.appendChild(col); w.appendChild(sec);
    w.appendChild(el('p', 'vis-legend', '“Người xem” = số máy khác nhau trong ngày. Chỉ đếm số, không lưu ai truy cập. Bắt đầu đếm từ ' + (d.all.since ? d.all.since.split('-').reverse().join('/') : 'hôm nay') + '; số liệu trước đó xem ở Cloudflare → Web Analytics.'));
    box.appendChild(w);
  }
  function ensure() {
    var list = document.querySelector('#adminBody .adm-list'); if (!list) return;
    var mam = list.querySelector('.mam-stats-wrap'); if (!mam || list.querySelector('.vis-box')) return;
    var key = ''; try { key = sessionStorage.getItem('clb_admin') || ''; } catch (_) {} if (!key) return;
    var h = el('h3', 'adm-h', '👀 Lượt truy cập web'); var box = el('div', 'vis-box');
    var anchor = mam.previousElementSibling && mam.previousElementSibling.classList.contains('adm-h') ? mam.previousElementSibling : mam;
    list.insertBefore(h, anchor); list.insertBefore(box, anchor);
    var load = function (days) { box.textContent = 'Đang tải…'; fetch('/api/admin-visits?days=' + (days || 30), { headers: { 'x-admin-key': key } }).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'Lỗi'); return d; }); }).then(function (d) { render(box, d, load); }).catch(function (ex) { box.textContent = ex.message; }); };
    load(30);
  }
  function start() { new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true }); ensure(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
