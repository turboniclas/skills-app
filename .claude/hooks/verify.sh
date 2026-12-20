#!/usr/bin/env bash
# Stop hook: Claude may only finish when lint, typecheck and tests pass.
# Blocks once; if Claude stops again while still failing, it must report the failure.
input="$(cat)"
if printf '%s' "$input" | grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true'; then
  exit 0
fi
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
if ! output="$(pnpm -s check 2>&1)"; then
  printf 'pnpm check failed. Fix it before finishing, or report the failure honestly:\n%s\n' "$(printf '%s' "$output" | tail -40)" >&2
  exit 2
fi
exit 0
