/*
  # Add Founder Badge System

  1. Schema Changes
    - Add `is_founder` (boolean) - Indicates if user is a founder
    - Add `founder_number` (integer, unique) - Their founder number (1-500)
    - Add `founder_granted_at` (timestamptz) - When founder status was granted

  2. New Table
    - `founder_subscriptions` - Tracks founder free subscriptions
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key) - References auth.users
      - `subscription_type` (text) - Type of subscription granted
      - `granted_at` (timestamptz) - When subscription was granted
      - `expires_at` (timestamptz) - When subscription expires
      - `created_at` (timestamptz)

  3. Database Functions
    - Function to automatically assign founder status to first 500 profiles
    - Trigger to check profile count and assign founder badge

  4. Security
    - Enable RLS on founder_subscriptions table
    - Add policies for users to read their own founder subscription
*/

-- Add founder fields to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'is_founder'
  ) THEN
    ALTER TABLE profiles ADD COLUMN is_founder boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'founder_number'
  ) THEN
    ALTER TABLE profiles ADD COLUMN founder_number integer UNIQUE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'founder_granted_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN founder_granted_at timestamptz;
  END IF;
END $$;

-- Create founder_subscriptions table
CREATE TABLE IF NOT EXISTS founder_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  subscription_type text NOT NULL DEFAULT 'annual',
  granted_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE founder_subscriptions ENABLE ROW LEVEL SECURITY;

-- Users can read their own founder subscription
CREATE POLICY "Users can read own founder subscription"
  ON founder_subscriptions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_founder_subscriptions_user_id ON founder_subscriptions(user_id);

-- Function to assign founder status
CREATE OR REPLACE FUNCTION assign_founder_status()
RETURNS TRIGGER AS $$
DECLARE
  profile_count INTEGER;
  next_founder_number INTEGER;
BEGIN
  -- Only process if this is a new profile (INSERT)
  IF TG_OP = 'INSERT' THEN
    -- Count existing founders
    SELECT COUNT(*) INTO profile_count
    FROM profiles
    WHERE is_founder = true;

    -- If we haven't reached 500 founders yet
    IF profile_count < 500 THEN
      -- Get the next founder number
      SELECT COALESCE(MAX(founder_number), 0) + 1 INTO next_founder_number
      FROM profiles
      WHERE is_founder = true;

      -- Assign founder status
      NEW.is_founder := true;
      NEW.founder_number := next_founder_number;
      NEW.founder_granted_at := now();

      -- Create founder subscription (1 year free)
      INSERT INTO founder_subscriptions (user_id, subscription_type, granted_at, expires_at)
      VALUES (
        NEW.id,
        'annual',
        now(),
        now() + interval '1 year'
      );
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically assign founder status
DROP TRIGGER IF EXISTS trigger_assign_founder_status ON profiles;
CREATE TRIGGER trigger_assign_founder_status
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION assign_founder_status();