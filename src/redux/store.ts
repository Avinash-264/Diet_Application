import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import profileReducer from './slices/profileSlice';
import mealsReducer from './slices/mealsSlice';
import recipesReducer from './slices/recipesSlice';
import workoutsReducer from './slices/workoutsSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    meals: mealsReducer,
    recipes: recipesReducer,
    workouts: workoutsReducer,
    progress: progressReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
