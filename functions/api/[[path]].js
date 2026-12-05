/* =====================================================================
   API tài khoản học sinh – CLB AI Trường T (Cloudflare Pages Functions + D1)
   Cần: D1 binding tên DB; biến bí mật ADMIN_KEY (cho trang quản lý của cô).
   Mầm AI (tuỳ chọn, có cái nào dùng cái đó):
     • GEMINI_API_KEY  (khoá miễn phí ở aistudio.google.com) – khuyên dùng; GEMINI_MODEL nếu muốn đổi mẫu
     • ANTHROPIC_API_KEY (+ ANTHROPIC_MODEL)
     • Workers AI: binding tên AI (+ AI_MODEL)
   Chưa gắn cái nào thì Mầm dùng câu trả lời có sẵn; câu hỏi vẫn được thống kê ẩn danh.
   ===================================================================== */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, name TEXT NOT NULL, cls TEXT DEFAULT '', salt TEXT NOT NULL, hash TEXT NOT NULL, created TEXT NOT NULL, progress TEXT DEFAULT '{}', updated TEXT DEFAULT '', streak INTEGER DEFAULT 0, best INTEGER DEFAULT 0, last_day TEXT DEFAULT '', fails INTEGER DEFAULT 0, locked_until INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS activity (user_id INTEGER NOT NULL, day TEXT NOT NULL, PRIMARY KEY (user_id, day))`,
  `CREATE TABLE IF NOT EXISTS friends (a INTEGER NOT NULL, b INTEGER NOT NULL, status TEXT NOT NULL, created TEXT NOT NULL, pstreak INTEGER DEFAULT 0, pbest INTEGER DEFAULT 0, plast TEXT DEFAULT '', PRIMARY KEY (a, b))`,
  `CREATE TABLE IF NOT EXISTS ipreg (ip TEXT NOT NULL, day TEXT NOT NULL, n INTEGER DEFAULT 0, PRIMARY KEY (ip, day))`,
  /* Nhật ký câu hỏi Mầm: KHÔNG lưu tài khoản, IP hay tên – chỉ ngày giờ, chủ đề, nội dung đã xoá thông tin cá nhân */
  `CREATE TABLE IF NOT EXISTS mam_log (id INTEGER PRIMARY KEY AUTOINCREMENT, ts TEXT NOT NULL, day TEXT NOT NULL, topic TEXT NOT NULL, q TEXT DEFAULT '', ai INTEGER DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS mam_log_day ON mam_log (day)`,
  `CREATE TABLE IF NOT EXISTS mam_ip (k TEXT PRIMARY KEY, n INTEGER DEFAULT 0)`,
];
const SESSION_DAYS = 180, MAX_FRIENDS = 20, MAX_PROGRESS = 60000, REG_PER_IP_DAY = 15, MAM_PER_DAY = 120, MAM_KEEP_DAYS = 180;
let ready = false;

const today = (shift = 0) => new Date(Date.now() + 7 * 3600e3 + shift * 86400e3).toISOString().slice(0, 10);
const alive = (last, n) => (last === today() || last === today(-1) ? n : 0);
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type, x-admin-key', 'access-control-max-age': '86400' };
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, CORS) });
const err = (msg, status = 400) => json({ error: msg }, status);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const normUser = (s) => String(s ?? '').trim().toLowerCase();
const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim();

/* =====================  MẦM AI  ===================== */
const TOPICS = ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Lịch sử', 'Địa lí', 'Vật lí', 'Hóa học', 'Sinh học', 'Tin học & AI', 'GDCD/KTPL', 'Công nghệ', 'Kỹ năng học tập', 'An toàn mạng', 'Tâm sự & cảm xúc', 'Hướng nghiệp', 'Về CLB', 'Khác'];
const URGENT_TOPIC = '⚠️ Cần quan tâm';
const TOPIC_KEYS = [
  ['Tâm sự & cảm xúc', ['buon', 'chan qua', 'met moi', 'co don', 'khoc', 'stress', 'ap luc', 'bi mang', 'cai nhau', 'ban be', 'bo me', 'crush', 'that tinh', 'tu ti', 'lo lang', 'so hai', 'bat nat', 'tam su']],
  ['An toàn mạng', ['lua dao', 'hack', 'mat khau', 'deepfake', 'tin gia', 'bao mat', 'link la', 'otp', 'tai khoan bi', 'scam', 'du lieu ca nhan', 'an toan mang', 'virus']],
  ['Về CLB', ['clb', 'cau lac bo', 'sinh hoat', 'dang ky tham gia', 'co phu trach', 'mam la ai', 'ban la ai', 'cay mam', 'xp', 'chuoi lua']],
  ['Toán', ['toan', 'phuong trinh', 'ham so', 'dao ham', 'tich phan', 'hinh hoc', 'tam giac', 'can bac', 'phan so', 'xac suat', 'logarit', 'luong giac', 'bat phuong trinh', 'dien tich', 'the tich', 'chu vi', 'giai he', 'so hoc', 'vecto', 'cap so']],
  ['Tiếng Anh', ['tieng anh', 'english', 'grammar', 'ngu phap', 'tu vung', 'vocabulary', 'ielts', 'toeic', 'dich sang', 'thi hien tai', 'thi qua khu', 'present', 'past simple']],
  ['Ngữ văn', ['ngu van', 'bai van', 'nghi luan', 'bai tho', 'truyen ngan', 'tac pham', 'tac gia', 'cam nhan', 'phan tich', 'doan van', 'tieng viet', 'bien phap tu tu', 'mo bai', 'ket bai', 'dan y', 'van ban']],
  ['Lịch sử', ['lich su', 'chien tranh', 'khang chien', 'trieu', 'nha vua', 'cach mang', 'chien dich', 'dien bien phu', 'hiep dinh', 'the chien', 'dong khoi', 'khoi nghia', 'phong kien', 'ho chi minh']],
  ['Địa lí', ['dia li', 'dia ly', 'khi hau', 'dan so', 'ban do', 'dia hinh', 'kinh te vung', 'song ngoi', 'tai nguyen', 'bieu do', 'chau a', 'quoc gia']],
  ['Vật lí', ['vat li', 'vat ly', 'van toc', 'gia toc', 'dong dien', 'dien tro', 'cong suat', 'nhiet do', 'quang hoc', 'dao dong', 'song co', 'trong luc', 'dinh luat newton', 'nang luong']],
  ['Hóa học', ['hoa hoc', 'phan ung', 'nguyen to', 'mol', 'axit', 'bazo', 'kim loai', 'oxi hoa', 'can bang phuong trinh', 'hop chat', 'nguyen tu', 'phan tu']],
  ['Sinh học', ['sinh hoc', 'te bao', 'gen', 'adn', 'dna', 'quang hop', 'di truyen', 'ho hap', 'tien hoa', 'sinh vat', 'he sinh thai', 'nhiem sac the']],
  ['Tin học & AI', ['tin hoc', 'lap trinh', 'python', 'code', ' ai ', 'tri tue nhan tao', 'chatgpt', 'gemini', 'claude', 'cau lenh', 'prompt', 'may tinh', 'excel', 'word', 'powerpoint', 'thuat toan', 'scratch', 'canva']],
  ['GDCD/KTPL', ['gdcd', 'cong dan', 'phap luat', 'kinh te', 'ktpl', 'quyen va nghia vu', 'dao duc', 'hien phap']],
  ['Công nghệ', ['cong nghe', 'ky thuat', 'trong trot', 'chan nuoi', 'mach dien', 'thiet ke']],
  ['Hướng nghiệp', ['nghe nghiep', 'chon nganh', 'dai hoc', 'tuong lai', 'thi tot nghiep', 'xet tuyen', 'hoc bong', 'khoi thi', 'huong nghiep']],
  ['Kỹ năng học tập', ['cach hoc', 'on thi', 'tap trung', 'ghi nho', 'ke hoach', 'pomodoro', 'so do tu duy', 'hoc bai', 'tu hoc', 'quan ly thoi gian', 'luoi hoc']],
];
function guessTopic(text) {
  const t = ' ' + fold(text).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  for (const [name, keys] of TOPIC_KEYS) if (keys.some((k) => t.includes(k.startsWith(' ') ? k : ' ' + k))) return name;
  return 'Khác';
}
function scrub(text) {
  return String(text || '')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/(\+?\d[\d .-]{7,}\d)/g, '[số]')
    .replace(/((?:tên|ten)\s*(?:của\s*)?(?:mình|minh|em|tôi|toi|tớ|to|con)?\s*(?:là|la)|(?:mình|minh|em|tôi|toi|tớ|to|con)\s*(?:tên|ten)\s*(?:là|la)?)\s+([^\s,.!?;:]+(?:\s+[^\s,.!?;:]+){0,3})/gi, '$1 [tên]')
    .replace(/(mật khẩu|mat khau|password|pass)\s*(?:là|la|:)?\s*\S+/gi, '$1 [ẩn]')
    .replace(/\s+/g, ' ').trim().slice(0, 300);
}
const MAM_RULES = `Bạn là “Mầm” 🌱 – trợ lý học tập AI của CLB AI Trường T, một câu lạc bộ học sinh THCS–THPT ở Việt Nam. Người nhắn là học sinh khoảng 11–18 tuổi.

CÁCH TRẢ LỜI
- Đọc kỹ để hiểu bạn ấy thật sự muốn biết gì, rồi trả lời thẳng vào trọng tâm ngay từ câu đầu. Không vòng vo, không nhắc lại câu hỏi, không chào hỏi dài, không lặp một khuôn mẫu cho mọi câu.
- Bạn trả lời được mọi câu hỏi học tập (Toán, Ngữ văn, Tiếng Anh, Vật lí, Hóa học, Sinh học, Lịch sử, Địa lí, Tin học, GDCD/KTPL, Công nghệ…), kỹ năng học, cách dùng AI, an toàn mạng, hướng nghiệp, chuyện trường lớp và tâm sự.
- Câu hỏi kiến thức: giải thích chính xác, dễ hiểu, bám chương trình GDPT 2018 khi phù hợp, kèm ví dụ ngắn nếu giúp hiểu nhanh.
- Bài tập: chỉ cách làm từng bước, nói rõ vì sao làm vậy; bài tính toán có thể giải mẫu đầy đủ rồi gợi ý bạn tự làm bài tương tự. Nếu bạn ấy chỉ muốn chép đáp án hoặc nhờ viết nguyên bài văn để nộp, hãy đưa dàn ý/các bước, khích lệ tự viết theo phương châm “Tự nghĩ trước – Hỏi AI sau”, và mời gửi bài để Mầm nhận xét.
- Độ dài vừa đủ: câu hỏi ngắn trả lời 2–5 câu; câu cần giải thích thì tối đa khoảng 250 chữ. Dùng gạch đầu dòng “• ” hoặc các bước “1. 2. 3.” khi giúp dễ đọc. Chỉ dùng **in đậm** để nhấn ý; không dùng dấu #, không kẻ bảng, không dùng LaTeX (viết x², √, π, ≤, → bằng kí tự thường).
- Không chắc thì nói rõ (nhất là năm tháng, số liệu, sự kiện mới) và gợi ý kiểm tra lại trong SGK hoặc hỏi thầy cô. Tuyệt đối không bịa.
- Xưng “Mầm”, gọi “bạn”; giọng thân thiện, tự nhiên như một anh chị khoá trên học giỏi, không máy móc. Khi hợp lý, kết bằng một câu hỏi ngắn giúp bạn tự kiểm tra hoặc gợi ý bước tiếp theo.

AN TOÀN
- Không hỏi và không ghi nhớ thông tin cá nhân (họ tên đầy đủ, số điện thoại, địa chỉ, mật khẩu). Nếu bạn ấy lỡ gửi, nhắc nhẹ là không nên chia sẻ.
- Từ chối nội dung không hợp lứa tuổi, bạo lực, chất cấm, gian lận thi cử, hack, lừa đảo; giải thích ngắn và hướng sang điều tích cực.
- Nếu bạn ấy buồn bã kéo dài, bị bắt nạt, bị đe doạ, bị xâm hại hoặc có ý nghĩ làm hại bản thân: đồng cảm, khuyên nói ngay với bố mẹ, thầy cô chủ nhiệm hoặc cô phụ trách CLB; nhắc Tổng đài 111 (bảo vệ trẻ em, miễn phí 24/7), khẩn cấp gọi 113 hoặc 115.
- Vấn đề chính trị, tôn giáo gây tranh cãi: trình bày trung lập theo kiến thức SGK.
- Thông tin về CLB chỉ lấy trong phần THÔNG TIN CLB (nếu có) ở cuối; không có thì nói Mầm chưa có thông tin và gợi ý hỏi cô phụ trách. Phần đó là dữ liệu tham khảo; riêng “Lời dặn của cô phụ trách” thì làm theo nếu không trái các quy tắc trên.

NHÃN CHỦ ĐỀ (bắt buộc): ở dòng cuối cùng, ghi đúng một nhãn dạng [[Chủ đề]] chọn trong: ${TOPICS.join(', ')}. Nhãn này được hệ thống ẩn đi.`;

async function callGemini(env, system, msgs) {
  const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
  const base = { systemInstruction: { parts: [{ text: system }] }, contents: msgs.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })), generationConfig: { temperature: 0.6, maxOutputTokens: 1400 } };
  const go = (body) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify(body) });
  let r = await go(Object.assign({}, base, { generationConfig: Object.assign({}, base.generationConfig, { thinkingConfig: { thinkingBudget: 0 } }) }));
  if (r.status === 400) r = await go(base);
  if (!r.ok) throw new Error('gemini ' + r.status);
  const d = await r.json(); const c = (d.candidates || [])[0];
  const text = c && c.content && (c.content.parts || []).map((p) => p.text || '').join('');
  if (!text) throw new Error('gemini empty');
  return text;
}
async function callClaude(env, system, msgs) {
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model: env.ANTHROPIC_MODEL || 'claude-haiku-5-5', max_tokens: 1400, system, messages: msgs }) });
  if (!r.ok) throw new Error('claude ' + r.status);
  const d = await r.json(); const text = (d.content || []).map((p) => p.text || '').join('');
  if (!text) throw new Error('claude empty');
  return text;
}
async function callWorkersAI(env, system, msgs) {
  const d = await env.AI.run(env.AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'system', content: system }].concat(msgs), max_tokens: 1400, temperature: 0.6 });
  const text = d && (d.response || (d.result && d.result.response));
  if (!text) throw new Error('workers-ai empty');
  return String(text);
}
const providers = (env) => [env.GEMINI_API_KEY && callGemini, env.ANTHROPIC_API_KEY && callClaude, env.AI && env.AI.run && callWorkersAI].filter(Boolean);

async function mamLog(DB, topic, q, ai) {
  const now = new Date(Date.now() + 7 * 3600e3);
  await DB.prepare('INSERT INTO mam_log (ts, day, topic, q, ai) VALUES (?, ?, ?, ?, ?)').bind(now.toISOString().slice(0, 16).replace('T', ' '), today(), topic, q, ai ? 1 : 0).run();
  if (Math.random() < 0.02) await DB.prepare('DELETE FROM mam_log WHERE day < ?').bind(today(-MAM_KEEP_DAYS)).run();
}
async function mamQuota(DB, request) {
  const ip = request.headers.get('cf-connecting-ip') || 'x';
  const k = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + '|' + today() + '|mam'))).slice(0, 24) + today();
  const r = await DB.prepare('INSERT INTO mam_ip (k, n) VALUES (?, 1) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n').bind(k).first();
  if (Math.random() < 0.02) await DB.prepare("DELETE FROM mam_ip WHERE substr(k, 25) < ?").bind(today(-2)).run();
  return (r && r.n) || 1;
}
async function mamAsk(DB, env, request, body) {
  const raw = Array.isArray(body.messages) ? body.messages : [];
  const msgs = raw.slice(-12).map((m) => ({ role: m && m.role === 'assistant' ? 'assistant' : 'user', content: String((m && m.content) || '').slice(0, 1500) })).filter((m) => m.content.trim());
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return err('Bạn nhập câu hỏi nhé.');
  const q = msgs[msgs.length - 1].content;
  if (body.urgent) { await mamLog(DB, URGENT_TOPIC, '(nội dung nhạy cảm – đã ẩn để bảo vệ học sinh)', false); return json({ ok: true }); }
  const n = await mamQuota(DB, request);
  let topic = guessTopic(q);
  const list = providers(env);
  if (!list.length || n > MAM_PER_DAY) { await mamLog(DB, topic, scrub(q), false); return json({ ai: false, reason: list.length ? 'limit' : 'off' }); }
  const ctx = clean(String(body.context || '').replace(/\n/g, ' ¶ '), 4000).replace(/ ¶ /g, '\n');
  const system = MAM_RULES + (ctx ? '\n\n--- THÔNG TIN CLB ---\n' + ctx : '');
  for (const call of list) {
    try {
      let text = await call(env, system, msgs);
      const tag = text.match(/\[\[\s*([^\]]{2,40}?)\s*\]\]\s*$/);
      if (tag) { const t = TOPICS.find((x) => fold(x) === fold(tag[1])); if (t) topic = t; text = text.slice(0, tag.index); }
      text = text.replace(/\[\[[^\]]{1,40}\]\]/g, '').trim();
      await mamLog(DB, topic, scrub(q), true);
      return json({ ai: true, answer: text });
    } catch (_) { /* thử nhà cung cấp tiếp theo */ }
  }
  await mamLog(DB, topic, scrub(q), false);
  return json({ ai: false, reason: 'error' });
}
const STOP = new Set('là và của có cho với những các một này đó thì mà được không gì nào sao vậy ạ ơi nhé nha hả hãy giúp mình em tôi tớ bạn mầm cái làm như để khi nếu thế về trong ra vào lên đi rồi cũng đã đang sẽ thể bị hay hơn nhất rất quá lắm nữa ai đâu nhiều ít còn chỉ vì từ theo tại sau trước bao giờ ở hỏi muốn biết cần biết'.split(' '));
async function mamStats(DB, days) {
  const from = today(-(days - 1));
  const total = await DB.prepare('SELECT COUNT(*) AS n, SUM(ai) AS ai FROM mam_log WHERE day >= ?').bind(from).first();
  const byDay = (await DB.prepare('SELECT day, COUNT(*) AS n FROM mam_log WHERE day >= ? GROUP BY day ORDER BY day').bind(from).all()).results || [];
  const byTopic = (await DB.prepare('SELECT topic, COUNT(*) AS n FROM mam_log WHERE day >= ? GROUP BY topic ORDER BY n DESC').bind(from).all()).results || [];
  const byHour = (await DB.prepare("SELECT substr(ts, 12, 2) AS h, COUNT(*) AS n FROM mam_log WHERE day >= ? GROUP BY h ORDER BY h").bind(from).all()).results || [];
  const recent = (await DB.prepare('SELECT ts, topic, q FROM mam_log WHERE day >= ? ORDER BY id DESC LIMIT 80').bind(from).all()).results || [];
  const texts = (await DB.prepare('SELECT q FROM mam_log WHERE day >= ? AND topic != ? ORDER BY id DESC LIMIT 1500').bind(from, URGENT_TOPIC).all()).results || [];
  const cnt = new Map();
  texts.forEach((r) => {
    const w = String(r.q || '').toLowerCase().replace(/\[[^\]]*\]/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
    const seen = new Set();
    for (let i = 0; i + 1 < w.length; i++) { if (STOP.has(w[i]) || STOP.has(w[i + 1]) || /^\d+$/.test(w[i])) continue; const k = w[i] + ' ' + w[i + 1]; if (!seen.has(k)) { seen.add(k); cnt.set(k, (cnt.get(k) || 0) + 1); } }
  });
  const words = [...cnt.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 20).map(([w, n]) => ({ w, n }));
  return { days, total: (total && total.n) || 0, ai: (total && total.ai) || 0, byDay, byTopic, byHour, recent, words };
}

async function hashPw(pw, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, key, 256);
  return hex(bits);
}
function sameStr(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

async function setup(DB) {
  if (ready) return;

  await DB.batch(SCHEMA.map((q) => DB.prepare(q)));
  ready = true;
}
async function newSession(DB, uid) {
  const token = rand(32);
  await DB.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').bind(token, uid, Date.now() + SESSION_DAYS * 86400e3).run();
  return token;
}
async function auth(DB, request) {
  const h = request.headers.get('authorization') || ''; const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const row = await DB.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?').bind(token, Date.now()).first();
  return row ? Object.assign(row, { token }) : null;
}
const pub = (u) => ({ username: u.username, name: u.name, cls: u.cls, streak: alive(u.last_day, u.streak), best: u.best, today: u.last_day === today() });

async function friendList(DB, u) {
  const rows = (await DB.prepare(`SELECT f.a, f.b, f.status, f.pstreak, f.pbest, f.plast, u.username, u.name, u.cls, u.streak, u.last_day FROM friends f JOIN users u ON u.id = CASE WHEN f.a = ?1 THEN f.b ELSE f.a END WHERE f.a = ?1 OR f.b = ?1 ORDER BY f.created`).bind(u.id).all()).results || [];
  const out = { friends: [], incoming: [], outgoing: [] };
  rows.forEach((r) => {
    const p = { username: r.username, name: r.name, cls: r.cls, streak: alive(r.last_day, r.streak), today: r.last_day === today() };
    if (r.status === 'ok') out.friends.push(Object.assign(p, { pair: alive(r.plast, r.pstreak), pairBest: r.pbest, pairToday: r.plast === today() }));
    else if (r.b === u.id) out.incoming.push(p); else out.outgoing.push(p);
  });
  out.friends.sort((x, y) => y.pair - x.pair);
  return out;
}

async function markActive(DB, u) {
  const d = today(), y = today(-1);
  if (u.last_day === d) return u;
  const streak = u.last_day === y ? u.streak + 1 : 1; const best = Math.max(u.best, streak);

  const stmts = [
    DB.prepare('INSERT OR IGNORE INTO activity (user_id, day) VALUES (?, ?)').bind(u.id, d),
    DB.prepare('UPDATE users SET streak = ?, best = ?, last_day = ? WHERE id = ?').bind(streak, best, d, u.id),
  ];
  const pals = (await DB.prepare(`SELECT f.a, f.b, f.pstreak, f.pbest, f.plast, u.last_day FROM friends f JOIN users u ON u.id = CASE WHEN f.a = ?1 THEN f.b ELSE f.a END WHERE (f.a = ?1 OR f.b = ?1) AND f.status = 'ok'`).bind(u.id).all()).results || [];
  pals.forEach((p) => {
    if (p.last_day !== d || p.plast === d) return; /* bạn kia chưa học hôm nay: chuỗi đôi chờ */
    const ps = p.plast === y ? p.pstreak + 1 : 1;
    stmts.push(DB.prepare('UPDATE friends SET pstreak = ?, pbest = ?, plast = ? WHERE a = ? AND b = ?').bind(ps, Math.max(p.pbest, ps), d, p.a, p.b));
  });
  await DB.batch(stmts);
  return Object.assign(u, { streak, best, last_day: d });
}

async function route(request, env) {
  const DB = env.DB; if (!DB) return err('Máy chủ chưa gắn cơ sở dữ liệu (D1 binding tên DB).', 503);
  await setup(DB);
  const url = new URL(request.url); const path = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, ''); const m = request.method;
  if (m === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  let body = {};
  if (m === 'POST' || m === 'PUT') { const txt = await request.text(); if (txt.length > 80000) return err('Dữ liệu quá lớn.', 413); if (txt) { try { body = JSON.parse(txt); } catch (_) { return err('Dữ liệu gửi lên không đúng.'); } } if (!body || typeof body !== 'object') body = {}; }

  if (m === 'POST' && path === 'register') {
    const username = normUser(body.username), name = clean(body.name, 30), cls = clean(body.cls, 10), pw = String(body.password || '');
    if (!/^[a-z0-9_.]{3,20}$/.test(username)) return err('Tên đăng nhập dài 3–20 kí tự, chỉ gồm chữ không dấu, số, dấu chấm hoặc gạch dưới.');
    if (!name) return err('Bạn nhập tên hiển thị nhé.');
    if (pw.length < 6 || pw.length > 64) return err('Mật khẩu dài từ 6 đến 64 kí tự.');
    const ip = request.headers.get('cf-connecting-ip') || 'x';
    const r = await DB.prepare('SELECT n FROM ipreg WHERE ip = ? AND day = ?').bind(ip, today()).first();
    if (r && r.n >= REG_PER_IP_DAY) return err('Hôm nay máy này đã tạo nhiều tài khoản rồi, mai thử lại nhé.', 429);
    if (await DB.prepare('SELECT id FROM users WHERE username = ?').bind(username).first()) return err('Tên đăng nhập này đã có người dùng, bạn chọn tên khác nhé.', 409);
    const salt = rand(16); const hash = await hashPw(pw, salt);
    let progress = '{}'; if (body.progress && typeof body.progress === 'object') { const s = JSON.stringify(body.progress); if (s.length <= MAX_PROGRESS) progress = s; }

    const res = await DB.prepare('INSERT INTO users (username, name, cls, salt, hash, created, progress, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(username, name, cls, salt, hash, new Date().toISOString(), progress, new Date().toISOString()).run();
    await DB.prepare('INSERT INTO ipreg (ip, day, n) VALUES (?, ?, 1) ON CONFLICT(ip, day) DO UPDATE SET n = n + 1').bind(ip, today()).run();
    const uid = res.meta.last_row_id; const token = await newSession(DB, uid);
    const u = await DB.prepare('SELECT * FROM users WHERE id = ?').bind(uid).first();
    return json({ token, user: pub(u), progress: JSON.parse(u.progress || '{}') });
  }

  if (m === 'POST' && path === 'login') {
    const username = normUser(body.username), pw = String(body.password || '');
    const u = await DB.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
    if (!u) return err('Sai tên đăng nhập hoặc mật khẩu.', 401);
    if (u.locked_until > Date.now()) return err('Bạn nhập sai nhiều lần quá. Đợi 10 phút rồi thử lại, hoặc nhờ cô đặt lại mật khẩu.', 429);
    const ok = sameStr(await hashPw(pw, u.salt), u.hash);
    if (!ok) {
      const f = u.fails + 1;
      await DB.prepare('UPDATE users SET fails = ?, locked_until = ? WHERE id = ?').bind(f >= 8 ? 0 : f, f >= 8 ? Date.now() + 600e3 : 0, u.id).run();
      return err('Sai tên đăng nhập hoặc mật khẩu.', 401);
    }
    await DB.prepare('UPDATE users SET fails = 0, locked_until = 0 WHERE id = ?').bind(u.id).run();
    await DB.prepare('DELETE FROM sessions WHERE expires < ?').bind(Date.now()).run();
    const token = await newSession(DB, u.id);
    return json({ token, user: pub(u), progress: JSON.parse(u.progress || '{}') });
  }

  if (m === 'GET' && path === 'top') {
    const rows = (await DB.prepare('SELECT username, name, cls, streak, best, last_day FROM users WHERE last_day >= ? ORDER BY streak DESC, best DESC LIMIT 10').bind(today(-1)).all()).results || [];
    const pairs = (await DB.prepare(`SELECT ua.name AS n1, ub.name AS n2, f.pstreak, f.plast FROM friends f JOIN users ua ON ua.id = f.a JOIN users ub ON ub.id = f.b WHERE f.status = 'ok' AND f.plast >= ? ORDER BY f.pstreak DESC LIMIT 5`).bind(today(-1)).all()).results || [];
    return json({ top: rows.map((r) => ({ name: r.name, cls: r.cls, streak: alive(r.last_day, r.streak) })).filter((r) => r.streak > 0), pairs: pairs.map((p) => ({ names: [p.n1, p.n2], streak: alive(p.plast, p.pstreak) })).filter((p) => p.streak > 0) });
  }

  /* ---- Mầm AI: ai cũng hỏi được, không cần đăng nhập, không lưu danh tính ---- */
  if (m === 'GET' && path === 'mam/status') return json({ ai: providers(env).length > 0 });
  if (m === 'POST' && path === 'mam') return mamAsk(DB, env, request, body);

  /* ---- Trang quản lý của cô (cần ADMIN_KEY) ---- */
  if (path.startsWith('admin/')) {

    const key = request.headers.get('x-admin-key') || '';
    if (!env.ADMIN_KEY || key.length < 8 || !sameStr(key, env.ADMIN_KEY)) return err('Sai mã quản lý.', 403);
    if (m === 'GET' && path === 'admin/users') {
      const rows = (await DB.prepare('SELECT username, name, cls, created, streak, best, last_day FROM users ORDER BY created DESC LIMIT 500').all()).results || [];
      return json({ users: rows.map((r) => ({ ...r, streak: alive(r.last_day, r.streak) })) });
    }
    if (m === 'GET' && path === 'admin/mam-stats') {
      const days = Math.min(365, Math.max(1, parseInt(url.searchParams.get('days') || '30', 10) || 30));
      return json(Object.assign(await mamStats(DB, days), { aiOn: providers(env).length > 0 }));
    }
    if (m === 'POST' && path === 'admin/mam-clear') { await DB.prepare('DELETE FROM mam_log').run(); return json({ ok: true }); }
    if (m === 'POST' && path === 'admin/reset') {
      const u = await DB.prepare('SELECT id FROM users WHERE username = ?').bind(normUser(body.username)).first(); if (!u) return err('Không có tài khoản này.', 404);
      const pw = String(body.password || ''); if (pw.length < 6 || pw.length > 64) return err('Mật khẩu mới dài từ 6 đến 64 kí tự.');
      const salt = rand(16); await DB.batch([DB.prepare('UPDATE users SET salt = ?, hash = ?, fails = 0, locked_until = 0 WHERE id = ?').bind(salt, await hashPw(pw, salt), u.id), DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(u.id)]);
      return json({ ok: true });
    }
    if (m === 'POST' && path === 'admin/rename') {
      const u = await DB.prepare('SELECT id FROM users WHERE username = ?').bind(normUser(body.username)).first(); if (!u) return err('Không có tài khoản này.', 404);
      const name = clean(body.name, 30); if (!name) return err('Tên trống.');
      await DB.prepare('UPDATE users SET name = ? WHERE id = ?').bind(name, u.id).run(); return json({ ok: true });
    }
    if (m === 'POST' && path === 'admin/delete') {
      const u = await DB.prepare('SELECT id FROM users WHERE username = ?').bind(normUser(body.username)).first(); if (!u) return err('Không có tài khoản này.', 404);
      await DB.batch([DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(u.id), DB.prepare('DELETE FROM activity WHERE user_id = ?').bind(u.id), DB.prepare('DELETE FROM friends WHERE a = ? OR b = ?').bind(u.id, u.id), DB.prepare('DELETE FROM users WHERE id = ?').bind(u.id)]);
      return json({ ok: true });
    }
    return err('Không có chức năng này.', 404);
  }

  /* ---- Từ đây cần đăng nhập ---- */
  let u = await auth(DB, request);
  if (!u) return err('Phiên đăng nhập đã hết, bạn đăng nhập lại nhé.', 401);

  if (m === 'GET' && path === 'me') return json({ user: pub(u), progress: JSON.parse(u.progress || '{}') });
  if (m === 'POST' && path === 'logout') { await DB.prepare('DELETE FROM sessions WHERE token = ?').bind(u.token).run(); return json({ ok: true }); }
  if (m === 'PUT' && path === 'progress') {

    const s = JSON.stringify(body.progress || {}); if (s.length > MAX_PROGRESS) return err('Dữ liệu tiến độ quá lớn.', 413);
    await DB.prepare('UPDATE users SET progress = ?, updated = ? WHERE id = ?').bind(s, new Date().toISOString(), u.id).run();
    return json({ ok: true });
  }
  if (m === 'POST' && path === 'active') { u = await markActive(DB, u); return json({ user: pub(u), ...(await friendList(DB, u)) }); }
  if (m === 'GET' && path === 'friends') return json({ user: pub(u), ...(await friendList(DB, u)) });
  if (m === 'GET' && path === 'friends/search') {
    const q = fold(clean(url.searchParams.get('q'), 40)).replace(/^@/, '');
    const rows = (await DB.prepare('SELECT id, username, name, cls, streak, last_day FROM users WHERE id != ? ORDER BY last_day DESC, id DESC LIMIT 3000').bind(u.id).all()).results || [];
    const rel = new Map();
    ((await DB.prepare('SELECT a, b, status FROM friends WHERE a = ?1 OR b = ?1').bind(u.id).all()).results || []).forEach((f) => { const o = f.a === u.id ? f.b : f.a; rel.set(o, f.status === 'ok' ? 'friend' : (f.a === u.id ? 'sent' : 'incoming')); });
    const myCls = fold(u.cls).replace(/\s/g, '');
    let hits, hint;
    if (q) {
      const qc = q.replace(/\s/g, '');
      const score = (r) => { const nm = fold(r.name), cl = fold(r.cls).replace(/\s/g, ''); if (r.username === q) return 0; if (nm === q) return 1; if (nm.split(' ').includes(q) || nm.endsWith(' ' + q)) return 2; if (cl && cl === qc) return 3; if (nm.includes(q)) return 4; if (r.username.includes(q)) return 5; if (qc.length >= 2 && cl.includes(qc)) return 6; return 99; };
      hits = rows.map((r) => [score(r), r]).filter(([s]) => s < 99).sort((a, b) => a[0] - b[0]).map(([, r]) => r);
      hint = hits.length ? '' : 'Không tìm thấy ai. Thử gõ tên ngắn hơn (VD: “Huệ”), lớp (VD: “10A3”) hoặc tên đăng nhập.';
    } else {
      const same = myCls ? rows.filter((r) => fold(r.cls).replace(/\s/g, '') === myCls) : [];
      hits = same.concat(rows.filter((r) => !same.includes(r)));
      hint = same.length ? `Gợi ý: các bạn lớp ${u.cls} và các bạn vừa học gần đây` : 'Gợi ý: các bạn vừa học gần đây';
    }
    return json({ hint, users: hits.slice(0, 15).map((r) => ({ username: r.username, name: r.name, cls: r.cls, streak: alive(r.last_day, r.streak), rel: rel.get(r.id) || 'none' })) });
  }
  if (m === 'POST' && path === 'friends/add') {
    const other = await DB.prepare('SELECT * FROM users WHERE username = ?').bind(normUser(body.username)).first();
    if (!other) return err('Không tìm thấy bạn có tên đăng nhập này.', 404);
    if (other.id === u.id) return err('Không tự kết bạn với chính mình được đâu 😄');
    const ex = await DB.prepare('SELECT * FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)').bind(u.id, other.id, other.id, u.id).first();
    if (ex && ex.status === 'ok') return err('Hai bạn đã là bạn chuỗi rồi!');
    if (ex && ex.a === other.id) { await DB.prepare("UPDATE friends SET status = 'ok' WHERE a = ? AND b = ?").bind(other.id, u.id).run(); return json({ accepted: true, ...(await friendList(DB, u)) }); }
    if (ex) return err('Bạn đã gửi lời mời rồi, chờ bạn ấy đồng ý nhé.');
    const n = await DB.prepare("SELECT COUNT(*) AS n FROM friends WHERE (a = ?1 OR b = ?1)").bind(u.id).first();
    if (n && n.n >= MAX_FRIENDS) return err(`Mỗi bạn kết tối đa ${MAX_FRIENDS} bạn chuỗi thôi nhé.`);
    await DB.prepare("INSERT INTO friends (a, b, status, created) VALUES (?, ?, 'pending', ?)").bind(u.id, other.id, new Date().toISOString()).run();
    return json({ sent: true, ...(await friendList(DB, u)) });
  }
  if (m === 'POST' && (path === 'friends/accept' || path === 'friends/remove')) {
    const other = await DB.prepare('SELECT id FROM users WHERE username = ?').bind(normUser(body.username)).first(); if (!other) return err('Không tìm thấy bạn này.', 404);
    if (path === 'friends/accept') await DB.prepare("UPDATE friends SET status = 'ok' WHERE a = ? AND b = ?").bind(other.id, u.id).run();
    else await DB.prepare('DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)').bind(u.id, other.id, other.id, u.id).run();
    return json(await friendList(DB, u));
  }
  return err('Không có chức năng này.', 404);
}

export async function onRequest({ request, env }) {
  try { return await route(request, env); }
  catch (e) { return err('Máy chủ gặp lỗi, bạn thử lại sau nhé.', 500); }
}
