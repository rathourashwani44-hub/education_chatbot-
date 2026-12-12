// End-to-end smoke test: starts the real API server against a test database and a mock Gemini.
// Run with:  npm test   (set TEST_MONGO_URI to point at a throwaway database; it gets wiped)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import mongoose from 'mongoose';

const here = path.dirname(fileURLToPath(import.meta.url));
const API_PORT = 5077;
const MOCK_PORT = 5078;
const API = `http://localhost:${API_PORT}`;
const MONGO = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/educhat_test';
const CLIENT = 'education-chatbot-ruddy.vercel.app'; // deliberately WITHOUT https:// (as in the real .env)

let server;
let mock;
const geminiRequests = [];

function startMockGemini() {
  return new Promise((resolve) => {
    mock = http.createServer((req, res) => {
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        const json = JSON.parse(body || '{}');
        geminiRequests.push(json);
        const last = json.contents.at(-1).parts.find((p) => p.text)?.text ?? '(image)';
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ candidates: [{ content: { parts: [{ text: `Answer to: ${last}` }] } }] }));
      });
    });
    mock.listen(MOCK_PORT, resolve);
  });
}

function startApi() {
  return new Promise((resolve, reject) => {
    server = spawn(process.execPath, ['src/index.js'], {
      cwd: path.resolve(here, '..'),
      env: {
        PATH: process.env.PATH,
        NODE_ENV: 'production', // mimic Render: cross-site cookies must be SameSite=None; Secure
        PORT: String(API_PORT),
        MONGO_URI: MONGO,
        CLIENT_URL: CLIENT,
        SERVER_URL: API,
        JWT_SECRET: 'test-secret-test-secret-test-secret',
        GEMINI_API_KEY: 'test-key',
        GEMINI_BASE_URL: `http://localhost:${MOCK_PORT}`,
        GEMINI_MODEL: 'mock-model',
        GEMINI_FALLBACK_MODELS: '',
        STRIPE_SECRET_KEY: '',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    server.stdout.on('data', (d) => {
      out += d;
      if (out.includes('API running')) resolve();
    });
    server.stderr.on('data', (d) => (out += d));
    server.on('exit', (code) => reject(new Error(`server exited ${code}: ${out}`)));
  });
}

async function call(method, url, { body, cookie, origin } = {}) {
  const res = await fetch(`${API}${url}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(cookie ? { cookie } : {}),
      ...(origin ? { origin } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = {};
  try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: res.status, json, headers: res.headers };
}

const cookieFrom = (res) => res.headers.get('set-cookie')?.split(';')[0];

let student; // { cookie, id }
let other;

before(async () => {
  await mongoose.connect(MONGO);
  await mongoose.connection.dropDatabase(); // test database only
  await mongoose.disconnect();
  await startMockGemini();
  await startApi();

  const a = await call('POST', '/api/auth/register', { body: { name: 'Asha Student', email: 'asha@test.dev', password: 'password123' } });
  student = { cookie: cookieFrom(a), id: a.json.user.id };
  const b = await call('POST', '/api/auth/register', { body: { name: 'Other Student', email: 'other@test.dev', password: 'password123' } });
  other = { cookie: cookieFrom(b), id: b.json.user.id };
});

after(async () => {
  server?.kill();
  mock?.close();
});

test('auth: register sets a cross-site cookie that the browser will send from Vercel to Render', async () => {
  const res = await call('POST', '/api/auth/register', { body: { name: 'Cookie Check', email: 'cookie@test.dev', password: 'password123' } });
  assert.equal(res.status, 201);
  const setCookie = res.headers.get('set-cookie');
  assert.match(setCookie, /SameSite=None/i);
  assert.match(setCookie, /Secure/i);
});

test('auth: /me works with the cookie (session survives reloads)', async () => {
  const res = await call('GET', '/api/auth/me', { cookie: student.cookie });
  assert.equal(res.status, 200);
  assert.equal(res.json.user.email, 'asha@test.dev');
});

test('auth: signed-out /me is a clean 401, wrong password is 401 with a message', async () => {
  assert.equal((await call('GET', '/api/auth/me')).status, 401);
  const bad = await call('POST', '/api/auth/login', { body: { email: 'asha@test.dev', password: 'wrong-password' } });
  assert.equal(bad.status, 401);
  assert.equal(bad.json.message, 'Email or password is incorrect.');
});

test('OAuth: redirects to an absolute https URL even though CLIENT_URL has no scheme', async () => {
  const res = await fetch(`${API}/api/auth/google`, { redirect: 'manual' });
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), `https://${CLIENT}/signin?error=google_not_configured`);
});

test('CORS: the Vercel site is allowed, unknown sites are not', async () => {
  const ok = await call('GET', '/api/health', { origin: `https://${CLIENT}` });
  assert.equal(ok.headers.get('access-control-allow-origin'), `https://${CLIENT}`);
  const bad = await call('GET', '/api/health', { origin: 'https://evil.example' });
  assert.equal(bad.headers.get('access-control-allow-origin'), null);
});

test('chat: a new conversation is answered and saved', async () => {
  const res = await call('POST', '/api/chat', { cookie: student.cookie, body: { text: 'What is a derivative?' } });
  assert.equal(res.status, 200);
  assert.match(res.json.botMessage.text, /Answer to: What is a derivative\?/);
  assert.equal(res.json.conversation.title, 'What is a derivative?');
  assert.ok(res.json.conversation.id);
  student.conv = res.json.conversation.id;
});

test('chat: follow-up sends earlier turns to the AI so context is kept', async () => {
  geminiRequests.length = 0;
  const res = await call('POST', '/api/chat', { cookie: student.cookie, body: { conversationId: student.conv, text: 'Give me an example' } });
  assert.equal(res.status, 200);
  const sent = geminiRequests.at(-1).contents;
  assert.equal(sent.length, 3, 'previous question + previous answer + new question');
  assert.equal(sent[0].parts[0].text, 'What is a derivative?');
  assert.equal(sent[1].role, 'model');
});

test('history: conversation list and messages are available later (permanent storage)', async () => {
  const list = await call('GET', '/api/chat/conversations', { cookie: student.cookie });
  assert.equal(list.status, 200);
  assert.equal(list.json.conversations.length, 1);
  assert.equal(list.json.conversations[0].id, student.conv);

  const msgs = await call('GET', `/api/chat/conversations/${student.conv}/messages`, { cookie: student.cookie });
  assert.equal(msgs.status, 200);
  assert.deepEqual(msgs.json.messages.map((m) => m.role), ['user', 'bot', 'user', 'bot']);
  assert.equal(msgs.json.messages[0].text, 'What is a derivative?');
});

test('chat: a picture of ~20 KB is accepted (used to fail with a 500)', async () => {
  const data = Buffer.alloc(20_000, 7).toString('base64');
  const res = await call('POST', '/api/chat', { cookie: student.cookie, body: { conversationId: student.conv, text: 'Solve this', file: { mime_type: 'image/jpeg', data } } });
  assert.equal(res.status, 200);
  assert.ok(res.json.userMessage.image.startsWith('data:image/jpeg;base64,'));
});

test('chat: oversized payloads get 413 with a helpful message, not a 500', async () => {
  const data = 'A'.repeat(9_000_000);
  const res = await call('POST', '/api/chat', { cookie: student.cookie, body: { file: { mime_type: 'image/png', data } } });
  assert.equal(res.status, 413);
  assert.match(res.json.message, /too large/i);
});

test('chat: invalid JSON and empty message return 400', async () => {
  const bad = await fetch(`${API}/api/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json', cookie: student.cookie }, body: '{bad' });
  assert.equal(bad.status, 400);
  const empty = await call('POST', '/api/chat', { cookie: student.cookie, body: { text: '   ' } });
  assert.equal(empty.status, 400);
});

test('privacy: another student cannot read or delete this conversation', async () => {
  const read = await call('GET', `/api/chat/conversations/${student.conv}/messages`, { cookie: other.cookie });
  assert.equal(read.status, 404);
  const list = await call('GET', '/api/chat/conversations', { cookie: other.cookie });
  assert.equal(list.json.conversations.length, 0);
  const del = await call('DELETE', `/api/chat/conversations/${student.conv}`, { cookie: other.cookie });
  assert.equal(del.status, 404);
});

test('chat: signed-out users are refused', async () => {
  assert.equal((await call('GET', '/api/chat/conversations')).status, 401);
});

test('chat: deleting one conversation removes its messages', async () => {
  const second = await call('POST', '/api/chat', { cookie: student.cookie, body: { text: 'Second topic' } });
  const id = second.json.conversation.id;
  const del = await call('DELETE', `/api/chat/conversations/${id}`, { cookie: student.cookie });
  assert.equal(del.status, 200);
  const msgs = await call('GET', `/api/chat/conversations/${id}/messages`, { cookie: student.cookie });
  assert.equal(msgs.status, 404);
});

test('premium: free users are sent to pricing, premium users get the learning data', async () => {
  const free = await call('GET', '/api/learning/dashboard', { cookie: student.cookie });
  assert.equal(free.status, 402);
  assert.equal(free.json.code, 'premium_required');

  await mongoose.connect(MONGO);
  await mongoose.connection.collection('users').updateOne(
    { _id: new mongoose.Types.ObjectId(student.id) },
    { $set: { plan: 'premium', subscriptionStatus: 'active', courseLimit: 10 } }
  );
  await mongoose.disconnect();

  const paid = await call('GET', '/api/learning/dashboard', { cookie: student.cookie });
  assert.equal(paid.status, 200);
  assert.equal(paid.json.user.isPremium, true);
});

test('payments: checkout explains when Stripe is not configured (no silent 500)', async () => {
  const res = await call('POST', '/api/payment/create-checkout-session', { cookie: student.cookie, body: { plan: 'premium' } });
  assert.equal(res.status, 503);
  assert.match(res.json.message, /not configured/i);
});

test('chat: history survives a brand-new server session (data is in MongoDB, not memory)', async () => {
  server.kill();
  await new Promise((r) => setTimeout(r, 500));
  await startApi();
  const list = await call('GET', '/api/chat/conversations', { cookie: student.cookie });
  assert.equal(list.status, 200);
  assert.ok(list.json.conversations.some((c) => c.id === student.conv));
});

test('clear all: wipes only the signed-in student history', async () => {
  const res = await call('DELETE', '/api/chat/conversations', { cookie: student.cookie });
  assert.equal(res.status, 200);
  const mine = await call('GET', '/api/chat/conversations', { cookie: student.cookie });
  assert.equal(mine.json.conversations.length, 0);
});
