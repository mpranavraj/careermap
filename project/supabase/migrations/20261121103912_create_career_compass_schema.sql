/*
# Career Compass - Core Schema

## Overview
Creates tables to persist assessment results (career 5D, wellbeing 10D, free sample),
expert session bookings, and contact inquiries. Single-tenant (no auth) so the anon-key
frontend can read and write directly.

## New Tables
1. `assessment_results` - stores completed assessment responses + computed scores
   - id (uuid pk)
   - assessment_type (text: 'career' | 'wellbeing' | 'free_sample')
   - respondent_name (text)
   - respondent_email (text)
   - respondent_age (int)
   - dimension_scores (jsonb: per-dimension scores 0-100)
   - overall_score (int: aggregate 0-100)
   - career_fits (jsonb: best-fit career pathways with percentile, nullable)
   - risk_flags (jsonb: wellbeing risk indicators, nullable)
   - recommendations (text[])
   - created_at (timestamptz)
2. `session_bookings` - expert counseling session requests
   - id (uuid pk)
   - name (text)
   - email (text)
   - phone (text)
   - session_type (text: 'career' | 'wellbeing' | 'combo')
   - preferred_date (date)
   - preferred_time (text)
   - notes (text)
   - status (text default 'pending')
   - created_at (timestamptz)
3. `contact_messages` - general contact form submissions
   - id (uuid pk)
   - name (text)
   - email (text)
   - subject (text)
   - message (text)
   - created_at (timestamptz)

## Security
- RLS enabled on all tables.
- GRANT CRUD to anon, authenticated (no-auth app, intentionally public data).
- USING (true) / WITH CHECK (true) policies documented as intentional public access.
*/

CREATE TABLE IF NOT EXISTS assessment_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_type text NOT NULL CHECK (assessment_type IN ('career','wellbeing','free_sample')),
  respondent_name text,
  respondent_email text,
  respondent_age int,
  dimension_scores jsonb NOT NULL DEFAULT '{}'::jsonb,
  overall_score int NOT NULL DEFAULT 0,
  career_fits jsonb,
  risk_flags jsonb,
  recommendations text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON assessment_results TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_assessment_results" ON assessment_results;
CREATE POLICY "anon_select_assessment_results" ON assessment_results
  FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_assessment_results" ON assessment_results;
CREATE POLICY "anon_insert_assessment_results" ON assessment_results
  FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_assessment_results" ON assessment_results;
CREATE POLICY "anon_update_assessment_results" ON assessment_results
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_assessment_results" ON assessment_results;
CREATE POLICY "anon_delete_assessment_results" ON assessment_results
  FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS session_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  session_type text NOT NULL DEFAULT 'career',
  preferred_date date,
  preferred_time text,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE session_bookings ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON session_bookings TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_session_bookings" ON session_bookings;
CREATE POLICY "anon_select_session_bookings" ON session_bookings
  FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_session_bookings" ON session_bookings;
CREATE POLICY "anon_insert_session_bookings" ON session_bookings
  FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_session_bookings" ON session_bookings;
CREATE POLICY "anon_update_session_bookings" ON session_bookings
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_session_bookings" ON session_bookings;
CREATE POLICY "anon_delete_session_bookings" ON session_bookings
  FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_contact_messages" ON contact_messages
  FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON contact_messages
  FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_contact_messages" ON contact_messages;
CREATE POLICY "anon_update_contact_messages" ON contact_messages
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_contact_messages" ON contact_messages;
CREATE POLICY "anon_delete_contact_messages" ON contact_messages
  FOR DELETE TO anon, authenticated USING (true);
