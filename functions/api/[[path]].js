/* =====================================================================
   API tài khoản học sinh – CLB AI Thăng Long (Cloudflare Pages Functions + D1)
   Cần: D1 binding tên DB; biến bí mật ADMIN_KEY (cho trang quản lý của cô).
   ===================================================================== */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, name TEXT NOT NULL, cls TEXT DEFAULT '', salt TEXT NOT NULL, hash TEXT NOT NULL, created TEXT NOT NULL, progress TEXT DEFAULT '{}', updated TEXT DEFAULT '', streak INTEGER DEFAULT 0, best INTEGER DEFAULT 0, last_day TEXT DEFAULT '', fails INTEGER DEFAULT 0, locked_until INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS activity (user_id INTEGER NOT NULL, day TEXT NOT NULL, PRIMARY KEY (user_id, day))`,
  `CREATE TABLE IF NOT EXISTS friends (a INTEGER NOT NULL, b INTEGER NOT NULL, status TEXT NOT NULL, created TEXT NOT NULL, pstreak INTEGER DEFAULT 0, pbest INTEGER DEFAULT 0, plast TEXT DEFAULT '', PRIMARY KEY (a, b))`,
  `CREATE TABLE IF NOT EXISTS ipreg (ip TEXT NOT NULL, day TEXT NOT NULL, n INTEGER DEFAULT 0, PRIMARY KEY (ip, day))`,
];
const SESSION_DAYS = 180, MAX_FRIENDS = 20, MAX_PROGRESS = 60000, REG_PER_IP_DAY = 15;
let ready = false;

const today = (shift = 0) => new Date(Date.now() + 7 * 3600e3 + shift * 86400e3).toISOString().slice(0, 10);
const alive = (last, n) => (last === today() || last === today(-1) ? n : 0);
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const err = (msg, status = 400) => json({ error: msg }, status);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const normUser = (s) => String(s ?? '').trim().toLowerCase();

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

  /* ---- Trang quản lý của cô (cần ADMIN_KEY) ---- */
  if (path.startsWith('admin/')) {

    const key = request.headers.get('x-admin-key') || '';
    if (!env.ADMIN_KEY || key.length < 8 || !sameStr(key, env.ADMIN_KEY)) return err('Sai mã quản lý.', 403);
    if (m === 'GET' && path === 'admin/users') {
      const rows = (await DB.prepare('SELECT username, name, cls, created, streak, best, last_day FROM users ORDER BY created DESC LIMIT 500').all()).results || [];
      return json({ users: rows.map((r) => ({ ...r, streak: alive(r.last_day, r.streak) })) });
    }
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
