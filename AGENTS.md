# AGENTS.md

Educational project ("How Web Works") teaching how websites work end-to-end to beginners / IT Project Managers.

# DOX framework

- DOX is highly performant AGENTS.md hierarchy installed here
- Agent must follow DOX instructions across any edits

## Core Contract

- AGENTS.md files are binding work contracts for their subtrees
- Work products, source materials, instructions, records, assets, and durable docs must stay understandable from the nearest applicable AGENTS.md plus every parent AGENTS.md above it

## Read Before Editing

1. Read the root AGENTS.md
2. Identify every file or folder you expect to touch
3. Walk from the repository root to each target path
4. Read every AGENTS.md found along each route
5. If a parent AGENTS.md lists a child AGENTS.md whose scope contains the path, read that child and continue from there
6. Use the nearest AGENTS.md as the local contract and parent docs for repo-wide rules
7. If docs conflict, the closer doc controls local work details, but no child doc may weaken DOX

Do not rely on memory. Re-read the applicable DOX chain in the current session before editing.

## Update After Editing

Every meaningful change requires a DOX pass before the task is done.

Update the closest owning AGENTS.md when a change affects:

- purpose, scope, ownership, or responsibilities
- durable structure, contracts, workflows, or operating rules
- required inputs, outputs, permissions, constraints, side effects, or artifacts
- user preferences about behavior, communication, process, organization, or quality
- AGENTS.md creation, deletion, move, rename, or index contents

Update parent docs when parent-level structure, ownership, workflow, or child index changes. Update child docs when parent changes alter local rules. Remove stale or contradictory text immediately. Small edits that do not change behavior or contracts may leave docs unchanged, but the DOX pass still must happen.

## Hierarchy

- Root AGENTS.md is the DOX rail: project-wide instructions, global preferences, durable workflow rules, and the top-level Child DOX Index
- Child AGENTS.md files own domain-specific instructions and their own Child DOX Index
- Each parent explains what its direct children cover and what stays owned by the parent
- The closer a doc is to the work, the more specific and practical it must be

## Child Doc Shape

- Create a child AGENTS.md when a folder becomes a durable boundary with its own purpose, rules, responsibilities, workflow, materials, or quality standards
- Work Guidance must reflect the current standards of the project or user instructions; if there are no specific standards or instructions yet, leave it empty
- Verification must reflect an existing check; if no verification framework exists yet, leave it empty and update it when one exists

Default section order:
- Purpose
- Ownership
- Local Contracts
- Work Guidance
- Verification
- Child DOX Index

## Style

- Keep docs concise, current, and operational
- Document stable contracts, not diary entries
- Put broad rules in parent docs and concrete details in child docs
- Prefer direct bullets with explicit names
- Do not duplicate rules across many files unless each scope needs a local version
- Delete stale notes instead of explaining history
- Trim obvious statements, repeated rules, misplaced detail, and warnings for risks that no longer exist

## Closeout

1. Re-check changed paths against the DOX chain
2. Update nearest owning docs and any affected parents or children
3. Refresh every affected Child DOX Index
4. Remove stale or contradictory text
5. Run existing verification when relevant
6. Report any docs intentionally left unchanged and why

## User Preferences

- **Bahasa:** UI text, code comments, and docs stay in Indonesian; code identifiers, error strings, commands, and file paths keep their original forms.
- **Teknologi:** native only — PHP, Node built-ins (`http`, `fs`, `path`, `node:sqlite`), vanilla HTML/CSS/JS, SQLite. No frameworks, no `package.json`, no `npm install`, no `composer`, no `node_modules`.
- **Kualitas belajar:** code is deliberately simple and heavily concept-commented; readability for teaching trumps brevity. Keep simulation constants, escape helpers, and clamp limits in sync when editing.

## Child DOX Index

- `php-app/AGENTS.md` — PHP stack (port 8000): docroot routing, PDO + `DB_PATH`, SSR/CSR/API/hybrid pages.
- `node-app/AGENTS.md` — Node stack (port 3000): `server.js` router, `node:sqlite`, async handlers, path-traversal guard.
- `tests/AGENTS.md` — integration suite: `node --test`, test ports 3010/8010, dedicated test DB.
- `docs/AGENTS.md` — learning content: levels 1-8, glossary, PM scenarios (Indonesian).
- `database/AGENTS.md` — shared SQLite DB + `init.php` (destructive reseed).
- Root-owned files: `README.md` (canonical run guide), `run.bat` / `run.ps1` / `run.sh` (start both stacks), `TODO.md` (original project brief), and this `AGENTS.md`.

---

# Project: How Web Works

## Purpose

- Teach non-programmers and IT Project Managers the full stack end-to-end: browser → HTTP → server → database → response → rendering.
- Demonstrate SSR vs CSR vs hybrid with two independent native stacks (PHP and Node.js) sharing one SQLite database, so learners can compare the same concept across technologies.

## Ownership

