/* Thống kê lượt truy cập cho trang quản lý của cô (cần ADMIN_KEY). Chỉ có số đếm theo ngày, không lưu ai truy cập. */
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, OPTIONS', 'access-control-allow-headers': 'content-type, x-admin-key' };
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, CORS) });
const day = (shift) => new Date(Date.now() + 7 * 3600e3 + shift * 86400e3).toISOString().slice(0, 10);
function same(a, b) { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; }
export async function onRequestOptions() { return new Response(null, { status: 204, headers: CORS }); }
export async function onRequestGet({ request, env }) {
  const key = request.headers.get('x-admin-key') || '';
  if (!env.ADMIN_KEY || key.length < 8 || !same(key, env.ADMIN_KEY)) return json({ error: 'Sai mã quản lý.' }, 403);
  const DB = env.DB; if (!DB) return json({ error: 'Chưa gắn cơ sở dữ liệu.' }, 503);
  try {
    await DB.prepare('CREATE TABLE IF NOT EXISTS visits (day TEXT PRIMARY KEY, views INTEGER DEFAULT 0, uniq INTEGER DEFAULT 0)').run();
    const days = Math.min(365, Math.max(1, parseInt(new URL(request.url).searchParams.get('days') || '30', 10) || 30));
    const byDay = (await DB.prepare('SELECT day, views, uniq FROM visits WHERE day >= ? ORDER BY day').bind(day(-(days - 1))).all()).results || [];
    const all = await DB.prepare('SELECT COALESCE(SUM(views),0) AS views, COALESCE(SUM(uniq),0) AS uniq, MIN(day) AS since FROM visits').first();
    const t = byDay.find((r) => r.day === day(0)) || { views: 0, uniq: 0 };
    const y = (await DB.prepare('SELECT views, uniq FROM visits WHERE day = ?').bind(day(-1)).first()) || { views: 0, uniq: 0 };
    const sum = (f) => byDay.reduce((s, r) => s + (r[f] || 0), 0);
    return json({ days, today: t, yesterday: y, period: { views: sum('views'), uniq: sum('uniq') }, all, byDay });
  } catch (e) { return json({ error: 'Máy chủ gặp lỗi, cô thử lại sau nhé.' }, 500); }
}
