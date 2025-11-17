import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Users, Heart, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchRecipes, fetchFavoriteRecipes, toggleFavoriteRecipe } from '../redux/slices/recipesSlice';
import { Layout } from '../components/Layout';

export const Recipes = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const { recipes, favorites } = useAppSelector((state) => state.recipes);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'veg' | 'vegan' | 'non-veg'>('all');

  useEffect(() => {
    dispatch(fetchRecipes());
    if (user) {
      dispatch(fetchFavoriteRecipes(user.id));
    }
  }, [dispatch, user]);

  const handleToggleFavorite = (recipeId: string) => {
    if (!user) return;
    const isFavorite = favorites.includes(recipeId);
    dispatch(toggleFavoriteRecipe({ userId: user.id, recipeId, isFavorite }));
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === 'all' ||
      (filterType === 'veg' && recipe.is_veg && !recipe.is_vegan) ||
      (filterType === 'vegan' && recipe.is_vegan) ||
      (filterType === 'non-veg' && !recipe.is_veg);
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Recipe Collection</h1>
          <p className="text-gray-600">Discover healthy Indian recipes for your meals</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search recipes..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-2">
              {[
                { value: 'all', label: 'All' },
                { value: 'veg', label: 'Vegetarian' },
                { value: 'vegan', label: 'Vegan' },
                { value: 'non-veg', label: 'Non-Veg' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setFilterType(filter.value as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    filterType === filter.value
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => {
              const isFavorite = favorites.includes(recipe.id);
              return (
                <div
                  key={recipe.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer group"
                >
                  <div
                    onClick={() => navigate(`/recipes/${recipe.id}`)}
                    className="relative h-48 bg-gradient-to-br from-orange-100 to-green-100 flex items-center justify-center"
                  >
                    {recipe.image_url ? (
                      <img
                        src={recipe.image_url}
                        alt={recipe.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-6xl">🍽️</span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(recipe.id);
                      }}
                      className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      {recipe.is_vegan ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                          VEGAN
                        </span>
                      ) : recipe.is_veg ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                          VEG
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold">
                          NON-VEG
                        </span>
                      )}
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold uppercase">
                        {recipe.category.replace('-', ' ')}
                      </span>
                    </div>

                    <h3
                      onClick={() => navigate(`/recipes/${recipe.id}`)}
                      className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition"
                    >
                      {recipe.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{recipe.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{recipe.prep_time + recipe.cook_time} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{recipe.servings} servings</span>
                      </div>
                      <div className="font-semibold text-green-600">
                        {recipe.calories_per_serving} cal
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-600">No recipes found matching your criteria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};
