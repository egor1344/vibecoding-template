# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install deps (runs `nuxt prepare` via `postinstall`)
- `npm run dev` — start Nuxt + Nitro on http://localhost:3000
- `npm run build` / `npm run preview` — production build / preview
- `npm run db:generate` — generate a new SQL migration from `server/db/schema.ts` (Drizzle Kit)
- `npm run db:studio` — open Drizzle Studio against the configured DB file

No test or lint scripts are configured.

The DB file is `dev.db` by default; override with `DB_FILE=...` (used by both runtime and `drizzle.config.ts`).

## Architecture

Nuxt 4 single-process app: Vue 3 frontend (`app/`) and Nitro API (`server/`) served together. SQLite file `dev.db` is created on first request.

- **API base indirection** — the frontend never hardcodes `/api`. It reads `useRuntimeConfig().public.apiBase` (default `/api`). Setting `NUXT_PUBLIC_API_BASE=http://localhost:8000/api` swaps the backend (e.g. to a future Django service) without touching components. Preserve this pattern when adding fetch calls.
- **Nitro file-routed endpoints** — `server/api/<name>.get.ts`, `.post.ts`, `<name>/[id].delete.ts`. Use `defineEventHandler` and `readBody` / `getRouterParam`.
- **DB singleton** — `server/utils/db.ts` exports `useDb()` which lazily opens `better-sqlite3` (WAL mode) and runs Drizzle migrations (`server/db/migrations/`) once on first call. The function returns the raw `better-sqlite3` `Database`; endpoints currently use `db.prepare(...).all()` / `.run()` directly. The Drizzle layer is for migrations only — feel free to switch endpoints to the Drizzle query API later, but it isn't required.
- **Schema & migrations (Drizzle)** — define tables in `server/db/schema.ts`, then run `npm run db:generate` to emit a new SQL file into `server/db/migrations/`. Migrations are applied automatically at server start. Never edit a committed migration file — generate a new one. SQLite has limited `ALTER TABLE` support, so non-trivial changes may require a manual table-rebuild migration.
- **Nitro `asyncContext` is enabled** in `nuxt.config.ts` to allow top-level await in server routes.

## Documentation workflow

After every meaningful discussion or completed task, dispatch a **separate sub-agent** (via the `Agent` tool, e.g. `subagent_type: general-purpose`) to write a Markdown record into `docs/`. Do not write these notes inline from the main conversation — always delegate.

The sub-agent should:

- Create `docs/` if it does not yet exist.
- Add one file per session/topic, named `docs/YYYY-MM-DD-<slug>.md` (use today's date).
- Capture: the task or question, key decisions and their rationale, alternatives considered and rejected, files touched, and any follow-ups.
- Append to or update an existing file if the same topic is being continued, instead of creating duplicates.

The main agent's job is only to brief the sub-agent with the relevant context from the conversation.

## Adding a resource (per README)

1. Create `server/api/<name>.get.ts`, `.post.ts`, `<name>/[id].delete.ts`.
2. Add the table to `server/db/schema.ts` and run `npm run db:generate`.
3. In the Vue component, fetch via `` `${apiBase}/<name>` `` — do not hardcode `/api`.

