/*
# Create admissions_enquiries table (single-tenant, no auth)

1. New Tables
- `admissions_enquiries`
  - `id` (uuid, primary key)
  - `name` (text, parent/guardian name — required)
  - `phone` (text, contact number — required)
  - `email` (text, optional)
  - `grade` (text, class seeking admission to — required)
  - `message` (text, optional free-text note)
  - `source` (text, which form/page submitted — defaults to 'admissions')
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `admissions_enquiries`.
- This is a no-auth public site: the anon-key frontend inserts enquiries.
- Allow anon + authenticated INSERT only (public can submit enquiries).
- No public SELECT/UPDATE/DELETE — enquiry data is private to school admin
  (who would access it via the Supabase dashboard with authenticated role).

3. Notes
- Idempotent: safe to re-run.
- No user_id / no ownership model — single-tenant public submission form.
*/

CREATE TABLE IF NOT EXISTS admissions_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  grade text NOT NULL,
  message text,
  source text NOT NULL DEFAULT 'admissions',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admissions_enquiries ENABLE ROW LEVEL SECURITY;

-- Public can submit enquiries (INSERT). No other verbs exposed to anon.
DROP POLICY IF EXISTS "anon_insert_enquiry" ON admissions_enquiries;
CREATE POLICY "anon_insert_enquiry"
ON admissions_enquiries FOR INSERT
TO anon, authenticated WITH CHECK (true);
