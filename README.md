# EduChat

React (Vite) frontend in `Frontend/`, Express + MongoDB API in `Backend/`.

## Local development

```bash
cd Backend  && cp .env.example .env && npm install && npm run dev   # API on :5000
cd Frontend && cp .env.example .env && npm install && npm run dev   # site on :5173
```

Fill in `Backend/.env` (Mongo, JWT secret, Gemini key; OAuth and Stripe are optional locally).

## Tests

```bash
cd Backend && TEST_MONGO_URI=mongodb://127.0.0.1:27017/educhat_test npm test
```

The test starts the real API against a throwaway database (it is wiped first) and a mock Gemini server.
It covers sign-in cookies, OAuth redirects, CORS, chat history (save, reload, follow-up context,
privacy between students, delete), image uploads, premium gating and checkout errors.

## Deployment checklist

**Render (API)**
- `NODE_ENV=production`
- `CLIENT_URL=https://<your-vercel-site>.vercel.app`
- `SERVER_URL=https://<your-render-service>.onrender.com`
- Mongo, `JWT_SECRET`, `GEMINI_API_KEY`, Stripe and OAuth variables.

**Vercel (site)**
- `VITE_API_URL=https://<your-render-service>.onrender.com`
- `Frontend/vercel.json` rewrites all routes to `index.html`, so `/signin`, `/auth/callback` and `/payment/success` work on refresh.

**Google Cloud Console**: Authorized redirect URI
`https://<your-render-service>.onrender.com/api/auth/google/callback`
(If the consent screen is in "Testing", add your account as a test user.)

**GitHub / Facebook**: same pattern, `/api/auth/github/callback` and `/api/auth/facebook/callback`.

**Stripe**: webhook endpoint `https://<your-render-service>.onrender.com/api/payment/webhook`,
events `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`.

Never commit `.env` files. Rotate any key that has been shared.
