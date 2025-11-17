import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../lib/supabase';
import { Recipe } from '../../types';

interface RecipesState {
  recipes: Recipe[];
  currentRecipe: Recipe | null;
  favorites: string[];
  loading: boolean;
  error: string | null;
}

const initialState: RecipesState = {
  recipes: [],
  currentRecipe: null,
  favorites: [],
  loading: false,
  error: null,
};

export const fetchRecipes = createAsyncThunk('recipes/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase.from('recipes').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchRecipeById = createAsyncThunk('recipes/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase.from('recipes').select('*').eq('id', id).single();
    if (error) throw error;
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchFavoriteRecipes = createAsyncThunk('recipes/fetchFavorites', async (userId: string, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase
      .from('favorite_recipes')
      .select('recipe_id')
      .eq('user_id', userId);
    if (error) throw error;
    return data.map((item) => item.recipe_id);
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const toggleFavoriteRecipe = createAsyncThunk(
  'recipes/toggleFavorite',
  async ({ userId, recipeId, isFavorite }: { userId: string; recipeId: string; isFavorite: boolean }, { rejectWithValue }) => {
    try {
      if (isFavorite) {
        const { error } = await supabase
          .from('favorite_recipes')
          .delete()
          .eq('user_id', userId)
          .eq('recipe_id', recipeId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('favorite_recipes')
          .insert({ user_id: userId, recipe_id: recipeId });
        if (error) throw error;
      }
      return { recipeId, isFavorite };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    clearCurrentRecipe: (state) => {
      state.currentRecipe = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchRecipeById.fulfilled, (state, action) => {
        state.currentRecipe = action.payload;
      })
      .addCase(fetchFavoriteRecipes.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(toggleFavoriteRecipe.fulfilled, (state, action) => {
        const { recipeId, isFavorite } = action.payload;
        if (isFavorite) {
          state.favorites = state.favorites.filter((id) => id !== recipeId);
        } else {
          state.favorites.push(recipeId);
        }
      });
  },
});

export const { clearCurrentRecipe } = recipesSlice.actions;
export default recipesSlice.reducer;
