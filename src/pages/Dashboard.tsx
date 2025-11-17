import { useEffect } from 'react';
import { Target, TrendingUp, Flame, Droplets } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProfile } from '../redux/slices/profileSlice';
import { fetchTodayMealPlan, generateMealPlan, fetchDailyNutrition } from '../redux/slices/mealsSlice';
import { Layout } from '../components/Layout';

export const Dashboard = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { profile } = useAppSelector((state) => state.profile);
  const { todayMealPlan, dailyNutrition } = useAppSelector((state) => state.meals);

  useEffect(() => {
    if (user) {
      dispatch(fetchProfile(user.id));
      dispatch(fetchTodayMealPlan(user.id));
      dispatch(fetchDailyNutrition(user.id));
    }
  }, [dispatch, user]);

  useEffect(() => {
    if (profile && user && todayMealPlan.length === 0) {
      dispatch(generateMealPlan({ userId: user.id, preference: profile.preference }));
      setTimeout(() => {
        dispatch(fetchTodayMealPlan(user.id));
      }, 500);
    }
  }, [profile, user, todayMealPlan, dispatch]);

  if (!profile) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
        </div>
      </Layout>
    );
  }

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: 'text-orange-600' };
    if (bmi < 25) return { text: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { text: 'Overweight', color: 'text-orange-600' };
    return { text: 'Obese', color: 'text-red-600' };
  };

  const bmiCategory = getBMICategory(profile.bmi);

  const totalCalories = todayMealPlan.reduce((sum, plan) => sum + (plan.meal?.calories || 0), 0);
  const totalProtein = todayMealPlan.reduce((sum, plan) => sum + (plan.meal?.protein || 0), 0);

  const consumedCalories = dailyNutrition?.calories || 0;
  const consumedProtein = dailyNutrition?.protein || 0;
  const consumedCarbs = dailyNutrition?.carbs || 0;
  const consumedFat = dailyNutrition?.fat || 0;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {profile.name}! 👋
          </h1>
          <p className="text-gray-600">Here's your health overview for today</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">BMI</h3>
            <p className="text-3xl font-bold text-gray-900 mb-1">{profile.bmi}</p>
            <p className={`text-sm font-medium ${bmiCategory.color}`}>{bmiCategory.text}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Daily Goal</h3>
            <p className="text-3xl font-bold text-gray-900 mb-1">{profile.target_calories}</p>
            <p className="text-sm text-gray-600">calories</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Consumed Today</h3>
            <p className="text-3xl font-bold text-gray-900 mb-1">{consumedCalories}</p>
            <p className="text-sm text-gray-600">calories logged</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Protein Consumed</h3>
            <p className="text-3xl font-bold text-gray-900 mb-1">{consumedProtein.toFixed(0)}</p>
            <p className="text-sm text-gray-600">grams today</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Goal</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Current Weight</span>
                <span className="font-semibold text-gray-900">{profile.weight} kg</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Height</span>
                <span className="font-semibold text-gray-900">{profile.height} cm</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Objective</span>
                <span className="font-semibold text-gray-900 capitalize">
                  {profile.goal} Weight
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600">Activity Level</span>
                <span className="font-semibold text-gray-900 capitalize">
                  {profile.activity_level.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 shadow-md text-white">
            <h2 className="text-xl font-bold mb-4">Daily Nutrition Consumed</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-green-100">Calories</span>
                  <span className="font-semibold">
                    {consumedCalories} / {profile.target_calories}
                  </span>
                </div>
                <div className="w-full bg-green-800 rounded-full h-3">
                  <div
                    className="bg-white rounded-full h-3 transition-all"
                    style={{
                      width: `${Math.min((consumedCalories / profile.target_calories) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <p className="text-green-100 text-xs mb-1">Protein</p>
                  <p className="text-lg font-bold">{consumedProtein.toFixed(0)}g</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <p className="text-green-100 text-xs mb-1">Carbs</p>
                  <p className="text-lg font-bold">
                    {consumedCarbs.toFixed(0)}g
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-3 text-center">
                  <p className="text-green-100 text-xs mb-1">Fat</p>
                  <p className="text-lg font-bold">
                    {consumedFat.toFixed(0)}g
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Today's Meal Plan</h2>
          {todayMealPlan.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {todayMealPlan.map((plan) => (
                <div key={plan.id} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                    <h3 className="font-semibold text-gray-900 capitalize">{plan.meal_type}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{plan.meal?.name}</p>
                  <p className="text-xs text-gray-500">{plan.meal?.calories} cal</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">Loading your meal plan...</p>
          )}
        </div>
      </div>
    </Layout>
  );
};
