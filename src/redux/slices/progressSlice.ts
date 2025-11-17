import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../lib/supabase';
import { UserProgress } from '../../types';

interface ProgressState {
  progressData: UserProgress[];
  loading: boolean;
  error: string | null;
}

const initialState: ProgressState = {
  progressData: [],
  loading: false,
  error: null,
};

export const fetchProgress = createAsyncThunk('progress/fetchAll', async (userId: string, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(30);

    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const addProgress = createAsyncThunk(
  'progress/add',
  async (progressData: Partial<UserProgress>, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .upsert(progressData, { onConflict: 'user_id,date' })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProgress.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProgress.fulfilled, (state, action) => {
        state.loading = false;
        state.progressData = action.payload;
      })
      .addCase(fetchProgress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addProgress.fulfilled, (state, action) => {
        const index = state.progressData.findIndex((p) => p.date === action.payload.date);
        if (index !== -1) {
          state.progressData[index] = action.payload;
        } else {
          state.progressData.unshift(action.payload);
        }
      });
  },
});

export default progressSlice.reducer;
