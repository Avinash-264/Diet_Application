import { useEffect, useState } from 'react';
import { RefreshCw, Check, Clock } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchTodayMealPlan, toggleMealComplete, swapMeal, generateMealPlan, fetchDailyNutrition } from '../redux/slices/mealsSlice';
import { Layout } from '../components/Layout';

export const Meals = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { profile } = useAppSelector((state) => state.profile);
  const { todayMealPlan, dailyNutrition } = useAppSelector((state) => state.meals);
  const [refreshing, setRefreshing] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      dispatch(fetchTodayMealPlan(user.id));
      dispatch(fetchDailyNutrition(user.id));
    }
  }, [dispatch, user]);

  const handleToggleComplete = async (planId: string, isCompleted: boolean, meal: any) => {
    await dispatch(toggleMealComplete({
      planId,
      isCompleted,
      userId: user!.id,
      mealData: meal ? {
        calories: meal.calories,
        protein: meal.protein,
        carbs: meal.carbs,
        fat: meal.fat
      } : undefined
    }));
    setTimeout(() => {
      if (user) {
        dispatch(fetchTodayMealPlan(user.id));
        dispatch(fetchDailyNutrition(user.id));
      }
    }, 300);
  };

  const handleSwapMeal = async (planId: string, mealType: string) => {
    if (!profile) return;
    setRefreshing(planId);
    await dispatch(swapMeal({ planId, mealType, preference: profile.preference }));
    setTimeout(() => {
      if (user) dispatch(fetchTodayMealPlan(user.id));
      setRefreshing(null);
    }, 500);
  };

  const handleGenerateNewPlan = async () => {
    if (!user || !profile) return;
    const result = await dispatch(generateMealPlan({ userId: user.id, preference: profile.preference }));
    if (generateMealPlan.fulfilled.match(result)) {
      setTimeout(() => {
        dispatch(fetchTodayMealPlan(user.id));
      }, 300);
    }
  };

  const totalCalories = todayMealPlan.reduce((sum, plan) => sum + (plan.meal?.calories || 0), 0);
  const consumedCalories = dailyNutrition?.calories || 0;
  const consumedProtein = dailyNutrition?.protein || 0;
  const consumedCarbs = dailyNutrition?.carbs || 0;
  const consumedFat = dailyNutrition?.fat || 0;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Today's Meal Plan</h1>
            <p className="text-gray-600">
              Available: <span className="font-semibold text-green-600">{totalCalories} calories</span>
              {consumedCalories > 0 && (
                <span className="ml-4">Consumed: <span className="font-semibold text-orange-600">{consumedCalories} calories</span></span>
              )}
            </p>
          </div>
          <button
            onClick={handleGenerateNewPlan}
            className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition shadow-md flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Generate New Plan
          </button>
        </div>

        {consumedCalories > 0 && (
          <div className="bg-gradient-to-r from-green-50 to-orange-50 rounded-xl p-6 mb-8 border border-green-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Nutrition Summary (Consumed)</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-green-600">{consumedCalories}</p>
                <p className="text-xs text-gray-600 mt-1">Calories</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-blue-600">{consumedProtein.toFixed(1)}</p>
                <p className="text-xs text-gray-600 mt-1">Protein (g)</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-orange-600">{consumedCarbs.toFixed(1)}</p>
                <p className="text-xs text-gray-600 mt-1">Carbs (g)</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-yellow-600">{consumedFat.toFixed(1)}</p>
                <p className="text-xs text-gray-600 mt-1">Fat (g)</p>
              </div>
            </div>
          </div>
        )}

        {todayMealPlan.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {todayMealPlan.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-xl shadow-md border-2 transition ${
                  plan.is_completed ? 'border-green-500 bg-green-50' : 'border-gray-100'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold uppercase">
                          {plan.meal_type}
                        </span>
                        {plan.is_completed && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            Completed
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{plan.meal?.name}</h3>
                    </div>
                  </div>

                  {plan.meal && (
                    <>
                      <div className="mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                          <Clock className="w-4 h-4" />
                          <span>{plan.meal.prep_time} min</span>
                          {plan.meal.is_veg && (
                            <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">
                              {plan.meal.is_vegan ? 'Vegan' : 'Veg'}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-4 gap-3 mb-4">
                          <div className="bg-gray-50 rounded-lg p-3 text-center">
                            <p className="text-2xl font-bold text-gray-900">{plan.meal.calories}</p>
                            <p className="text-xs text-gray-600">Calories</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 text-center">
                            <p className="text-2xl font-bold text-gray-900">{plan.meal.protein.toFixed(0)}</p>
                            <p className="text-xs text-gray-600">Protein (g)</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 text-center">
                            <p className="text-2xl font-bold text-gray-900">{plan.meal.carbs.toFixed(0)}</p>
                            <p className="text-xs text-gray-600">Carbs (g)</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 text-center">
                            <p className="text-2xl font-bold text-gray-900">{plan.meal.fat.toFixed(0)}</p>
                            <p className="text-xs text-gray-600">Fat (g)</p>
                          </div>
                        </div>

                        {plan.meal.ingredients && Array.isArray(plan.meal.ingredients) && plan.meal.ingredients.length > 0 && (
                          <div className="mb-4">
                            <h4 className="font-semibold text-gray-900 mb-2">Ingredients:</h4>
                            <ul className="space-y-1">
                              {plan.meal.ingredients.map((ing: any, idx: number) => (
                                <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                                  <span className="text-green-600 mt-1">•</span>
                                  <span>
                                    {ing.name} {ing.quantity && `- ${ing.quantity}`}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => handleToggleComplete(plan.id, plan.is_completed, plan.meal)}
                          className={`flex-1 py-2.5 rounded-lg font-medium transition ${
                            plan.is_completed
                              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              : 'bg-green-600 text-white hover:bg-green-700'
                          }`}
                        >
                          {plan.is_completed ? 'Mark Incomplete' : 'Mark Complete'}
                        </button>
                        <button
                          onClick={() => handleSwapMeal(plan.id, plan.meal_type)}
                          disabled={refreshing === plan.id}
                          className="px-4 py-2.5 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition disabled:opacity-50"
                        >
                          {refreshing === plan.id ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-gray-600"></div>
                          ) : (
                            <RefreshCw className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-600 mb-4">No meal plan for today yet.</p>
            <button
              onClick={handleGenerateNewPlan}
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Generate Meal Plan
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};
