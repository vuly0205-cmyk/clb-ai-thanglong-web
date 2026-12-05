/* Trang chủ "/": chèn v9.js (Mầm AI, tìm bạn chuỗi đôi, thống kê ẩn danh) và đổi tên hiển thị "Thăng Long" → "Trường T" */
const PAIRS = [['CLB AI Thăng Long – Trường THCS&amp;THPT Thăng Long', 'CLB AI Trường T'], ['Trường THCS&amp;THPT Thăng Long', 'Trường T'], ['Trường THCS&THPT Thăng Long', 'Trường T'], ['THĂNG LONG', 'TRƯỜNG T'], ['Thăng Long', 'Trường T']];
export async function onRequestGet({ next }) {
  const res = await next();
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.includes('text/html')) return res;
  let html = await res.text();
  PAIRS.forEach(([a, b]) => { html = html.split(a).join(b); });
  if (!html.includes('v9.js')) html = html.replace('<script src="articles.js"></script>', '<script src="articles.js"></script>\n<script src="v9.js?v=1"></script>');
  const headers = new Headers(res.headers); headers.delete('content-length'); headers.set('cache-control', 'no-cache');
  return new Response(html, { status: res.status, headers });
}
