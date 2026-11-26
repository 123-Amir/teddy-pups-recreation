/*
# Create enquiries table for the puppy enquiry form

1. Purpose
   The site has two letter-style enquiry forms (contact page and each puppy
   detail page). The reference site posts them to its own backend; this project
   stores the submissions in Supabase instead so the form gives real feedback.

2. New Tables
   - `enquiries`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null) — enquirer's name, required
     - `phone` (text, not null) — phone or WhatsApp number, required
     - `email` (text, nullable) — optional email
     - `area` (text, nullable) — optional area in Dubai
     - `puppy_slug` (text, nullable) — slug of the puppy the enquiry is about
     - `message` (text, nullable) — free-text message
     - `created_at` (timestamptz, default now())

3. Security
   - RLS enabled on `enquiries`.
   - The app has NO sign-in: visitors submit as `anon`.
   - Anon + authenticated may INSERT only — enquiries are write-only for the
     public; there is no SELECT policy, so nobody can read other people's
     enquiries through the Data API. The owner reads them via the dashboard.
   - INSERT restricted to the form's columns (no id/created_at control).
   - Grants: INSERT on the listed columns to anon + authenticated;
     no SELECT/UPDATE/DELETE grants.

4. Notes
   - No user_id column: no auth in this app, per project scope.
   - The honeypot field in the UI is frontend-only and not stored.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  area text,
  puppy_slug text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, email, area, puppy_slug, message)
  ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anyone can submit an enquiry" ON enquiries;
CREATE POLICY "anyone can submit an enquiry"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
