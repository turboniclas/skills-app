---
paths:
  - "src/server/domain/**/*.ts"
---

# Domain rules
- Pure TypeScript only. Import nothing but other files in `src/server/domain/`.
- No Next.js, Supabase, React, `fetch`, env vars or `server-only`.
- No hidden clock: never call `Date.now()` or `new Date()` without arguments. Take `LocalDate` or `Date` as input.
- Entities are plain types; rules are pure functions (`pickSkillForDate`). Check invariants in factories/parsers (`parseLocalDate`).
- Repository interfaces live here (`<noun>.repository.ts`) and speak in domain types only.
- Every new rule or error gets a unit test next to it (`*.test.ts`).
