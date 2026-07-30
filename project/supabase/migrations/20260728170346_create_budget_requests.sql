/*
# Budget request submissions

1. New Tables
- `budget_requests`
  - `id` (uuid, primary key)
  - `nombre` (text, not null) — customer name
  - `telefono` (text, not null) — phone number
  - `email` (text, not null) — customer email
  - `servicio` (text, not null) — selected service
  - `mensaje` (text, not null) — message body
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `budget_requests`.
- Allow anon + authenticated INSERT only (public form submissions).
- No SELECT/UPDATE/DELETE for anon — only the shop owner reads these via dashboard.
*/

CREATE TABLE IF NOT EXISTS budget_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  telefono text NOT NULL,
  email text NOT NULL,
  servicio text NOT NULL,
  mensaje text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE budget_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_budget_requests" ON budget_requests;
CREATE POLICY "anon_insert_budget_requests"
ON budget_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
