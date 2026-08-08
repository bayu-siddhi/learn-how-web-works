# AGENTS.md

## Purpose

Own the learning content for the "How Web Works" course — the Indonesian-language material that teaches non-programmers and IT PMs how websites work, using this project's two stacks as the running examples.

## Ownership

- `levels/level1..8` — step-by-step modules (what is a website → full architecture).
- `glossary.md` — technical term dictionary for PMs.
- `pm-scenarios.md` — real PM ↔ developer conversation scenarios.

## Local Contracts

- All content is in Indonesian and aimed at non-programmers; technical terms must be introduced with a plain-language definition and a concrete project example before being used.
- URLs cited in docs must match the real stacks: PHP `http://localhost:8000`, Node `http://localhost:3000` (e.g. `/simulate-api?wait=12` matches the home simulation).
- Docs must stay in sync with the code and `README.md`: routes, ports, wait limits (max 12s), and which pages exist on each stack.

## Work Guidance

- Keep the teaching style: "show, don't just tell" — diagram → implementation → observe via DevTools → plain explanation.
- When a page/route/feature changes in either stack, update the related level/glossary entries in the same pass.

## Verification

- No automated checks. Manual: verify every URL cited in `docs/` resolves when both stacks are running (`run.bat` / `run.sh`).

## Child DOX Index

- No child AGENTS.md files.
