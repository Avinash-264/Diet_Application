/*
  # Add Daily Nutrition Tracking

  ## Overview
  Adds a table to track daily consumed nutrition from completed meals.

  ## New Table

  ### `daily_nutrition`
  Tracks consumed calories and macros per day
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK) - User reference
  - `date` (date) - Nutrition date
  - `calories` (integer) - Total calories consumed
  - `protein` (decimal) - Total protein in grams
  - `carbs` (decimal) - Total carbs in grams
  - `fat` (decimal) - Total fat in grams
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS - users can only access their own nutrition data
  - Unique constraint on user_id and date
*/

CREATE TABLE IF NOT EXISTS daily_nutrition (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  calories integer DEFAULT 0,
  protein decimal DEFAULT 0,
  carbs decimal DEFAULT 0,
  fat decimal DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

ALTER TABLE daily_nutrition ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own daily nutrition"
  ON daily_nutrition FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily nutrition"
  ON daily_nutrition FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily nutrition"
  ON daily_nutrition FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_daily_nutrition_user_date ON daily_nutrition(user_id, date DESC);