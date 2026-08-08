# AGENTS.md

## Purpose

Own the integration test suite for both stacks, written with the built-in `node:test` runner — no dependencies, no `package.json`.

## Ownership

- `app.test.js` — the suite: Node stack tests, PHP stack tests, shared-DB tests.
- `helpers.js` — spawn/stop servers on test ports, raw-path HTTP requests, dedicated test DB setup/cleanup (not a test file).
- `tmp/` — throwaway runtime files (test DB), gitignored.

## Local Contracts

- Run: `node --test` (auto-discovers `tests/*.test.js`).
- Test ports: Node 3010, PHP 8010 — must be free. Servers are spawned as child processes with env: `PORT=3010` (Node) and `DB_PATH=tests/tmp/test.sqlite`.
- The suite never touches the real `database/database.sqlite`: `setupTestDatabase()` runs `php database/init.php` with `DB_PATH` to create a fresh `tests/tmp/test.sqlite`; `cleanupTestDatabase()` removes it in the `after` hook.
- `helpers.request()` sends raw (unnormalized) paths so traversal attempts like `/csr/../server.js` are tested as-is.
- All DB operations happen in child processes — never open the SQLite file from the test process itself.

## Work Guidance

- Keep comments in Indonesian.
- Extend `app.test.js` when adding routes/pages; keep tests independent (they share one fresh test DB per run).
- Do not add dependencies or a `package.json`.

## Verification

- `node --test` — all tests pass (routes, API POST, path traversal, XSS escaping, CORS, simulate delay/non-blocking, shared DB).
- The `after` hook must clean up servers and `tests/tmp/test.sqlite`; verify the real DB is untouched afterward.

## Child DOX Index

- No child AGENTS.md files.
