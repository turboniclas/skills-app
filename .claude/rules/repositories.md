---
paths:
  - "src/server/repositories/**/*.ts"
---

# Repository rules
- Each class implements exactly one domain interface and is named `Supabase<Noun>Repository`.
- Receive the Supabase client in the constructor; `container.ts` creates it per request.
- Map snake_case rows to camelCase domain models in a local `to<Entity>()` function. Never return raw rows.
- On a Supabase error, throw `InfrastructureError` with the operation name. Do not swallow errors.
- No business rules here; those belong in domain or services.
