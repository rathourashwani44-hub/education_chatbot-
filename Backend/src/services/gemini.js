// Talks to Google Gemini. The API key stays on the server.
const RETRYABLE = new Set([429, 500, 502, 503, 504]);
const ATTEMPTS_PER_MODEL = 3;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SYSTEM_PROMPT =
  'You are EduChat, a patient and encouraging study companion for students. ' +
  'Explain ideas step by step with short examples, keep answers focused, and reply in the same language the student uses.';

/** Models to try in order: the main one first, then the fallbacks from the environment. */
export function modelOrder() {
  const { GEMINI_MODEL = 'gemini-flash-latest', GEMINI_FALLBACK_MODELS = 'gemini-3.5-flash-lite' } = process.env;
  const list = [GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS.split(',')].map((m) => m.trim()).filter(Boolean);
  return [...new Set(list)];
}

async function callGemini(model, contents, apiKey) {
  const base = process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com'; // override only for tests
  const r = await fetch(`${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({ system_instruction: { parts: [{ text: SYSTEM_PROMPT }] }, contents }),
    signal: AbortSignal.timeout(30_000),
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

/**
 * @param {Array<{role: 'user'|'model', parts: object[]}>} contents  full conversation, oldest first
 * @returns {Promise<{text: string} | {error: {status: number, message: string}}>}
 */
export async function generateReply(contents) {
  const apiKey = process.env.GEMINI_API_KEY;
  let last = { status: 503, message: 'The AI service is busy. Please try again.' };

  for (const model of modelOrder()) {
    for (let attempt = 0; attempt < ATTEMPTS_PER_MODEL; attempt++) {
      try {
        const res = await callGemini(model, contents, apiKey);
        if (res.ok) {
          const text = res.data.candidates?.[0]?.content?.parts?.map((p) => p.text).filter(Boolean).join('\n');
          return { text: text || 'Sorry, I could not come up with an answer. Could you rephrase the question?' };
        }
        console.error(`Gemini error [${model}]:`, res.status, res.data.error?.message);
        last = { status: res.status, message: res.data.error?.message };
        if (res.status === 401 || res.status === 403) return { error: last };
        if (!RETRYABLE.has(res.status)) break;
      } catch (err) {
        console.error(`Gemini request failed [${model}]:`, err.cause?.code || err.message);
        last = { status: 504, message: 'The AI service did not respond. Please try again.' };
      }
      if (attempt < ATTEMPTS_PER_MODEL - 1) await sleep(1000 * 2 ** attempt);
    }
  }
  return { error: last };
}
