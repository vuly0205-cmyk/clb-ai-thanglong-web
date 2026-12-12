/* Kiểm tra kết nối AI của Mầm: chỉ trả về mã trạng thái, không lộ khóa */
export async function onRequestGet({ env }) {
  const out = { gemini_key: !!env.GEMINI_API_KEY, gemini_model: env.GEMINI_MODEL || '(mặc định gemini-2.5-flash)', anthropic_key: !!env.ANTHROPIC_API_KEY, workers_ai: !!(env.AI && env.AI.run), tests: {} };
  if (env.GEMINI_API_KEY) {
    const models = [env.GEMINI_MODEL || 'gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash-lite', 'gemini-flash-lite-latest'];
    for (const m of models) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Trả lời một chữ: ok' }] }], generationConfig: { maxOutputTokens: 20 } }) });
        let msg = ''; if (!r.ok) { try { const j = await r.json(); msg = ((j.error && (j.error.status + ' ' + j.error.message)) || '').slice(0, 220); } catch (_) {} }
        out.tests[m] = r.status + (msg ? ' ' + msg : '');
      } catch (e) { out.tests[m] = 'lỗi mạng ' + String(e).slice(0, 80); }
    }
  }
  if (env.AI && env.AI.run) { try { const d = await env.AI.run(env.AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: 'ok' }], max_tokens: 5 }); out.tests.workers_ai = d ? 'ok' : 'rỗng'; } catch (e) { out.tests.workers_ai = String(e).slice(0, 160); } }
  return new Response(JSON.stringify(out, null, 1), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
