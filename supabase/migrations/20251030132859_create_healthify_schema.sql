/*
  # Healthify App Database Schema

  ## Overview
  Complete database schema for the Healthify clone - personalized Indian diet & fitness tracker.

  ## New Tables

  ### 1. `profiles`
  Extended user profile information beyond auth.users
  - `id` (uuid, FK to auth.users) - Primary key
  - `name` (text) - Full name
  - `age` (integer) - User's age
  - `gender` (text) - male/female/other
  - `height` (decimal) - Height in cm
  - `weight` (decimal) - Current weight in kg
  - `activity_level` (text) - sedentary/light/moderate/active/very_active
  - `goal` (text) - lose/maintain/gain
  - `preference` (text) - veg/non-veg/vegan
  - `target_calories` (integer) - Calculated daily calorie target
  - `bmi` (decimal) - Calculated BMI
  - `onboarding_completed` (boolean) - Track if user completed setup
  - `created_at` (timestamptz) - Record creation time
  - `updated_at` (timestamptz) - Last update time

  ### 2. `meals`
  Meal plans and recipes for diet tracking
  - `id` (uuid) - Primary key
  - `name` (text) - Meal name (e.g., "Paneer Tikka", "Dal Tadka")
  - `type` (text) - breakfast/lunch/snack/dinner
  - `calories` (integer) - Total calories
  - `protein` (decimal) - Protein in grams
  - `carbs` (decimal) - Carbohydrates in grams
  - `fat` (decimal) - Fat in grams
  - `ingredients` (jsonb) - Array of ingredients
  - `steps` (text[]) - Cooking instructions
  - `prep_time` (integer) - Preparation time in minutes
  - `image_url` (text) - Meal image
  - `is_veg` (boolean) - Vegetarian flag
  - `is_vegan` (boolean) - Vegan flag
  - `created_at` (timestamptz)

  ### 3. `recipes`
  Detailed recipe collection
  - `id` (uuid) - Primary key
  - `title` (text) - Recipe title
  - `description` (text) - Brief description
  - `ingredients` (jsonb) - Structured ingredients list
  - `steps` (text[]) - Step-by-step instructions
  - `calories_per_serving` (integer) - Calories per serving
  - `servings` (integer) - Number of servings
  - `prep_time` (integer) - Prep time in minutes
  - `cook_time` (integer) - Cooking time in minutes
  - `image_url` (text) - Recipe image
  - `is_veg` (boolean) - Vegetarian flag
  - `is_vegan` (boolean) - Vegan flag
  - `category` (text) - main-course/snack/dessert/beverage
  - `created_at` (timestamptz)

  ### 4. `workouts`
  Exercise and workout plans
  - `id` (uuid) - Primary key
  - `name` (text) - Workout name
  - `description` (text) - Exercise description
  - `type` (text) - cardio/strength/flexibility/yoga
  - `duration` (integer) - Duration in minutes
  - `sets` (integer) - Number of sets (for strength)
  - `reps` (integer) - Reps per set (for strength)
  - `calories_burned` (integer) - Estimated calories burned
  - `difficulty` (text) - beginner/intermediate/advanced
  - `image_url` (text) - Exercise demonstration image
  - `video_url` (text) - Optional video link
  - `equipment_needed` (text[]) - Required equipment
  - `created_at` (timestamptz)

  ### 5. `user_progress`
  Daily progress tracking for weight, water, etc.
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to auth.users) - User reference
  - `date` (date) - Progress date
  - `weight` (decimal) - Weight in kg
  - `water_intake` (integer) - Water in ml
  - `notes` (text) - Optional notes
  - `created_at` (timestamptz)

  ### 6. `user_meal_plan`
  Personalized daily meal assignments
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to auth.users) - User reference
  - `meal_id` (uuid, FK to meals) - Meal reference
  - `date` (date) - Meal plan date
  - `meal_type` (text) - breakfast/lunch/snack/dinner
  - `is_completed` (boolean) - Tracking if user consumed the meal
  - `created_at` (timestamptz)

  ### 7. `favorite_meals`
  User's favorite meals for quick access
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to auth.users) - User reference
  - `meal_id` (uuid, FK to meals) - Meal reference
  - `created_at` (timestamptz)

  ### 8. `favorite_recipes`
  User's favorite recipes
  - `id` (uuid) - Primary key
  - `user_id` (uuid, FK to auth.users) - User reference
  - `recipe_id` (uuid, FK to recipes) - Recipe reference
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Users can only access their own data (profiles, progress, meal plans, favorites)
  - Meals, recipes, and workouts are readable by all authenticated users
  - Only authenticated users can create progress entries and favorites

  ## Important Notes
  1. All user-specific data is protected by RLS policies checking auth.uid()
  2. BMI and target calories are calculated on profile updates
  3. Meal plans are generated based on user preferences and goals
  4. JSONB used for flexible ingredient storage
  5. Array types used for steps and equipment lists
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  age integer CHECK (age > 0 AND age < 150),
  gender text CHECK (gender IN ('male', 'female', 'other')),
  height decimal CHECK (height > 0),
  weight decimal CHECK (weight > 0),
  activity_level text CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  goal text CHECK (goal IN ('lose', 'maintain', 'gain')),
  preference text CHECK (preference IN ('veg', 'non-veg', 'vegan')),
  target_calories integer DEFAULT 2000,
  bmi decimal,
  onboarding_completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create meals table
CREATE TABLE IF NOT EXISTS meals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text CHECK (type IN ('breakfast', 'lunch', 'snack', 'dinner')),
  calories integer NOT NULL CHECK (calories >= 0),
  protein decimal DEFAULT 0,
  carbs decimal DEFAULT 0,
  fat decimal DEFAULT 0,
  ingredients jsonb DEFAULT '[]'::jsonb,
  steps text[] DEFAULT ARRAY[]::text[],
  prep_time integer DEFAULT 0,
  image_url text,
  is_veg boolean DEFAULT true,
  is_vegan boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  ingredients jsonb DEFAULT '[]'::jsonb,
  steps text[] DEFAULT ARRAY[]::text[],
  calories_per_serving integer DEFAULT 0,
  servings integer DEFAULT 1,
  prep_time integer DEFAULT 0,
  cook_time integer DEFAULT 0,
  image_url text,
  is_veg boolean DEFAULT true,
  is_vegan boolean DEFAULT false,
  category text CHECK (category IN ('main-course', 'snack', 'dessert', 'beverage')),
  created_at timestamptz DEFAULT now()
);

-- Create workouts table
CREATE TABLE IF NOT EXISTS workouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  type text CHECK (type IN ('cardio', 'strength', 'flexibility', 'yoga')),
  duration integer DEFAULT 0,
  sets integer,
  reps integer,
  calories_burned integer DEFAULT 0,
  difficulty text CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  image_url text,
  video_url text,
  equipment_needed text[] DEFAULT ARRAY[]::text[],
  created_at timestamptz DEFAULT now()
);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  weight decimal CHECK (weight > 0),
  water_intake integer DEFAULT 0,
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

-- Create user_meal_plan table
CREATE TABLE IF NOT EXISTS user_meal_plan (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  meal_id uuid REFERENCES meals(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  meal_type text CHECK (meal_type IN ('breakfast', 'lunch', 'snack', 'dinner')),
  is_completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date, meal_type)
);

-- Create favorite_meals table
CREATE TABLE IF NOT EXISTS favorite_meals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  meal_id uuid REFERENCES meals(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, meal_id)
);

-- Create favorite_recipes table
CREATE TABLE IF NOT EXISTS favorite_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, recipe_id)
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_meal_plan ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorite_meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorite_recipes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies for meals (public read)
CREATE POLICY "Anyone can view meals"
  ON meals FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for recipes (public read)
CREATE POLICY "Anyone can view recipes"
  ON recipes FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for workouts (public read)
CREATE POLICY "Anyone can view workouts"
  ON workouts FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for user_progress
CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON user_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for user_meal_plan
CREATE POLICY "Users can view own meal plan"
  ON user_meal_plan FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meal plan"
  ON user_meal_plan FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own meal plan"
  ON user_meal_plan FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own meal plan"
  ON user_meal_plan FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for favorite_meals
CREATE POLICY "Users can view own favorite meals"
  ON favorite_meals FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorite meals"
  ON favorite_meals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorite meals"
  ON favorite_meals FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for favorite_recipes
CREATE POLICY "Users can view own favorite recipes"
  ON favorite_recipes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorite recipes"
  ON favorite_recipes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorite recipes"
  ON favorite_recipes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_progress_user_date ON user_progress(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_user_meal_plan_user_date ON user_meal_plan(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_meals_type ON meals(type);
CREATE INDEX IF NOT EXISTS idx_recipes_category ON recipes(category);
CREATE INDEX IF NOT EXISTS idx_workouts_type ON workouts(type);