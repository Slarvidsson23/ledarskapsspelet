#!/usr/bin/env bash
# Kör migrationer och pgTAP-tester mot en vanlig Postgres utan Docker.
#   PGHOST=/tmp PGPORT=54329 PGUSER=postgres scripts/db-local/test.sh
# Finns inte pgTAP som tillägg kan SQL-filen anges: PGTAP_SQL=/väg/till/pgtap.sql
# Med Supabase CLI och Docker används i stället: supabase start && supabase test db
set -euo pipefail

cd "$(dirname "$0")/../.."
DB="ledarskapsspelet_test_$$"
export PGOPTIONS="--client-min-messages=warning"
PSQL=(psql -X -v ON_ERROR_STOP=1 -q)

createdb "$DB"
trap 'dropdb --if-exists "$DB" >/dev/null 2>&1 || true' EXIT

"${PSQL[@]}" -d "$DB" -f scripts/db-local/supabase_stub.sql
if [ -n "${PGTAP_SQL:-}" ]; then
  "${PSQL[@]}" -d "$DB" -f "$PGTAP_SQL" >/dev/null
else
  "${PSQL[@]}" -d "$DB" -c "create extension pgtap"
fi
for f in supabase/migrations/*.sql; do
  echo "migration: $f"
  "${PSQL[@]}" -d "$DB" -f "$f"
done

fail=0
for t in supabase/tests/database/*.test.sql; do
  out=$("${PSQL[@]}" -d "$DB" -tA -f "$t" 2>&1) || fail=1
  echo "$out" | grep -E '^(not ok|# )|ERROR' || true
  if echo "$out" | grep -qE '^not ok|Looks like|ERROR'; then fail=1; fi
  echo "$t: $(echo "$out" | grep -c '^ok') ok"
done
exit $fail
