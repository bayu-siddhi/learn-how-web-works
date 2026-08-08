# AGENTS.md

## Purpose

Own the shared SQLite database used by both stacks (PHP + Node). The DB is the single source of truth both stacks read and write, demonstrating a shared database across technologies.

## Ownership

- `database/database.sqlite` — shared DB (generated artifact, gitignored; recreated by `init.php`).
- `init.php` — CLI script that (re)creates the DB and reseeds 5 products.

## Local Contracts

- **`init.php` is destructive**: it `unlink()`s the existing DB, creates the `products` table, and inserts 5 seed products. Any rows added via forms/APIs are wiped. Only run it to (re)create the DB from scratch.
- `init.php` honors a `DB_PATH` env to (re)create a different file — the test suite relies on this (`tests/tmp/test.sqlite`). Without it, the default is `database/database.sqlite`.
- Schema: `products(id INTEGER PK AUTOINCREMENT, name TEXT, price INTEGER, description TEXT, stock INTEGER DEFAULT 10, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`. When you change the schema, update every consumer in the same pass: `node-app/api/db.js`, the PHP API/SSR/hybrid pages, and the tests.
- All DB access across both stacks honors the `DB_PATH` env override, defaulting to `database/database.sqlite`.

## Work Guidance

- Keep comments and CLI output messages in Indonesian (this is teaching material).
- Do not hand-edit `database.sqlite`; always regenerate via `init.php`.

## Verification

- Run `php database/init.php` — expect "Selesai! Database dibuat di: ..." and 5 products.
- The test suite (`node --test`) recreates a throwaway DB via `init.php` + `DB_PATH`; the real DB is never touched.

## Child DOX Index

- No child AGENTS.md files.
