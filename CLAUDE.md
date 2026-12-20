# Skills-App

PWA that helps users practise one new skill every day: hands-on skills to do, not just knowledge to read.
Platform: PWA only for now, no native apps.
Stack: Next.js 16 (App Router, TypeScript strict, Cache Components) · Supabase (Postgres, Auth, RLS) · Vercel · Zod · Vitest · pnpm.
UI language: German. Code, comments and rules: English.

@AGENTS.md

## Commands
- `pnpm dev` – start dev server
- `pnpm lint` – ESLint incl. architecture boundaries (must pass)
- `pnpm typecheck` – `tsc --noEmit` (must pass)
- `pnpm test` – Vitest unit tests
- `pnpm check` – lint + typecheck + test in one go
- `pnpm db:start` – local Supabase (needs Docker); `pnpm db:reset` re-applies migrations
- `pnpm db:types` – regenerate `src/lib/supabase/database.types.ts` after every migration
- `pnpm exec supabase migration new <name>` – create a migration; never edit applied migrations

## Project layout
```
src/
  app/                 # Next.js routes, layouts, route handlers (thin)
  components/          # React UI, no data access
  proxy.ts             # Next.js proxy (formerly middleware): refreshes the Supabase session
  server/
    actions/           # Server Actions (thin, one file per feature)
    validation/        # Zod schemas for all external input
    services/          # Use cases, one exported function per use case
    domain/            # Entities, value objects, rules, errors, repository interfaces
    repositories/      # Supabase implementations of domain interfaces
    testing/           # In-memory fake repositories for tests
    container.ts       # Wires repositories, auth and clock per request
  lib/supabase/        # Supabase clients + generated DB types
supabase/migrations/   # SQL migrations incl. RLS policies
docs/mvp.md            # MVP feature list
```

## Architecture rules (strict)
Dependencies point inward only: app/actions → services → domain ← repositories.
- `domain/` imports nothing from the project except other domain files. No Next.js, no Supabase, no React, no `Date.now()` / `new Date()` without arguments (pass time in).
- `services/` import only `domain/`. They receive repositories as a `deps` parameter typed with the domain interfaces.
- `repositories/` are the ONLY place that queries Supabase. They return domain models, never raw DB rows.
- `app/` and `actions/` contain no business logic: authenticate → validate with Zod → call one service → map result/error to response.
- `components/` never import from `server/` except domain types. Server Actions reach client components as props from `app/`.
- Every file in `server/` starts with `import "server-only"` (except `domain/` and `testing/`, which stay framework-free).
- New feature = touch layers in this order: domain → repository interface → service (+ tests) → repository → action/route → UI.
- These rules are enforced by `eslint-plugin-boundaries` in `eslint.config.mjs`. If a rule blocks you, stop and ask. Do not work around it or loosen the config.

## Naming
- Files: kebab-case. Suffixes by layer: `.entity.ts`, `.service.ts`, `.repository.ts`, `.schema.ts`, `.action.ts`.
- Domain repository interfaces: `skill.repository.ts`; Supabase implementations: `supabase-skill.repository.ts`.
- Types/classes PascalCase, functions/variables camelCase, constants SCREAMING_SNAKE_CASE.
- Services are verbs: `completeDailySkill`, `getTodaysSkill`. Repositories are nouns: `SkillRepository`.
- DB tables and columns snake_case, plural tables (`daily_practices`). Map to camelCase in repositories.

## Errors and results
- Domain errors extend `DomainError` with a stable `code` (e.g. `SKILL_ALREADY_PRACTISED`).
- Services throw domain errors; actions map them to user messages (`actions/action-state.ts`). Never leak Supabase errors to the client.
- Repositories wrap DB failures in `InfrastructureError`.
- No `any`. No non-null assertions (`!`) without a comment explaining why.

## Data and security
- RLS is enabled on every table. Every migration that adds a table adds its policies in the same file.
- Protect pages with `supabase.auth.getClaims()` (via `container.requireUserId()`), never `getSession()` on the server.
- A service-role key is not used yet. If ever needed: only in `src/lib/supabase/admin.ts`, never imported into client code.
- Never commit secrets. Env vars go in `.env.local` and are documented in `.env.example`.
- Validate every external input (forms, params, webhooks) with a Zod schema from `validation/`.

## Next.js 16 specifics
- Read the matching guide in `node_modules/next/dist/docs/` before using a Next.js API; this version differs from older training data.
- Cache Components is on: anything that reads cookies/session must render inside `<Suspense>`.
- `middleware.ts` is now `src/proxy.ts`.

## Testing
- Every service has unit tests with the in-memory fakes from `server/testing/`. Domain rules have pure unit tests.
- Bug fix = first a failing test that reproduces it, then the fix.
- Do not delete, skip or weaken a test to make it pass.

## Product scope (MVP first)
- The MVP feature list lives in `docs/mvp.md`. Do not build features that are not on it; suggest them instead.
- Shipping beats perfection: smallest working version first, polish later. Architecture rules above still apply.
- No payments, paywall or premium tiers yet (freemium is postponed). Do not add billing code or plan checks.
- Onboarding has 3–5 steps and ends with a prefilled first skill, never an empty screen.
- All users share one calendar day in `APP_TIME_ZONE` (Europe/Berlin) for now.

## Workflow for agents
1. Read the relevant layer rules in `.claude/rules/` before editing a layer.
2. Small features and fixes: start directly. Bigger work (new domain entity, DB migration, change across several layers or more than ~5 files): write a short plan (files per layer) and wait for approval.
3. Implement in the layer order above, smallest working step first.
4. Run `pnpm check` before saying you are done. Report failures honestly. A Stop hook runs it too.
5. Keep changes focused: no drive-by refactors, no new dependencies without asking.
6. Commits: Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `chore:`), one logical change each.
7. When you learn a lasting convention, propose adding it here instead of repeating it in chat.
