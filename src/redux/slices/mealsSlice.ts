import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../lib/supabase';
import { Meal, UserMealPlan } from '../../types';

interface DailyNutrition {
  id: string;
  user_id: string;
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  created_at: string;
  updated_at: string;
}

interface MealsState {
  meals: Meal[];
  todayMealPlan: UserMealPlan[];
  dailyNutrition: DailyNutrition | null;
  loading: boolean;
  error: string | null;
}

const initialState: MealsState = {
  meals: [],
  todayMealPlan: [],
  dailyNutrition: null,
  loading: false,
  error: null,
};

export const fetchMeals = createAsyncThunk('meals/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase.from('meals').select('*').order('type');
    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchTodayMealPlan = createAsyncThunk('meals/fetchTodayPlan', async (userId: string, { rejectWithValue }) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('user_meal_plan')
      .select('*, meal:meals(*)')
      .eq('user_id', userId)
      .eq('date', today);

    if (error) throw error;
    return data || [];
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchDailyNutrition = createAsyncThunk('meals/fetchDailyNutrition', async (userId: string, { rejectWithValue }) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('daily_nutrition')
      .select('*')
      .eq('user_id', userId)
      .eq('date', today)
      .maybeSingle();

    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const generateMealPlan = createAsyncThunk(
  'meals/generate',
  async ({ userId, preference }: { userId: string; preference: string }, { rejectWithValue }) => {
    try {
      const today = new Date().toISOString().split('T')[0];

      const { data: existingPlan } = await supabase
        .from('user_meal_plan')
        .select('*')
        .eq('user_id', userId)
        .eq('date', today);

      if (existingPlan && existingPlan.length > 0) {
        await supabase
          .from('user_meal_plan')
          .delete()
          .eq('user_id', userId)
          .eq('date', today);
      }

      let query = supabase.from('meals').select('*');
      if (preference === 'veg') {
        query = query.eq('is_veg', true);
      } else if (preference === 'vegan') {
        query = query.eq('is_vegan', true);
      }

      const { data: meals, error: mealsError } = await query;
      if (mealsError) throw mealsError;

      if (!meals || meals.length === 0) {
        throw new Error('No meals available for your preference');
      }

      const mealTypes = ['breakfast', 'lunch', 'snack', 'dinner'];
      const mealPlan = [];

      for (const type of mealTypes) {
        const mealsOfType = meals.filter((m) => m.type === type);
        if (mealsOfType.length > 0) {
          const randomMeal = mealsOfType[Math.floor(Math.random() * mealsOfType.length)];
          mealPlan.push({
            user_id: userId,
            meal_id: randomMeal.id,
            date: today,
            meal_type: type,
            is_completed: false,
          });
        }
      }

      const { data, error } = await supabase.from('user_meal_plan').insert(mealPlan).select();
      if (error) throw error;

      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const toggleMealComplete = createAsyncThunk(
  'meals/toggleComplete',
  async (
    { planId, isCompleted, userId, mealData }: { planId: string; isCompleted: boolean; userId: string; mealData?: any },
    { rejectWithValue }
  ) => {
    try {
      const today = new Date().toISOString().split('T')[0];

      await supabase
        .from('user_meal_plan')
        .update({ is_completed: !isCompleted })
        .eq('id', planId);

      if (!mealData) return planId;

      if (!isCompleted) {
        const { data: existingNutrition } = await supabase
          .from('daily_nutrition')
          .select('*')
          .eq('user_id', userId)
          .eq('date', today)
          .maybeSingle();

        if (existingNutrition) {
          await supabase
            .from('daily_nutrition')
            .update({
              calories: existingNutrition.calories + mealData.calories,
              protein: existingNutrition.protein + mealData.protein,
              carbs: existingNutrition.carbs + mealData.carbs,
              fat: existingNutrition.fat + mealData.fat,
              updated_at: new Date().toISOString(),
            })
            .eq('user_id', userId)
            .eq('date', today);
        } else {
          await supabase.from('daily_nutrition').insert({
            user_id: userId,
            date: today,
            calories: mealData.calories,
            protein: mealData.protein,
            carbs: mealData.carbs,
            fat: mealData.fat,
          });
        }
      } else {
        const { data: existingNutrition } = await supabase
          .from('daily_nutrition')
          .select('*')
          .eq('user_id', userId)
          .eq('date', today)
          .maybeSingle();

        if (existingNutrition) {
          await supabase
            .from('daily_nutrition')
            .update({
              calories: Math.max(0, existingNutrition.calories - mealData.calories),
              protein: Math.max(0, existingNutrition.protein - mealData.protein),
              carbs: Math.max(0, existingNutrition.carbs - mealData.carbs),
              fat: Math.max(0, existingNutrition.fat - mealData.fat),
              updated_at: new Date().toISOString(),
            })
            .eq('user_id', userId)
            .eq('date', today);
        }
      }

      return planId;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const swapMeal = createAsyncThunk(
  'meals/swap',
  async ({ planId, mealType, preference }: { planId: string; mealType: string; preference: string }, { rejectWithValue }) => {
    try {
      let query = supabase.from('meals').select('*').eq('type', mealType);
      if (preference === 'veg') {
        query = query.eq('is_veg', true);
      } else if (preference === 'vegan') {
        query = query.eq('is_vegan', true);
      }

      const { data: meals } = await query;
      if (!meals || meals.length === 0) return;

      const randomMeal = meals[Math.floor(Math.random() * meals.length)];

      const { error } = await supabase
        .from('user_meal_plan')
        .update({ meal_id: randomMeal.id })
        .eq('id', planId);

      if (error) throw error;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const mealsSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeals.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMeals.fulfilled, (state, action) => {
        state.loading = false;
        state.meals = action.payload;
      })
      .addCase(fetchMeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchTodayMealPlan.fulfilled, (state, action) => {
        state.todayMealPlan = action.payload;
      })
      .addCase(fetchDailyNutrition.fulfilled, (state, action) => {
        state.dailyNutrition = action.payload;
      })
      .addCase(generateMealPlan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateMealPlan.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(generateMealPlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default mealsSlice.reducer;
