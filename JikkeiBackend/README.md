# JikkeiBackend

Backend API scaffold for the Jikkei website introduction project.

## Stack

- Node.js
- TypeScript
- Express
- Supabase client
- Zod for validation
- Supabase/Postgres SQL migrations

## Commands

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

## Database Workflow

SQL files live in `migrations/` and are intended to be pasted/run in the Supabase SQL Editor in order.

After every SQL migration change, update `database-schema.md` so the schema document matches the current SQL tables.
