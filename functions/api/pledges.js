/* Ký cam kết 5 điều – danh sách công khai các bạn đã ký (chỉ “Họ tên – lớp” học sinh tự ghi).
   GET  /api/pledges            → danh sách
   POST /api/pledges {name}     → ký (không cần đăng nhập, giới hạn số lần mỗi máy mỗi ngày)
   POST /api/pledges {del: id}  → cô xoá 1 tên (cần mã quản lý) */
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type, x-admin-key' };
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, CORS) });
const err = (m, s = 400) => json({ error: m }, s);
const day = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const fold = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
const BAD = /\b(dit|djt|dm|dmm|dcm|dkm|vcl|vkl|vl|cc|clm|cl|lon|cac|buoi|duma|du ma|fuck|shit|bitch|oc cho|cho chet|ngu)\b/;
const PER_IP_DAY = 40;
function same(a, b) { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; }
async function setup(DB) {
  await DB.batch([
    DB.prepare('CREATE TABLE IF NOT EXISTS pledges (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, k TEXT UNIQUE NOT NULL, day TEXT NOT NULL, created TEXT NOT NULL)'),
    DB.prepare('CREATE TABLE IF NOT EXISTS pledge_ip (k TEXT PRIMARY KEY, n INTEGER DEFAULT 0)'),
  ]);
}
export async function onRequestOptions() { return new Response(null, { status: 204, headers: CORS }); }
export async function onRequestGet({ env }) {
  const DB = env.DB; if (!DB) return err('Chưa gắn cơ sở dữ liệu.', 503);
  try { await setup(DB); const rows = (await DB.prepare('SELECT id, name, day FROM pledges ORDER BY id ASC LIMIT 1000').all()).results || []; return json({ n: rows.length, list: rows }); }
  catch (e) { return err('Máy chủ gặp lỗi, thử lại sau nhé.', 500); }
}
export async function onRequestPost({ request, env }) {
  const DB = env.DB; if (!DB) return err('Chưa gắn cơ sở dữ liệu.', 503);
  let body = {}; try { const t = await request.text(); if (t.length > 2000) return err('Dữ liệu quá lớn.', 413); body = t ? JSON.parse(t) : {}; } catch (_) { return err('Dữ liệu gửi lên không đúng.'); }
  try {
    await setup(DB);
    if (body.del) {
      const key = request.headers.get('x-admin-key') || '';
      if (!env.ADMIN_KEY || key.length < 8 || !same(key, env.ADMIN_KEY)) return err('Sai mã quản lý.', 403);
      await DB.prepare('DELETE FROM pledges WHERE id = ?').bind(Number(body.del) || 0).run(); return json({ ok: true });
    }
    const name = clean(body.name, 40); const k = fold(name);
    if (name.length < 3 || !/[a-z]/.test(k)) return err('Ghi họ tên – lớp nhé.');
    if (BAD.test(k)) return err('Tên chưa phù hợp, bạn ghi họ tên thật – lớp nhé.');
    const dup = await DB.prepare('SELECT id FROM pledges WHERE k = ?').bind(k).first();
    if (dup) return json({ ok: true, id: dup.id, dup: true });
    const ip = request.headers.get('cf-connecting-ip') || 'x';
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + '|pledge'));
    const ipk = [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('') + day();
    const r = await DB.prepare('SELECT n FROM pledge_ip WHERE k = ?').bind(ipk).first();
    if (r && r.n >= PER_IP_DAY) return err('Hôm nay máy này đã ký nhiều lần rồi, mai thử lại nhé.', 429);
    const res = await DB.prepare('INSERT INTO pledges (name, k, day, created) VALUES (?, ?, ?, ?)').bind(name, k, day(), new Date().toISOString()).run();
    await DB.prepare('INSERT INTO pledge_ip (k, n) VALUES (?, 1) ON CONFLICT(k) DO UPDATE SET n = n + 1').bind(ipk).run();
    return json({ ok: true, id: res.meta.last_row_id });
  } catch (e) { return err('Máy chủ gặp lỗi, thử lại sau nhé.', 500); }
}
