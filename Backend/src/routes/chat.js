import { Router } from 'express';
import express from 'express';
import rateLimit from 'express-rate-limit';
import requireAuth from '../middleware/requireAuth.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'You are sending messages too fast. Wait a moment and try again.' },
});

const ALLOWED_MIME = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

const RETRYABLE = new Set([429, 500, 502, 503, 504]);
const ATTEMPTS_PER_MODEL = 3;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callGemini(model, parts, apiKey) {
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents: [{ parts }] }),
      signal: AbortSignal.timeout(30_000),
    }
  );
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

async function generateWithRetry(models, parts, apiKey) {
  let last = { status: 503, message: 'The AI service is busy. Please try again.' };

  for (const model of models) {
    for (let attempt = 0; attempt < ATTEMPTS_PER_MODEL; attempt++) {
      try {
        const res = await callGemini(model, parts, apiKey);
        if (res.ok) return { data: res.data };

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

router.post('/', requireAuth, limiter, express.json({ limit: '10mb' }), async (req, res) => {
  const { GEMINI_API_KEY, GEMINI_MODEL = 'gemini-flash-latest', GEMINI_FALLBACK_MODELS = 'gemini-3.5-flash-lite' } = process.env;
  if (!GEMINI_API_KEY) return res.status(503).json({ message: 'AI chat is not configured on the server.' });

  const { text, file } = req.body ?? {};
  const hasText = typeof text === 'string' && text.trim().length > 0;
  const hasFile = file && typeof file.data === 'string' && ALLOWED_MIME.has(file.mime_type);
  if (!hasText && !hasFile) return res.status(400).json({ message: 'Send a message or an image.' });
  if (hasText && text.length > 8000) return res.status(400).json({ message: 'Message is too long.' });

  const parts = [];
  if (hasText) parts.push({ text });
  if (hasFile) parts.push({ inline_data: { mime_type: file.mime_type, data: file.data } });

  const models = [...new Set([GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS.split(',').map((m) => m.trim()).filter(Boolean)])];

  const result = await generateWithRetry(models, parts, GEMINI_API_KEY);

  if (result.error) {
    const { status, message } = result.error;
    const busy = status === 429 || status === 503;
    return res.status(busy ? 503 : status === 504 ? 504 : 502).json({
      message: busy
        ? 'The AI is very busy right now. Please wait a few seconds and try again.'
        : message || 'The AI service returned an error.',
    });
  }

  const reply = result.data?.candidates?.[0]?.content?.parts?.map((p) => p.text).filter(Boolean).join('\n');
  res.json({ text: reply || 'No response' });
});

export default router;
