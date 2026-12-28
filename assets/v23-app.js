/* CLB AI Trường T · v23-app – nạp app.js kèm kho câu hỏi mới (window.__BANKX) và cách trộn
   "ưu tiên câu chưa gặp" để mỗi lượt chơi ít lặp lại. Nếu có lỗi sẽ nạp app.js như cũ. */
(function () {
  var SRC = 'app.js?v=13b';
  var KEY = 'clbmam_seen23';
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function keyOf(x) {
    if (x == null) return '';
    if (typeof x === 'string') return x;
    if (Array.isArray(x)) return String(x[0]);
    return String(x.q || x.s || x.t || x.label || JSON.stringify(x).slice(0, 80));
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-900))); } catch (e) {} }
  /* Trộn: câu chưa gặp lên trước; ghi nhớ 8 câu đầu là "đã gặp". Mảng ngắn (đáp án, bộ thẻ) trộn như thường. */
  window.__freshShuffle = function (arr, base) {
    var x = base(arr);
    if (!arr || arr.length < 15) return x;
    try {
      var seen = load(), set = {}; seen.forEach(function (k) { set[k] = 1; });
      var ks = x.map(function (it) { return hash(keyOf(it)); });
      var fresh = [], old = [];
      x.forEach(function (it, i) { (set[ks[i]] ? old : fresh).push(i); });
      if (fresh.length < 8) { /* đã gặp gần hết: làm mới vòng của bộ này */
        var mine = {}; ks.forEach(function (k) { mine[k] = 1; });
        seen = seen.filter(function (k) { return !mine[k]; }); fresh = fresh.concat(old); old = [];
      }
      var order = fresh.concat(old);
      order.slice(0, 8).forEach(function (i) { seen.push(ks[i]); });
      save(seen);
      return order.map(function (i) { return x[i]; });
    } catch (e) { return x; }
  };
  function fallback() { document.write('<script src="' + SRC + '"><\/script>'); }
  try {
    var r = new XMLHttpRequest(); r.open('GET', SRC, false); r.send();
    if (r.status !== 200 || r.responseText.length < 10000) return fallback();
    var code = r.responseText, B = window.__BANKX || {};
    var add = [
      ['TF_BANK', B.TF], ['PAIR_BANK', B.PAIR], ['DRAG_SETS', B.DRAG], ['MCQ_BANK', B.MCQ], ['SH_BANK', B.SH]
    ].filter(function (p) { return p[1] && p[1].length; }).map(function (p) {
      return 'try{' + p[0] + '.push(...(window.__BANKX.' + ({ TF_BANK: 'TF', PAIR_BANK: 'PAIR', DRAG_SETS: 'DRAG', MCQ_BANK: 'MCQ', SH_BANK: 'SH' })[p[0]] + '));}catch(_e){}';
    }).join('');
    var m1 = 'const Arena = {', m2 = 'const Cipher = {', m3 = 'const shuffle = (arr) => {';
    if (code.indexOf(m1) > 0 && add) code = code.replace(m1, add + '\n' + m1);
    if (code.indexOf(m2) > 0 && B.CIPHER) code = code.replace(m2, 'try{CIPHER_WORDS.push(...window.__BANKX.CIPHER);}catch(_e){}\n' + m2);
    if (code.indexOf(m3) > 0) code = code.replace(m3, 'const shuffle = (arr) => (window.__freshShuffle ? window.__freshShuffle(arr, __shuf0) : __shuf0(arr)); const __shuf0 = (arr) => {');
    var s = document.createElement('script'); s.text = code + '\n//# sourceURL=app.js';
    (document.currentScript && document.currentScript.parentNode ? document.currentScript.parentNode : document.body).appendChild(s);
  } catch (e) { fallback(); }
})();
