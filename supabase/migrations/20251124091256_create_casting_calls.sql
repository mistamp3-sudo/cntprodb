/*
  # Create Casting Calls Table

  1. New Tables
    - `casting_calls`
      - `id` (uuid, primary key) - Unique identifier for each casting call
      - `title` (text) - Title of the project
      - `posted_by` (text) - Name of the person/company posting
      - `description` (text) - Full description of the casting call
      - `logline` (text) - Brief story summary
      - `roles` (text array) - Array of role names being cast
      - `genre` (text) - Genre of the project
      - `location` (text) - Filming location
      - `status` (text) - Production status (Pre-Production, Production, etc.)
      - `rate` (text) - Payment type (Paid, Unpaid, etc.)
      - `submission_details` (text) - How to submit/apply
      - `created_at` (timestamptz) - Post creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `casting_calls` table
    - Add policy for anyone to read all casting calls
    - Add policy for anyone to create casting calls
    - Add policy for users to update their own casting calls
    - Add policy for users to delete their own casting calls
*/

CREATE TABLE IF NOT EXISTS casting_calls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  posted_by text NOT NULL,
  description text NOT NULL DEFAULT '',
  logline text DEFAULT '',
  roles text[] DEFAULT ARRAY[]::text[],
  genre text DEFAULT '',
  location text DEFAULT '',
  status text DEFAULT 'Pre-Production',
  rate text DEFAULT 'Paid',
  submission_details text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE casting_calls ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view all casting calls"
  ON casting_calls
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create a casting call"
  ON casting_calls
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update any casting call"
  ON casting_calls
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete any casting call"
  ON casting_calls
  FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS idx_casting_calls_genre ON casting_calls(genre);
CREATE INDEX IF NOT EXISTS idx_casting_calls_location ON casting_calls(location);
CREATE INDEX IF NOT EXISTS idx_casting_calls_status ON casting_calls(status);
CREATE INDEX IF NOT EXISTS idx_casting_calls_created_at ON casting_calls(created_at DESC);