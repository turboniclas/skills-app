---
paths:
  - "supabase/migrations/**"
---

# Database rules
- Never edit an applied migration; create a new one with `pnpm exec supabase migration new <name>`.
- Every new table: `enable row level security` plus its policies in the same file. Use `(select auth.uid())` in policies.
- Tables and columns snake_case, plural table names, `id uuid default gen_random_uuid()`, `created_at timestamptz default now()`.
- Content the app needs in production (e.g. the skill catalog) goes into a migration, not `seed.sql`.
- After a migration run `pnpm db:types` and commit the regenerated `src/lib/supabase/database.types.ts`.
