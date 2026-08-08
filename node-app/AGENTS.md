# AGENTS.md

## Purpose

Own the Node stack (port 3000). Native Node `http` server demonstrating SSR, form POST, CSR, a JSON REST API, a hybrid SSR+API page, and a simulate endpoint — sharing the SQLite DB with the PHP stack.

## Ownership

- `server.js` — the only router; hand-rolled routes, async request handler, static file serving.
- `api/db.js` — SQLite access via `node:sqlite` (`DatabaseSync`); `getProductsFromDB` (async, optional delay) and `insertProduct`.
- `api/products.js` — REST API handler: `GET /api/products` (list), `POST /api/products` (JSON body insert), CORS headers.
- `api/simulate.js` — `GET /simulate-api?wait=N` with non-blocking delay, clamped to `MAX_WAIT_SECONDS = 12`.
- `ssr/products.js`, `ssr/add-product.js` — SSR renderers (escape via `escapeHtml`; the form reads urlencoded bodies).
- `hybrid/index.js` — SSR shell + client-side stock fetch.
- `csr/index.html` + `csr/app.js` — CSR dashboard fetching `/api/products`.
- `home/index.html` — home page with the 8-step simulation driving `/simulate-api`.
- `assets/style.css` — shared CSS.

## Local Contracts

- Routes are extensionless and hand-rolled in `server.js`: `/`, `/ssr/products`, `/ssr/add-product` (GET/POST form), `/hybrid/`, `/api/products` (GET + POST JSON), `/simulate-api?wait=N`, `/assets/*`, `/csr/*`. Unknown routes → 404.
- `PORT` env overrides the default 3000 (used by the test suite on 3010).
- `DB_PATH` env overrides the DB location (default `database/database.sqlite`); set it before the module connects.
- Requires Node >= 22.5.0 for `node:sqlite`.
- Static serving (`/assets/*`, `/csr/*`) goes through `resolveIn`, which rejects `..` / `%2e%2e` traversal (404). Keep this guard when editing.
- Delay is non-blocking (`await setTimeout` in `db.js`), so `wait=` never freezes the event loop.
- `escapeHtml` must be used on product `name`/`description` before any interpolation in SSR/hybrid/CSR.

## Work Guidance

- Keep comments in Indonesian.
- When editing the home simulation, keep `SIM_WAIT_SECONDS = 12`, `MAX_WAIT_SECONDS = 12`, and the 8 steps in sync with the PHP home page.
- When adding routes, update this file and `README.md` in the same pass.

## Verification

- The integration suite (`node --test`) runs this stack on port 3010 (routes, POST, path traversal, XSS escaping, CORS, non-blocking delay).
- Manual: start with `run.bat` / `run.sh` and hit the affected routes on `http://localhost:3000`.

## Child DOX Index

- No child AGENTS.md files.
