/*
# Add apellidos and empresa columns to budget_requests

1. Modified Tables
- `budget_requests`
  - `apellidos` (text, nullable) — customer surname(s), added for the redesigned budget modal form
  - `empresa` (text, nullable) — optional company name field
2. Security
- No RLS changes — existing anon INSERT policy remains in place.
3. Notes
- Both columns are nullable so existing rows and the original form flow are unaffected.
- The edge function writes these fields when provided.
*/

ALTER TABLE budget_requests ADD COLUMN IF NOT EXISTS apellidos text;
ALTER TABLE budget_requests ADD COLUMN IF NOT EXISTS empresa text;
