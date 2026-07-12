# AGENTS.md

## Cursor Cloud specific instructions

This is a **pnpm workspace monorepo** (Node ≥22, pnpm 10.33.0, TypeScript 5.9) for **PrimeAxis Tech**, an editorial tech-media site. Sanity (hosted CMS) is the source of truth for content; there is no local database required for the core flows.

### Services

| Service | Command | Port | Notes |
| --- | --- | --- | --- |
| API server (`@workspace/api-server`, Express 5) | `pnpm dev:api` | 5000 | `dev` rebuilds then starts; health check `GET /api/healthz`. Reads content from hosted Sanity. |
| Frontend (`@workspace/primeaxis`, React + Vite) | `pnpm dev:site` | 5173 | Proxies `/api` → `http://localhost:5000`. This is the main user-facing product. |
| Sanity Studio (`primeaxis-studio`) | `pnpm dev:studio` | 3333 | CMS admin + schema editor, served at `/studio/`. Only needed to edit CMS content. |

Run `dev:api` and `dev:site` in separate terminals (or use `dev.ps1` on Windows).

### Sanity schema / Studio

The content schema lives in `artifacts/studio/schemas/` (7 document types: `article`, `review`, `video`, `author`, `category`, `newsletter`, `newsletterSubscriber`; plus object types like `blockContent`, `affiliateLink`, `subcategory`). The newsroom desk layout is in `artifacts/studio/structure/index.ts`. Project is hardcoded to `jyppkgsk` / `production` in `sanity.config.ts` and `sanity.cli.ts`.

- Validate the schema without any auth: `cd artifacts/studio && npx sanity schema validate` (also `npx sanity schema extract`).
- The API consumes these types via GROQ in `artifacts/api-server/src/lib/sanity.ts`; if you add/rename schema fields, update that file too.
- Editing content in the Studio requires **logging into the Sanity project** (Google/GitHub/E-mail at `/studio/`); there is no local/anonymous mode. Read-only browsing of existing content works through the API without login.
- Local HMR caveat: `sanity.cli.ts` hardcodes `hmr: { clientPort: 443, protocol: "wss" }` for the proxied Replit deploy, so opening `http://localhost:3333/studio/` directly shows a Vite "WebSocket closed without opened" error overlay. It's harmless (the schema still compiles and the app renders underneath); dismiss the overlay to use the Studio locally.

### Required startup step (non-obvious)

The API and scripts load env vars from a repo-root `.env` via `scripts/load-env.mjs`. `.env` is gitignored, so create it before starting services:

```
[ -f .env ] || cp .env.example .env
```

The committed `.env.example` defaults (`SANITY_PROJECT_ID=jyppkgsk`, `SANITY_DATASET=production`) are enough for **read-only browsing** (homepage, categories, articles, search, reviews, videos, podcast feed) — Sanity reads do not need a token in dev.

Features needing extra secrets (all optional, replace `CHANGE_ME` in `.env`):
- Newsletter subscribe/unsubscribe and content-writing scripts require `SANITY_API_TOKEN` (Editor).
- Full AI search/related/Q&A requires `COHERE_API_KEY` (falls back to keyword search otherwise).
- Post-subscribe welcome email requires `RESEND_API_KEY` + `RESEND_FROM_EMAIL`.

### Checks (no lint or unit-test suite exists)

- Typecheck: `pnpm run typecheck`
- Build (mirrors Vercel/CI): `pnpm run build:vercel`
- CI additionally runs `pnpm --filter @workspace/api-spec run codegen` then `git diff --exit-code` — the generated API client/Zod files under `lib/` are committed, so re-run codegen and commit if you change the OpenAPI spec.

### Gotchas

- Only pnpm is allowed; `scripts/preinstall.mjs` blocks npm/yarn.
- `dev:api` does a full rebuild on start and does not hot-reload; restart it after changing API server source.
- `artifacts/mockup-sandbox` is an internal design-preview app, not part of the live product.
