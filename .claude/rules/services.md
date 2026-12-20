---
paths:
  - "src/server/services/**/*.ts"
---

# Service rules
- One exported async function per use case, named as a verb, in `<verb-noun>.service.ts`.
- Signature: `(deps, input)`. `deps` holds repositories typed with the domain interfaces; `input` holds plain values incl. `userId` and `today`.
- Never import from `@/lib/supabase`, `@/server/repositories`, `next/*` or `src/app`.
- Throw `DomainError` subclasses for rule violations; never return error strings.
- Every service ships with tests using the in-memory fakes from `src/server/testing/`.
