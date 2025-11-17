import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Flame, Heart } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchRecipeById, clearCurrentRecipe, toggleFavoriteRecipe, fetchFavoriteRecipes } from '../redux/slices/recipesSlice';
import { Layout } from '../components/Layout';

export const RecipeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { currentRecipe, favorites } = useAppSelector((state) => state.recipes);

  useEffect(() => {
    if (id) {
      dispatch(fetchRecipeById(id));
    }
    if (user) {
      dispatch(fetchFavoriteRecipes(user.id));
    }
    return () => {
      dispatch(clearCurrentRecipe());
    };
  }, [dispatch, id, user]);

  if (!currentRecipe) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
        </div>
      </Layout>
    );
  }

  const isFavorite = favorites.includes(currentRecipe.id);

  const handleToggleFavorite = () => {
    if (!user) return;
    dispatch(toggleFavoriteRecipe({ userId: user.id, recipeId: currentRecipe.id, isFavorite }));
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/recipes')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Recipes
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative h-64 md:h-96 bg-gradient-to-br from-orange-100 to-green-100 flex items-center justify-center">
            {currentRecipe.image_url ? (
              <img
                src={currentRecipe.image_url}
                alt={currentRecipe.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-8xl">🍽️</span>
            )}
          </div>

          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  {currentRecipe.is_vegan ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      VEGAN
                    </span>
                  ) : currentRecipe.is_veg ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      VEG
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                      NON-VEG
                    </span>
                  )}
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold uppercase">
                    {currentRecipe.category.replace('-', ' ')}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  {currentRecipe.title}
                </h1>
                <p className="text-gray-600">{currentRecipe.description}</p>
              </div>

              <button
                onClick={handleToggleFavorite}
                className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition flex-shrink-0 ml-4"
              >
                <Heart
                  className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-6 bg-gray-50 rounded-lg">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-1">
                  <Clock className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{currentRecipe.prep_time}</p>
                <p className="text-sm text-gray-600">Prep (min)</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-1">
                  <Clock className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{currentRecipe.cook_time}</p>
                <p className="text-sm text-gray-600">Cook (min)</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-1">
                  <Users className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{currentRecipe.servings}</p>
                <p className="text-sm text-gray-600">Servings</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-1">
                  <Flame className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{currentRecipe.calories_per_serving}</p>
                <p className="text-sm text-gray-600">Calories</p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
              <div className="bg-green-50 rounded-lg p-6">
                <ul className="space-y-3">
                  {currentRecipe.ingredients && Array.isArray(currentRecipe.ingredients) && currentRecipe.ingredients.map((ing: any, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-gray-800">
                        <span className="font-semibold">{ing.name}</span>
                        {ing.quantity && <span className="text-gray-600"> - {ing.quantity}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
              <div className="space-y-6">
                {currentRecipe.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-800 leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
