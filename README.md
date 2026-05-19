# Vibe Coding Template — Nuxt 4 + SQLite

Локальный шаблон: фронт и API в одном процессе, БД — файл `dev.db`.

## Старт

```bash
npm install
npm run dev
```

Открой http://localhost:3000.

## Структура

- `app/app.vue` — UI, ходит на `${apiBase}/contacts`
- `server/api/*` — Nitro endpoints (`.get.ts`, `.post.ts`, `[id].delete.ts`)
- `server/utils/db.ts` — better-sqlite3, схема создаётся на старте
- `nuxt.config.ts` — `runtimeConfig.public.apiBase` (по умолчанию `/api`)

## Переезд на Django

В `.env`:

```
NUXT_PUBLIC_API_BASE=http://localhost:8000/api
```

Компоненты не трогаешь — все запросы уже идут через `apiBase`.

## Добавить ресурс

1. `server/api/<name>.get.ts`, `.post.ts`, `<name>/[id].delete.ts`
2. Таблицу — в `server/utils/db.ts` (`CREATE TABLE IF NOT EXISTS …`)
3. В компоненте — `useFetch(\`\${apiBase}/<name>\`)`
