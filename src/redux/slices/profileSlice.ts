import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../lib/supabase';
import { Profile } from '../../types';

interface ProfileState {
  profile: Profile | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: null,
  loading: false,
  error: null,
};

export const fetchProfile = createAsyncThunk('profile/fetch', async (userId: string, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const createProfile = createAsyncThunk(
  'profile/create',
  async (profileData: Partial<Profile>, { rejectWithValue }) => {
    try {
      const bmi = profileData.weight && profileData.height
        ? (profileData.weight / Math.pow(profileData.height / 100, 2)).toFixed(1)
        : 0;

      let targetCalories = 2000;
      if (profileData.weight && profileData.height && profileData.age && profileData.gender) {
        const bmr = profileData.gender === 'male'
          ? 10 * profileData.weight + 6.25 * profileData.height - 5 * profileData.age + 5
          : 10 * profileData.weight + 6.25 * profileData.height - 5 * profileData.age - 161;

        const activityMultiplier = {
          sedentary: 1.2,
          light: 1.375,
          moderate: 1.55,
          active: 1.725,
          very_active: 1.9,
        }[profileData.activity_level || 'moderate'];

        targetCalories = Math.round(bmr * activityMultiplier);

        if (profileData.goal === 'lose') {
          targetCalories -= 500;
        } else if (profileData.goal === 'gain') {
          targetCalories += 500;
        }
      }

      const { data, error } = await supabase
        .from('profiles')
        .insert({
          ...profileData,
          bmi: parseFloat(bmi as string),
          target_calories: targetCalories,
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProfile = createAsyncThunk(
  'profile/update',
  async ({ userId, updates }: { userId: string; updates: Partial<Profile> }, { rejectWithValue }) => {
    try {
      let bmi = updates.bmi;
      let targetCalories = updates.target_calories;

      if (updates.weight || updates.height) {
        const { data: currentProfile } = await supabase.from('profiles').select('*').eq('id', userId).single();

        const weight = updates.weight || currentProfile?.weight;
        const height = updates.height || currentProfile?.height;

        if (weight && height) {
          bmi = parseFloat((weight / Math.pow(height / 100, 2)).toFixed(1));
        }
      }

      const { data, error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          bmi,
          target_calories: targetCalories,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
