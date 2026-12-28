/* Trang chủ "/": v23 (kho câu hỏi mới nạp cùng app.js, Sân chơi dạng thẻ, logo Mầm Giáng sinh) + chèn v9.js + v10.js + v11.js + v12.js (chuông thông báo) + assets/v13.js (Ngôi nhà Mầm) + assets/v14–v17.js (Mầm lì có giọng ở mọi nơi; tờ rơi 5 bước NotebookLM & 5 chặng có làm thử, ví dụ theo môn – lớp; đọc to & ghi âm tiếng Anh; danh sách ký cam kết; Photobooth CLB AI; v18 nhạc nền 8-bit riêng cho từng trò chơi; v19 trả lời xong tự chuyển câu; giọng thu âm của Mầm lì ở assets/voice/m001.mp3…; v20 thẻ kiểu sổ tay, hoa lượn sóng, trang trí theo mùa; v21 Anh ngữ: học thêm từ & thì của ngày), đổi tên hiển thị "Thăng Long" → "Trường T", và đếm lượt truy cập (ẩn danh) */
const PAIRS = [['Kiên trì 5, 10, 15 ngày để nhận quà! 🎁', '<b>7 ngày</b> nhận giấy khen 🏅 · <b>10 ngày</b> được tuyên dương trước CLB 📣 · <b>15 ngày</b> nhận phần thưởng lớn 🏆'], ['CLB AI Thăng Long – Trường THCS&amp;THPT Thăng Long', 'CLB AI Trường T'], ['Trường THCS&amp;THPT Thăng Long', 'Trường T'], ['Trường THCS&THPT Thăng Long', 'Trường T'], ['THĂNG LONG', 'TRƯỜNG T'], ['Thăng Long', 'Trường T']];
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
async function countVisit(env, request) {
  const DB = env.DB; if (!DB) return;
  const ua = request.headers.get('user-agent') || '';
  if (!ua || /bot|crawl|spider|slurp|preview|facebookexternalhit|zalo|headless|lighthouse/i.test(ua)) return;
  const d = today(); const ip = request.headers.get('cf-connecting-ip') || 'x';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + '|' + ua + '|' + d + '|visit'));
  const k = [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('') + d;
  await DB.batch([
    DB.prepare('CREATE TABLE IF NOT EXISTS visits (day TEXT PRIMARY KEY, views INTEGER DEFAULT 0, uniq INTEGER DEFAULT 0)'),
    DB.prepare('CREATE TABLE IF NOT EXISTS visit_seen (k TEXT PRIMARY KEY)'),
  ]);
  const r = await DB.prepare('INSERT OR IGNORE INTO visit_seen (k) VALUES (?)').bind(k).run();
  const isNew = r && r.meta && r.meta.changes > 0 ? 1 : 0;
  await DB.prepare('INSERT INTO visits (day, views, uniq) VALUES (?, 1, ?) ON CONFLICT(day) DO UPDATE SET views = views + 1, uniq = uniq + ?').bind(d, isNew, isNew).run();
  if (Math.random() < 0.02) await DB.prepare('DELETE FROM visit_seen WHERE substr(k, 25) < ?').bind(new Date(Date.now() + 7 * 3600e3 - 2 * 86400e3).toISOString().slice(0, 10)).run();
}
export async function onRequestGet({ request, env, next, waitUntil }) {
  const res = await next();
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.includes('text/html')) return res;
  try { waitUntil(countVisit(env, request).catch(() => {})); } catch (_) {}
  let html = await res.text();
  PAIRS.forEach(([a, b]) => { html = html.split(a).join(b); });
  if (!html.includes('v9.js')) html = html.replace('<script src="articles.js"></script>', '<script src="articles.js"></script>\n<script src="v9.js?v=2"></script>\n<script src="v10.js?v=1"></script>\n<script src="v11.js?v=1"></script>\n<script src="v12.js?v=1"></script>\n<script src="assets/v13.js?v=2"></script>');
  html = html.replace('<script src="app.js"></script>', '<script src="assets/v23-bank.js?v=1"></script>\n<script src="assets/v23-app.js?v=1"></script>\n<script src="assets/v14.js?v=11"></script>\n<script src="assets/v15.js?v=2"></script>\n<script src="assets/v16.js?v=4"></script>\n<script src="assets/v17.js?v=2"></script>\n<script src="assets/v18.js?v=5"></script>\n<script src="assets/v19.js?v=2"></script>\n<script src="assets/v20.js?v=3"></script>\n<script src="assets/v21.js?v=2"></script>\n<script src="assets/v22.js?v=2"></script>\n<script src="assets/v23.js?v=4"></script>');
  const headers = new Headers(res.headers); headers.delete('content-length'); headers.set('cache-control', 'no-cache');
  return new Response(html, { status: res.status, headers });
}
