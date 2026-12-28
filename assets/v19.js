/* CLB AI Trường T · v19 – Trả lời xong TỰ CHUYỂN câu/thử thách tiếp theo trong mọi trò chơi (không cần bấm “Tiếp theo”). Trả lời đúng: chuyển sau 2 giây; sai: sau 4 giây để kịp đọc đáp án. Có nút “⏸ Đợi đã” nếu cần đọc lâu hơn. */
(function () {
  'use strict';
  var RX = /^(Câu tiếp theo →|Nhiệm vụ tiếp theo →|Thử thách tiếp theo →|Xem kết quả →|🏁 Xem kết quả|🏁 Xem tổng kết|🏁 Về đích – xem kết quả|🗝️ Giải mã từ khóa)$/;
  var lastOk = null, lastAt = 0, pending = null;
  function visible(b) { return b && !b.hidden && !b.disabled && b.offsetParent !== null && document.body.contains(b); }
  function cancel() { if (!pending) return; clearInterval(pending.iv); if (pending.chip) pending.chip.remove(); if (pending.b && pending.b.dataset.v19txt) pending.b.textContent = pending.b.dataset.v19txt; pending = null; }
  function arm(b) {
    if (!visible(b) || b.dataset.v19 === '1') return; b.dataset.v19 = '1';
    cancel();
    var base = b.textContent; b.dataset.v19txt = base;
    var ok = Date.now() - lastAt < 3000 ? lastOk : null;
    var left = ok === false ? 4 : 2;
    var chip = document.createElement('button'); chip.type = 'button'; chip.className = 'v19-wait'; chip.textContent = '⏸ Đợi đã';
    chip.addEventListener('click', function (e) { e.stopPropagation(); cancel(); b.dataset.v19 = '1'; });
    if (b.parentNode) b.parentNode.insertBefore(chip, b.nextSibling);
    var p = { b: b, chip: chip }; pending = p;
    var paint = function () { b.textContent = base + ' (' + left + ')'; };
    paint();
    p.iv = setInterval(function () {
      if (pending !== p) return clearInterval(p.iv);
      if (!visible(b)) { cancel(); return; }
      left--; if (left > 0) { paint(); return; }
      clearInterval(p.iv); chip.remove(); b.textContent = base; pending = null; b.click();
    }, 1000);
    b.addEventListener('click', function () { if (pending === p) { clearInterval(p.iv); chip.remove(); b.textContent = base; pending = null; } }, { once: true, capture: true });
  }
  function scan(root) {
    (root.querySelectorAll ? root.querySelectorAll('button') : []).forEach(function (b) { var t = (b.dataset.v19txt || b.textContent || '').trim(); if (RX.test(t) || b.id === 'quizNext') setTimeout(function () { arm(b); }, 60); });
  }
  function boot() {
    var st = document.createElement('style'); st.textContent = '.v19-wait{margin-left:8px;border:2px solid #d9d4f2;background:#fff;color:#4b4f78;border-radius:99px;padding:6px 12px;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer}';
    document.head.appendChild(st);
    var hookC = function () { var c = document.getElementById('mamCheer'); if (!c || c._v19) return; c._v19 = 1; new MutationObserver(function () { if (c.classList.contains('show')) { lastOk = c.classList.contains('ok'); lastAt = Date.now(); } }).observe(c, { attributes: true, attributeFilter: ['class'] }); };
    hookC(); new MutationObserver(hookC).observe(document.body, { childList: true });
    var area = function () { var a = document.getElementById('tro-choi'); if (!a) return setTimeout(area, 500);
      new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.tagName === 'BUTTON') scan({ querySelectorAll: function () { return [n]; } }); else scan(n); } }); }); }).observe(a, { childList: true, subtree: true });
      var q = document.getElementById('quizNext'); if (q) new MutationObserver(function () { if (q.hidden) q.dataset.v19 = ''; else setTimeout(function () { arm(q); }, 60); }).observe(q, { attributes: true, attributeFilter: ['hidden'] }); };
    area();
    /* nút “Câu tiếp theo” dùng lại (đổi chữ) cũng phải chạy lại đếm ngược */
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#quizNext'); if (b) setTimeout(function () { b.dataset.v19 = ''; }, 0); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 500); }); else setTimeout(boot, 500);
})();
