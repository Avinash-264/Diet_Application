import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../lib/supabase';
import { Workout } from '../../types';

interface WorkoutsState {
  workouts: Workout[];
  loading: boolean;
  error: string | null;
}

const initialState: WorkoutsState = {
  workouts: [],
  loading: false,
  error: null,
};

export const fetchWorkouts = createAsyncThunk('workouts/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase.from('workouts').select('*').order('type');
    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkouts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWorkouts.fulfilled, (state, action) => {
        state.loading = false;
        state.workouts = action.payload;
      })
      .addCase(fetchWorkouts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default workoutsSlice.reducer;
