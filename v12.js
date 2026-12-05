/* CLB AI Trường T · v12 – Chuông thông báo 🔔 cho học sinh: nhắc nhiệm vụ, lời mời kết bạn, chuỗi sắp tắt, quà chưa mở, bài viết & thông báo mới */
(function () {
  'use strict';
  var API = window.CLB_STANDALONE ? '/api/' : null;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var get = function (k, d) { try { var v = localStorage.getItem('clbmam_' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } };
  var put = function (k, v) { try { localStorage.setItem('clbmam_' + k, JSON.stringify(v)); } catch (_) {} };
  var todayVN = function () { return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }); };
  var shift = function (ymd, n) { var d = new Date(ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var hourVN = function () { return Number(new Date().toLocaleString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', hour12: false })) || 0; };
  function data() {
    if (window.CLB_BASE) { var o = Object.assign({}, window.CLB_BASE); o.articles = window.CLB_ARTICLES || []; return o; }
    try { return JSON.parse(document.getElementById('clb-data').textContent); } catch (_) { return {}; }
  }
  var token = function () { try { return localStorage.getItem('clb_token') || ''; } catch (_) { return ''; } };
  var server = null, serverAt = 0;
  function loadServer() {
    if (!API || !token()) { server = null; return Promise.resolve(); }
    if (Date.now() - serverAt < 60000) return Promise.resolve();
    serverAt = Date.now();
    return fetch(API + 'friends', { headers: { authorization: 'Bearer ' + token() } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { server = d; }).catch(function () {});
  }
  var ymdOf = function (s) { var m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); return m ? m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2) : String(s || ''); };

  /* ----- Tạo danh sách thông báo ----- */
  function build() {
    var D = data(), t = todayVN(), out = [];
    var add = function (id, icon, text, go, level) { out.push({ id: id, icon: icon, text: text, go: go, level: level || 0 }); };
    var me = server && server.user;
    // Lời mời kết bạn & chuỗi đôi
    if (server) {
      (server.incoming || []).forEach(function (p) { add('req-' + p.username, '💌', p.name + (p.cls ? ' (' + p.cls + ')' : '') + ' muốn kết chuỗi đôi với bạn. Vào đồng ý ngay nhé!', 'chuoi-lua', 2); });
      var known = get('v12_friends', null), names = (server.friends || []).map(function (p) { return p.username; });
      if (known) (server.friends || []).forEach(function (p) { if (known.indexOf(p.username) < 0) add('ok-' + p.username + '-' + t, '🤝', p.name + ' đã đồng ý kết chuỗi đôi với bạn!', 'chuoi-lua', 1); });
      put('v12_friends', names);
      (server.friends || []).forEach(function (p) {
        if (p.today && !p.pairToday && me && !me.today) add('pair-' + p.username + '-' + t, '🔥', p.name + ' đã học hôm nay, còn bạn thôi!' + (p.pair ? ' Chuỗi đôi ' + p.pair + ' ngày đang chờ bạn.' : ''), 'chuoi-lua', 2);
      });
    }
    // Chuỗi lửa sắp tắt
    var P = get('player', {}), learnedToday = P.lastPlay === t || get('checkin', '') === t || Object.values(get('cdates', {})).indexOf(t) >= 0;
    var streak = me ? me.streak || 0 : (P.lastPlay === t || P.lastPlay === shift(t, -1) ? P.streak || 0 : 0);
    if (me) learnedToday = learnedToday || me.today;
    if (streak > 0 && !learnedToday) add('streak-' + t, '🔥', 'Chuỗi lửa ' + streak + ' ngày của bạn sắp tắt! Học 1 việc nhỏ hôm nay để giữ lửa nhé.', 'chuoi-lua', hourVN() >= 18 ? 2 : 1);
    // Thử thách Cây Mầm
    var days = D.days || [], ck = get('challenge', []), dates = get('cdates', {});
    if (!Array.isArray(ck)) ck = [];
    var done = days.filter(function (_, i) { return ck[i]; }).length;
    var watered = Object.keys(dates).some(function (k) { return dates[k] === t; });
    if (done > 0 && done < days.length && !watered) add('task-' + t, '💧', 'Hôm nay bạn chưa tưới cây Mầm. Làm nhiệm vụ ngày ' + (done + 1) + ': “' + String(days[done] || '').slice(0, 70) + '”', 'thu-thach', 1);
    if (done === 0 && days.length) add('task-start', '🌱', 'Bắt đầu thử thách ' + days.length + ' ngày: 7 ngày có giấy khen, 10 ngày được tuyên dương, ' + days.length + ' ngày nhận phần thưởng lớn!', 'thu-thach', 0);
    var gifts = ((D.tree && D.tree.gifts) || []).filter(function (g) { return g && g.title; }), opened = get('gifts', {});
    var maxAt = gifts.length ? Math.max.apply(null, gifts.map(function (g) { return Number(g.at) || 1; })) : days.length;
    gifts.forEach(function (g) { var need = Math.round((Number(g.at) || 1) / maxAt * (days.length || 1)) || 1; if (done >= need && !opened[g.title]) add('gift-' + g.title, '🎁', 'Bạn có quà chưa mở: ' + (g.emoji || '') + ' ' + g.title + '. Bấm vào hộp quà để nhận nhé!', 'thu-thach', 2); });
    // Bảng tin của cô
    (D.news || []).slice(0, 3).forEach(function (n) { if (!n || !n.title) return; var d = ymdOf(n.date); if (d && d < shift(t, -14)) return; add('news-' + n.date + n.title, '📢', 'Thông báo CLB: ' + n.title, (n.link || '#bang-tin').replace(/^#/, '') || 'bang-tin', 1); });
    // Bài viết mới
    var arts = (D.articles || []).filter(function (a) { return a && a.published !== false && a.date; });
    var seenArt = get('v12_seenArt', '');
    if (!seenArt) { var last = arts.map(function (a) { return a.date; }).sort().pop() || t; put('v12_seenArt', shift(last, -1)); seenArt = shift(last, -1); }
    var fresh = arts.filter(function (a) { return a.date > seenArt; });
    if (fresh.length) add('art-' + fresh.map(function (a) { return a.date; }).sort().pop() + '-' + fresh.length, '📰', fresh.length === 1 ? 'Bài viết mới: ' + fresh[0].title : 'Có ' + fresh.length + ' bài viết mới đang chờ bạn đọc (+XP mỗi bài)!', 'bai-viet', 0);
    // Gợi ý đăng nhập để nhận thông báo bạn bè
    if (API && !token()) add('login-tip', '🔐', 'Đăng nhập để nhận thông báo khi có bạn mời kết chuỗi đôi và để tiến độ đi theo bạn ở mọi máy.', 'chuoi-lua', 0);
    out.sort(function (a, b) { return b.level - a.level; });
    return out;
  }

  /* ----- Giao diện chuông ----- */
  var bell, badge, panel, list, items = [];
  var seenSet = function () { return get('v12_seen', {}); };
  function markAllSeen() { var s = seenSet(); items.forEach(function (n) { s[n.id] = todayVN(); }); var keep = {}, lim = shift(todayVN(), -30); Object.keys(s).forEach(function (k) { if (s[k] >= lim) keep[k] = s[k]; }); put('v12_seen', keep); }
  function go(id) {
    closePanel();
    if (id === 'bai-viet') put('v12_seenArt', todayVN());
    if (location.hash === '#' + id) { var t = $(id); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else location.hash = id;
    setTimeout(refresh, 400);
  }
  function render() {
    var s = seenSet(), unread = items.filter(function (n) { return !s[n.id]; }).length;
    badge.textContent = unread > 9 ? '9+' : String(unread); badge.hidden = !unread;
    bell.setAttribute('aria-label', unread ? 'Thông báo: ' + unread + ' mới' : 'Thông báo');
    bell.classList.toggle('ring', unread > 0 && items.some(function (n) { return !s[n.id] && n.level >= 2; }));
    if (panel.hidden) return;
    list.innerHTML = '';
    if (!items.length) { list.appendChild(el('p', 'nt-empty', '🌤️ Bạn đã làm hết rồi, không có gì cần nhắc. Giỏi quá!')); return; }
    items.forEach(function (n) {
      var b = el('button', 'nt-item' + (s[n.id] ? '' : ' new') + (n.level >= 2 ? ' hot' : '')); b.type = 'button';
      b.appendChild(el('span', 'nt-ic', n.icon)); b.appendChild(el('span', 'nt-tx', n.text));
      b.addEventListener('click', function () { go(n.go); }); list.appendChild(b);
    });
  }
  function openPanel() { panel.hidden = false; render(); markAllSeen(); setTimeout(function () { render(); }, 1500); }
  function closePanel() { panel.hidden = true; render(); }
  function refresh() { loadServer().then(function () { items = build(); render(); }); }
  function place() {
    var top = $('acctTopBtn');
    var visible = top && top.offsetParent !== null && top.getBoundingClientRect().width > 0;
    if (visible) { if (bell.parentNode !== top.parentNode || bell.nextSibling !== top) top.parentNode.insertBefore(bell, top); bell.classList.remove('nt-float'); }
    else { if (bell.parentNode !== document.body) document.body.appendChild(bell); bell.classList.add('nt-float'); }
  }
  function start() {
    var st = document.createElement('style');
    st.textContent = '.nt-bell{position:relative;border:0;background:#fff4d6;color:#7b5a17;border-radius:50%;width:44px;height:44px;font-size:21px;display:inline-grid;place-items:center;cursor:pointer;flex-shrink:0;margin-right:6px;box-shadow:0 3px 0 #f1dca0}.nt-bell.nt-float{position:fixed;top:12px;right:14px;z-index:240;box-shadow:0 6px 18px #2b2a6a33}.nt-bell.ring{animation:ntRing 1.6s ease-in-out infinite}@keyframes ntRing{0%,60%,100%{transform:rotate(0)}10%,30%{transform:rotate(-14deg)}20%,40%{transform:rotate(14deg)}}.nt-badge{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#e74b70;color:#fff;font-size:12px;font-weight:900;line-height:20px;text-align:center;border:2px solid #fff}.nt-panel{position:fixed;top:64px;right:12px;z-index:245;width:min(380px,calc(100vw - 24px));max-height:min(70vh,520px);overflow:auto;background:#fff;border:2px solid #ece6fb;border-radius:20px;box-shadow:0 24px 60px #1c1a5040;padding:12px}.nt-head{display:flex;align-items:center;justify-content:space-between;padding:4px 6px 10px}.nt-head b{font-size:17px;color:#2a2470}.nt-head button{border:0;background:#f1eefc;border-radius:50%;width:32px;height:32px;font-size:18px;cursor:pointer}.nt-item{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:1.5px solid #efeaff;background:#fbfaff;border-radius:14px;padding:10px 12px;margin-bottom:8px;cursor:pointer;font-size:14.5px;line-height:1.5;color:#3c4062}.nt-item:hover{border-color:#b9a8f0}.nt-item.new{background:#fff;border-color:#c9b9ff;box-shadow:0 3px 0 #ebe4ff}.nt-item.new .nt-tx{font-weight:700;color:#2a2470}.nt-item.hot{border-color:#f7b4c4;background:#fff7f9}.nt-ic{font-size:20px;line-height:1.3}.nt-empty{text-align:center;color:#6c6f8f;padding:18px 8px;margin:0}.nt-foot{font-size:12.5px;color:#8b8fa8;text-align:center;margin:4px 0 2px}@media(max-width:680px){.nav-inner>.brand{flex:1 1 0;min-width:0;overflow:hidden}.nav-inner .brand-copy{min-width:0}.nav-inner .brand-copy strong,.nav-inner .brand-copy small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nav-inner .brand-copy strong{font-size:12.5px}.nav-inner .brand-copy small{font-size:9.5px;letter-spacing:.04em}.nav-inner .brand-logo{width:42px;height:42px}.nt-bell{width:36px;height:36px;font-size:17px;margin-right:2px;box-shadow:none}.nt-badge{min-width:17px;height:17px;line-height:17px;font-size:11px}.nt-panel{top:58px}}';
    document.head.appendChild(st);
    bell = el('button', 'nt-bell'); bell.type = 'button'; bell.appendChild(document.createTextNode('🔔')); badge = el('span', 'nt-badge'); badge.hidden = true; bell.appendChild(badge);
    panel = el('div', 'nt-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Thông báo');
    var head = el('div', 'nt-head'); head.appendChild(el('b', '', '🔔 Thông báo')); var x = el('button', '', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.addEventListener('click', closePanel); head.appendChild(x);
    list = el('div', 'nt-list'); panel.appendChild(head); panel.appendChild(list); panel.appendChild(el('p', 'nt-foot', 'Bấm vào thông báo để đi tới mục đó.'));
    document.body.appendChild(panel);
    bell.addEventListener('click', function (e) { e.stopPropagation(); if (panel.hidden) { refresh(); openPanel(); } else closePanel(); });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== bell) closePanel(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) closePanel(); });
    place(); window.addEventListener('resize', place); setInterval(place, 3000);
    refresh(); setInterval(refresh, 60000);
    ['storage', 'focus'].forEach(function (ev) { window.addEventListener(ev, function () { setTimeout(refresh, 300); }); });
    document.addEventListener('change', function () { setTimeout(refresh, 400); }, true);
    // Nhắc 1 lần mỗi ngày khi mở web nếu có việc quan trọng
    setTimeout(function () {
      var s = seenSet(), hot = items.filter(function (n) { return !s[n.id] && n.level >= 1; });
      if (hot.length && get('v12_toastDay', '') !== todayVN()) {
        put('v12_toastDay', todayVN());
        var tEl = $('toast'); if (tEl) { tEl.textContent = '🔔 Bạn có ' + hot.length + ' thông báo mới: ' + hot[0].text.slice(0, 60) + (hot[0].text.length > 60 ? '…' : ''); tEl.classList.add('show'); setTimeout(function () { tEl.classList.remove('show'); }, 5000); }
      }
    }, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start, 0);
})();
