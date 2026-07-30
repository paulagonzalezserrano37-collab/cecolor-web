/*
# Create storage bucket for budget request file attachments

1. New Storage
- `budget-attachments` bucket (public read, authenticated write)
  - Stores files uploaded by users when submitting budget requests (images, documents)
2. Security
- Public read so email links work
- Anon + authenticated can upload
3. Notes
- Files are uploaded from the budget form (modal and inline)
- Each upload uses a unique folder name to avoid collisions
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('budget-attachments', 'budget-attachments', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "anon_upload_budget_attachments" ON storage.objects;
CREATE POLICY "anon_upload_budget_attachments"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'budget-attachments');

DROP POLICY IF EXISTS "public_read_budget_attachments" ON storage.objects;
CREATE POLICY "public_read_budget_attachments"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'budget-attachments');
