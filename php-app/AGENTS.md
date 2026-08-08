# AGENTS.md

## Purpose

Own the PHP stack (port 8000). Demonstrates native PHP SSR, form POST, CSR via vanilla JS, a JSON REST API, and a hybrid SSR+API page — all sharing the SQLite DB.

## Ownership

- `index.php` — home page with the 8-step request simulation (drives `/api/simulate.php`).
- `assets/style.css` — shared CSS.
- `api/products.php` — REST API: GET returns products JSON; POST (JSON body) inserts a product; sets CORS headers.
- `api/simulate.php` — simulate endpoint with `?wait=` delay (`usleep`, clamped to max 12s).
- `ssr/products.php` — SSR product list (PDO + `htmlspecialchars`).
- `ssr/add-product.php` — HTML form handled as `application/x-www-form-urlencoded` POST.
- `csr/index.html` + `csr/app.js` — CSR dashboard fetching `/api/products.php` (uses `escapeHtml`).
- `hybrid/index.php` — SSR shell + client-side stock fetch.

## Local Contracts

- Docroot is this folder root: run `php -S localhost:8000 -t php-app` so URLs map to real files (`/ssr/products.php`, `/api/products.php`, `/csr/index.html`, `/hybrid/index.php`).
- Each page opens its own PDO connection; the DB path honors `DB_PATH` env (default `database/database.sqlite`).
- Only `api/products.php` sets CORS headers (via `header()`).
- `api/simulate.php` blocks the single-threaded dev server during `usleep`; the clamp stays at 12s to match `SIM_WAIT_SECONDS = 12` on the home page.
- Escape all user data: SSR/hybrid use `htmlspecialchars`; CSR `app.js` uses `escapeHtml`.

## Work Guidance

- Keep UI text and comments in Indonesian.
- When editing the home simulation, keep `SIM_WAIT_SECONDS = 12`, the 12s clamp, and the 8 steps in sync with the Node home page.
- When adding/moving pages, sync `README.md`, the folder structure, and `docs/` in the same pass.

## Verification

- The integration suite (`node --test`) exercises the PHP routes on port 8010 (routes, POST, traversal, XSS escaping, CORS, simulate delay).
- Manual: start with `run.bat` / `run.sh` and hit the affected routes on `http://localhost:8000`.

## Child DOX Index

- No child AGENTS.md files.
