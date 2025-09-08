# Gemini Node Proxy Client

Small Node.js sample for Google Generative AI with optional HTTP(S) proxy.

## Setup

1) Install dependencies

```bash
npm install
```

2) Configure environment (create `.env` from `.env.example`)

- `GEMINI_API_KEY` (required)
- `HTTPS_PROXY` (optional) or `HTTP_PROXY`
- `MODEL`, `PROMPT` (optional)

3) Run

```bash
npm start        # uses index.js (default model: gemini-2.0-flash)
npm run gen      # uses generate.js (default model: gemini-pro)
```

## Notes
- No keys committed to source. Rotate any previously exposed keys.
- Proxy is picked from `HTTPS_PROXY` or `HTTP_PROXY`.
