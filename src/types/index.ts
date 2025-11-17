export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number;
  weight: number;
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose' | 'maintain' | 'gain';
  preference: 'veg' | 'non-veg' | 'vegan';
  target_calories: number;
  bmi: number;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: { name: string; quantity: string }[];
  steps: string[];
  prep_time: number;
  image_url: string;
  is_veg: boolean;
  is_vegan: boolean;
  created_at: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: { name: string; quantity: string }[];
  steps: string[];
  calories_per_serving: number;
  servings: number;
  prep_time: number;
  cook_time: number;
  image_url: string;
  is_veg: boolean;
  is_vegan: boolean;
  category: 'main-course' | 'snack' | 'dessert' | 'beverage';
  created_at: string;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  type: 'cardio' | 'strength' | 'flexibility' | 'yoga';
  duration: number;
  sets?: number;
  reps?: number;
  calories_burned: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  image_url: string;
  video_url?: string;
  equipment_needed: string[];
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  date: string;
  weight: number;
  water_intake: number;
  notes?: string;
  created_at: string;
}

export interface UserMealPlan {
  id: string;
  user_id: string;
  meal_id: string;
  date: string;
  meal_type: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  is_completed: boolean;
  created_at: string;
  meal?: Meal;
}
