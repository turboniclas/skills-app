---
paths:
  - "src/server/actions/**/*.ts"
  - "src/app/**/route.ts"
  - "src/app/**/page.tsx"
---

# Delivery rules (actions, route handlers, pages)
- Order: authenticate (`container.requireUserId()`) → validate with a Zod schema from `validation/` → call one service → map the result.
- Map `DomainError` to a German user message via `actions/action-state.ts`; rethrow everything else.
- Keep each handler under ~30 lines. No business logic, no direct Supabase queries.
- Pages that read the session render that part inside `<Suspense>` (Cache Components).
- Pass Server Actions to client components as props; components must not import from `server/`.