- `php-app/` — PHP stack (port 8000). `php -S localhost:8000 -t php-app`; docroot is the folder root so URLs map to real files. Owns SSR, form POST, CSR, API, and hybrid pages.
- `node-app/` — Node stack (port 3000). `node node-app/server.js`; hand-rolled `server.js` router. Owns SSR, form POST, CSR, hybrid, REST API, and simulate endpoint.
- `database/` — shared SQLite DB (`database.sqlite`) and `init.php` (destructive reseed).
- `tests/` — `node:test` integration suite that spawns both stacks on test ports.
- `docs/` — learning content: `levels/level1..8`, `glossary.md`, `pm-scenarios.md`.
- Root — `README.md`, run scripts, `TODO.md` (the original brief).

## Local Contracts

### Architecture

Two independent server stacks share one SQLite database (`database/database.sqlite`). No build step, no dependencies.

- **PHP stack — port 8000**: run `php -S localhost:8000 -t php-app`. Native PHP SSR. Root `php-app/` is the docroot, so URLs map to real files: `/ssr/products.php`, `/api/products.php`, `/csr/index.html`, `/hybrid/index.php`.
- **Node stack — port 3000**: run `node node-app/server.js`. Native Node `http` server. Routes are extensionless and hand-rolled in `server.js`: `/`, `/ssr/products`, `/ssr/add-product` (GET/POST form), `/hybrid/`, `/api/products` (GET + POST JSON), `/simulate-api?wait=N`, `/assets/*`, `/csr/*`.
- Run both at once with `run.bat` / `run.ps1` / `run.sh` (they check PHP+Node are installed, verify ports 8000/3000 are free, and auto-init the DB if missing).

### Hard constraints

- **No frameworks or package managers**: no Express, React, Laravel, etc. Only native PHP, Node built-ins (`http`, `fs`, `path`), vanilla HTML/CSS/JS, SQLite. No `package.json`, no `npm install`, no `composer`, no `node_modules`.
- **Node uses `node:sqlite`** (`DatabaseSync`) in `node-app/api/db.js` — requires Node >= 22.5.0.

### Gotchas

- **`php database/init.php` is destructive**: it `unlink()`s the existing DB then reseeds 5 products. Any products added via the forms or API are wiped. Only use it to (re)create the DB from scratch. Passing a `DB_PATH` env makes it (re)create a different file — the test suite relies on this.
- All DB access honors a `DB_PATH` env override, defaulting to `database/database.sqlite`: `node-app/api/db.js`, the PHP API/SSR/hybrid pages, and `database/init.php`. The test suite sets it to `tests/tmp/test.sqlite` so the real DB is never touched.
- Both APIs set CORS headers (`Access-Control-Allow-Origin: *`): PHP via `header()` calls in `api/products.php`, Node in the endpoint handlers.
- `wait=` simulate endpoints delay the response (PHP `usleep`, Node `await setTimeout`). Both clamp `wait` to max 12s; Node's delay is non-blocking, so it won't freeze the event loop. The home pages send `SIM_WAIT_SECONDS = 12` so data arrives exactly at step 7 of the 8-step animation — keep the two in sync.
- Node SSR, the hybrid page, and both CSR `app.js` escape product `name`/`description` via an `escapeHtml` helper before string interpolation; keep escaping when editing renderers.
- `/ssr/add-product` reads native HTML form bodies (`application/x-www-form-urlencoded`); `/api/products` POST expects a JSON body.
- Cross-stack nav links are hardcoded to `http://localhost:8000` / `http://localhost:3000`; both ports must be running for nav to work.

## Work Guidance

- Keep UI text, comments, and docs in Indonesian; keep code identifiers, error strings, commands, and paths as-is.
- Write code the way the repo does: native, simple, and concept-commented for beginners. Don't add frameworks or build steps.
- When editing renderers or the home simulation, keep `escapeHtml` usage, `SIM_WAIT_SECONDS = 12`, and the 12s clamp in sync across both stacks.
- Rendered teaching text (card titles, steps, diagrams, forms, alerts, footers, and nav labels) must stay identical across both stacks. Only stack identity may differ: page `<title>`/header stack name, the cross-stack button, the server name in diagrams, and URLs/ports in HTTP examples.
- When moving or adding pages, sync `README.md`, the folder structure, and `docs/` in the same pass.

## Verification

- **Integration suite**: `node --test` (tests live in `tests/`). The suite runs both stacks on test ports 3010/8010 against a dedicated test DB (`tests/tmp/test.sqlite`) created via `php database/init.php` with `DB_PATH` env — the real `database/database.sqlite` is never touched; ports 3010/8010 must be free. The suite covers routes, API POST, path traversal, XSS escaping, CORS, non-blocking delay, and the shared DB.
- **Manual**: start both stacks (`run.bat` / `run.ps1` / `run.sh`) and hit the affected routes on `http://localhost:8000` and `http://localhost:3000`. Not a git repo; no linters or CI exist.
