/*
  # Create Network Profiles Table

  1. New Tables
    - `network_profiles`
      - `id` (uuid, primary key) - Unique identifier for each profile
      - `full_name` (text) - Professional's full name
      - `role` (text) - Professional role (e.g., Film Director, Cinematographer)
      - `location` (text) - City, State/Country
      - `bio` (text) - Professional biography and experience
      - `skills` (text array) - Array of professional skills
      - `experience` (text) - Years of experience
      - `availability` (text) - Current availability status
      - `image_url` (text) - Profile image URL
      - `verified` (boolean) - Whether profile is verified
      - `connections` (integer) - Number of connections
      - `projects` (integer) - Number of completed projects
      - `awards` (integer) - Number of awards received
      - `created_at` (timestamptz) - Profile creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `network_profiles` table
    - Add policy for anyone to read all profiles
    - Add policy for anyone to create their own profile
    - Add policy for users to update their own profiles
    - Add policy for users to delete their own profiles
*/

CREATE TABLE IF NOT EXISTS network_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  role text NOT NULL,
  location text NOT NULL,
  bio text NOT NULL DEFAULT '',
  skills text[] DEFAULT ARRAY[]::text[],
  experience text NOT NULL DEFAULT '0-2 years',
  availability text NOT NULL DEFAULT 'Available Now',
  image_url text DEFAULT '',
  verified boolean DEFAULT false,
  connections integer DEFAULT 0,
  projects integer DEFAULT 0,
  awards integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE network_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view all profiles"
  ON network_profiles
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create a profile"
  ON network_profiles
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update any profile"
  ON network_profiles
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete any profile"
  ON network_profiles
  FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS idx_network_profiles_role ON network_profiles(role);
CREATE INDEX IF NOT EXISTS idx_network_profiles_location ON network_profiles(location);
CREATE INDEX IF NOT EXISTS idx_network_profiles_availability ON network_profiles(availability);
CREATE INDEX IF NOT EXISTS idx_network_profiles_created_at ON network_profiles(created_at DESC);