Aushdhi Viraat Ayurveda AI — backend integration starter

WHAT THIS PACKAGE DOES
- Serves the mobile-friendly PWA from /public.
- Adds POST /api/chat using the OpenAI Responses API.
- Keeps the OpenAI API key on the server (never in browser/app code).
- Adds basic security headers, JSON size limit, request rate limiting, and health-focused assistant instructions.

RUN LOCALLY
1. Install Node.js 20 or newer.
2. Extract this folder.
3. Run: npm install
4. Copy .env.example to .env
5. Put your own API key in .env as OPENAI_API_KEY=...
6. Run: npm start
7. Open http://localhost:3000

IMPORTANT SECURITY
- Never send your API key in this chat or put it in index.html, an APK, or any client-side file.
- Keep .env private and out of source control.
- Add production authentication, abuse prevention, usage limits, monitoring, secure hosting (HTTPS),
  privacy notice, consent, data retention/deletion controls, and security review before public launch.
- This starter does not implement OTP, guest accounts, user profiles, payment/subscriptions, or medical-record storage.
- AI responses are general information only, not diagnosis or treatment. Have qualified clinicians review health content.
- API usage is billed separately by the API provider; app subscriptions and API billing are different.

DEPLOYMENT
Deploy this Node app to a Node-compatible HTTPS host. Set OPENAI_API_KEY and OPENAI_MODEL as server environment variables
in the host dashboard; do not upload your .env file. Then test GET /api/health and POST /api/chat.

MODEL
Default is gpt-6.2-astra in this sample. Change OPENAI_MODEL to a model available to your API project if needed.
