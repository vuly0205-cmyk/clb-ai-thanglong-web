/* CLB AI Thăng Long · v24 – khớp đề án: tên gọi, phương châm “Tự nghĩ trước, hỏi AI sau”, Kế hoạch năm học trong mục Giới thiệu, Nguồn tham khảo trong mục Tài liệu, sửa thanh điểm danh và menu trái */
(function () {
  'use strict';
  if (window.__CLB_V24) return; window.__CLB_V24 = 1;

  /* ---------- 1. Chữ hiển thị đúng theo đề án ---------- */
  var TEXT = [
    [/CLB AI TRƯỜNG T(?![\p{L}])/gu, 'CLB AI THĂNG LONG'],
    [/CLB AI Trường T(?![\p{L}])/gu, 'CLB AI Thăng Long'],
    [/★ TRƯỜNG T ★/g, '★ THĂNG LONG ★'],
    [/Trường T, ngày/g, 'Nam Ban Lâm Hà, ngày'],
    [/CLB Tự học cùng AI(?! –)/g, 'CLB AI Thăng Long'],
    [/TỰ NGHĨ TRƯỚC\s*[–-]\s*HỎI AI SAU/g, 'TỰ NGHĨ TRƯỚC, HỎI AI SAU'],
    [/Tự nghĩ trước\s*[–-]\s*[Hh]ỏi AI sau/g, 'Tự nghĩ trước, hỏi AI sau'],
    [/tự nghĩ trước\s*[–-]\s*[Hh]ỏi AI sau/g, 'tự nghĩ trước, hỏi AI sau'],
    [/NHẬT KÝ ƯƠM MẦM/g, 'NHẬT KÍ ƯƠM MẦM'],
    [/[Nn]hật ký ươm [Mm]ầm/g, 'Nhật kí ươm Mầm'],
    [/Ươm mầm & nhật ký/g, 'Ươm Mầm & Nhật kí'],
    [/ươm mầm/g, 'ươm Mầm'],
    [/Ươm mầm/g, 'Ươm Mầm'],
    [/Nam Ban, Lâm Hà, Lâm Đồng/g, 'xã Nam Ban Lâm Hà, tỉnh Lâm Đồng'],
    [/· Nam Ban, Lâm Hà(?!,)/g, '· xã Nam Ban Lâm Hà'],
    [/260\+ nhận định/g, '241 nhận định']
  ];
  function fix(s) {
    if (!s || typeof s !== 'string') return s;
    for (var i = 0; i < TEXT.length; i++) { TEXT[i][0].lastIndex = 0; if (TEXT[i][0].test(s)) { TEXT[i][0].lastIndex = 0; s = s.replace(TEXT[i][0], TEXT[i][1]); } }
    return s;
  }
  /* nhãn menu “Câu lệnh mẫu” → “Xưởng câu lệnh” (tên theo đề án) */
  function navLabels(root) {
    (root || document).querySelectorAll('a[href="#cau-lenh"] span:last-child, a[href="#cau-lenh"] b').forEach(function (s) {
      if (/^\s*Câu lệnh mẫu\s*$/.test(s.textContent)) s.textContent = 'Xưởng câu lệnh';
    });
    (root || document).querySelectorAll('.section-kicker').forEach(function (k) {
      if (/CÂU LỆNH MẪU/.test(k.textContent) && !/XƯỞNG/.test(k.textContent)) k.textContent = k.textContent.replace(/CÂU LỆNH MẪU/, 'XƯỞNG CÂU LỆNH');
    });
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1 };
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) { var v = node.nodeValue, n = fix(v); if (n !== v) node.nodeValue = n; return; }
    if (node.nodeType !== 1 || SKIP[node.nodeName] || node.isContentEditable) return;
    ['alt', 'title', 'aria-label', 'placeholder'].forEach(function (a) { var v = node.getAttribute && node.getAttribute(a); if (v) { var n = fix(v); if (n !== v) node.setAttribute(a, n); } });
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
  }
  var busy = false;
  function sweep(nodes) { if (busy) return; busy = true; try { (nodes || [document.body]).forEach(walk); navLabels(); } finally { busy = false; } }

  /* chữ vẽ trên ảnh (giấy khen, Photobooth…) */
  try {
    var C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
    if (C && !C.__v24) {
      C.__v24 = 1;
      ['fillText', 'strokeText', 'measureText'].forEach(function (k) {
        var f = C[k]; if (!f) return;
        C[k] = function (t) { var a = Array.prototype.slice.call(arguments); a[0] = fix(String(t)); return f.apply(this, a); };
      });
    }
  } catch (_) {}

  /* ---------- 2. Dữ liệu ---------- */
  function data() {
    try { var el = document.getElementById('clb-data'); if (el) return JSON.parse(el.textContent); } catch (_) {}
    return window.CLB_BASE || {};
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function today() { return new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); }

  /* ---------- 3. Kế hoạch năm học (mục Giới thiệu CLB) ---------- */
  function renderPlan() {
    var g = (data().general || {}); var P = g.plan; if (!P) return;
    var sec = document.getElementById('gioi-thieu'); if (!sec) return;
    var box = sec.querySelector('.container') || sec;
    var old = document.getElementById('clbPlan'); if (old) old.remove();
    var wrap = h('div', 'v24-plan'); wrap.id = 'clbPlan';
    wrap.appendChild(h('h3', 'v24-h', esc(P.title || 'Kế hoạch hoạt động năm học')));
    if (P.intro) wrap.appendChild(h('p', 'v24-intro', rich(P.intro)));
    if (P.info && P.info.length) {
      var inf = h('div', 'v24-info');
      P.info.forEach(function (x) { inf.appendChild(h('div', 'v24-info-i', '<span>' + esc(x.icon || '•') + '</span><div><b>' + esc(x.label) + '</b><p>' + rich(x.text) + '</p></div>')); });
      wrap.appendChild(inf);
    }
    if (P.topics && P.topics.length) {
      wrap.appendChild(h('h4', 'v24-sub', esc(P.topics_title || 'Chuyên đề sinh hoạt')));
      var tg = h('div', 'v24-topics');
      P.topics.forEach(function (t, i) {
        tg.appendChild(h('article', 'v24-topic', '<span class="v24-no">' + (i + 1) + '</span><div><b>' + esc(t.title) + '</b><p>' + rich(t.content) + '</p>' + (t.when ? '<small>🗓️ ' + esc(t.when) + '</small>' : '') + '</div>'));
      });
      wrap.appendChild(tg);
    }
    if (P.timeline && P.timeline.length) {
      wrap.appendChild(h('h4', 'v24-sub', esc(P.timeline_title || 'Lịch hoạt động')));
      var tl = h('ol', 'v24-tl'); var t0 = today();
      P.timeline.forEach(function (r) {
        var li = h('li', 'v24-row' + (r.end && r.end < t0 ? ' done' : (r.start && r.start <= t0 && (!r.end || r.end >= t0) ? ' now' : '')));
        li.innerHTML = '<div class="v24-when">' + esc(r.time) + '</div><div class="v24-what"><b>' + esc(r.title) + '</b>' + (r.items && r.items.length ? '<ul>' + r.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' : '') + (r.who ? '<small>👥 ' + esc(r.who) + '</small>' : '') + '</div>';
        tl.appendChild(li);
      });
      wrap.appendChild(tl);
    }
    var mb = document.getElementById('membersBlock');
    if (mb && mb.parentNode === box) box.insertBefore(wrap, mb.nextSibling); else box.appendChild(wrap);
  }

  /* ---------- 4. Nguồn tham khảo (mục Tài liệu) ---------- */
  function renderRefs() {
    var R = (data().general || {}).references; if (!R || !R.length) return;
    var sec = document.getElementById('tai-lieu'); if (!sec) return;
    var box = sec.querySelector('.container') || sec;
    var old = document.getElementById('clbRefs'); if (old) old.remove();
    var wrap = h('div', 'v24-refs'); wrap.id = 'clbRefs';
    wrap.appendChild(h('h3', 'v24-h', '📚 Nguồn tham khảo'));
    wrap.appendChild(h('p', 'v24-intro', 'Nội dung trên website được CLB tổng hợp, biên soạn lại từ các nguồn dưới đây. Bài viết nào cũng ghi nguồn ở cuối bài.'));
    R.forEach(function (grp) {
      var d = h('details', 'v24-ref'); d.open = !!grp.open;
      d.appendChild(h('summary', '', esc(grp.group) + (grp.items ? ' <small>(' + grp.items.length + ')</small>' : '')));
      var ul = h('ul', '');
      (grp.items || []).forEach(function (it) {
        var li = h('li', '');
        li.innerHTML = (it.url ? '<a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.name) + ' ↗</a>' : '<b>' + esc(it.name) + '</b>') + (it.note ? ' <span>– ' + esc(it.note) + '</span>' : '');
        ul.appendChild(li);
      });
      d.appendChild(ul); wrap.appendChild(d);
    });
    box.appendChild(wrap);
  }

  /* ---------- 5. Giao diện ---------- */
  var CSS = [
    '@media(min-width:981px){.site-header{overflow-x:hidden!important}.site-header *{max-width:100%}}',
    '.ck-box{flex-wrap:wrap!important;row-gap:8px!important}',
    '.ck-box .week-strip{flex:1 1 240px!important;min-width:200px!important}',
    '.ck-box .ck-week{flex:0 0 auto!important;margin-left:4px}',
    '.ck-box .checkin-btn{flex:0 0 auto!important}',
    '@media(max-width:1280px){.ck-box .week-strip{order:5;flex-basis:100%!important}}',
    '.v24-plan,.v24-refs{margin-top:34px;background:#fff;border:1.5px solid #ece6f7;border-radius:24px;padding:24px 26px;box-shadow:0 6px 0 #efe9fb}',
    '.v24-h{font-size:22px;margin:0 0 6px;color:#2a1f7a}.v24-sub{font-size:17px;margin:22px 0 10px;color:#5b3fd6}.v24-intro{margin:0 0 6px;color:#555a7d;font-size:15px}',
    '.v24-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px}.v24-info-i{display:flex;gap:10px;background:#f7f4ff;border-radius:16px;padding:12px 14px}.v24-info-i span{font-size:22px}.v24-info-i b{font-size:14.5px;color:#2a1f7a}.v24-info-i p{margin:2px 0 0;font-size:14px;color:#4e5373;line-height:1.5}',
    '.v24-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.v24-topic{display:flex;gap:12px;align-items:flex-start;border:1.5px solid #ece6f7;border-radius:16px;padding:12px 14px;background:#fffdf8}',
    '.v24-no{flex:none;width:32px;height:32px;border-radius:50%;background:#5b3fd6;color:#fff;font-weight:900;display:grid;place-items:center}.v24-topic b{font-size:15px;color:#2a1f7a}.v24-topic p{margin:4px 0;font-size:13.5px;color:#4e5373;line-height:1.5}.v24-topic small{font-size:12.5px;color:#7a6fae;font-weight:700}',
    '.v24-tl{list-style:none;margin:0;padding:0;display:grid;gap:8px}.v24-row{display:grid;grid-template-columns:150px 1fr;gap:14px;border-left:4px solid #d9d0f5;background:#fbfaff;border-radius:12px;padding:10px 14px}',
    '.v24-row.done{border-left-color:#22c39a}.v24-row.now{border-left-color:#f07c12;background:#fff8ef}.v24-when{font-weight:900;color:#5b3fd6;font-size:14px}.v24-what b{font-size:15px;color:#2a1f7a}.v24-what ul{margin:4px 0 2px;padding-left:18px}.v24-what li{font-size:14px;color:#4e5373;line-height:1.5}.v24-what small{font-size:12.5px;color:#7a6fae;font-weight:700}',
    '@media(max-width:600px){.v24-plan,.v24-refs{padding:18px 16px;border-radius:18px}.v24-row{grid-template-columns:1fr;gap:4px}}',
    '.v24-ref{border:1.5px solid #ece6f7;border-radius:14px;padding:10px 14px;margin-top:10px;background:#fffdf8}.v24-ref summary{cursor:pointer;font-weight:900;color:#2a1f7a;font-size:15.5px}.v24-ref summary small{color:#7a6fae;font-weight:700}',
    '.v24-ref ul{margin:8px 0 2px;padding-left:20px}.v24-ref li{font-size:14px;line-height:1.55;color:#4e5373;margin:3px 0}.v24-ref a{color:#5b3fd6;font-weight:800}.v24-ref span{color:#6a6690}'
  ].join('\n');

  function start() {
    if (!document.getElementById('v24-css')) { var st = document.createElement('style'); st.id = 'v24-css'; st.textContent = CSS; document.head.appendChild(st); }
    renderPlan(); renderRefs(); sweep();
    new MutationObserver(function (ms) {
      if (busy) return; var add = [];
      ms.forEach(function (m) {
        if (m.type === 'characterData') add.push(m.target);
        else m.addedNodes.forEach(function (n) { if (n.id !== 'clbPlan' && n.id !== 'clbRefs') add.push(n); });
      });
      if (add.length) sweep(add);
      if (!document.getElementById('clbPlan')) renderPlan();
      if (!document.getElementById('clbRefs')) renderRefs();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.CLB_V24 = { fix: fix, renderPlan: renderPlan, renderRefs: renderRefs };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 300); }); else setTimeout(start, 300);
})();
