import { Link } from 'react-router-dom';
import { Activity, Apple, TrendingUp, Utensils } from 'lucide-react';

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      <nav className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Apple className="w-8 h-8 text-green-600" />
          <span className="text-2xl font-bold text-gray-800">Healthify</span>
        </div>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="px-6 py-2 text-green-600 font-medium hover:text-green-700 transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition shadow-md"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Personal
            <span className="text-green-600"> Indian Diet </span>
            & Fitness Tracker
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Achieve your health goals with personalized meal plans, workout routines, and progress tracking designed for Indian lifestyles.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg text-lg font-semibold hover:from-green-700 hover:to-green-800 transition shadow-lg"
          >
            Start Your Journey
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Utensils className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Personalized Meals</h3>
            <p className="text-gray-600">
              Get daily meal plans tailored to your dietary preferences - veg, non-veg, or vegan.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Apple className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Indian Recipes</h3>
            <p className="text-gray-600">
              Discover healthy Indian recipes with detailed nutrition information and cooking steps.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Home Workouts</h3>
            <p className="text-gray-600">
              Follow simple, effective workout routines that you can do at home without equipment.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Track Progress</h3>
            <p className="text-gray-600">
              Monitor your weight, water intake, and see your progress with visual charts.
            </p>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 text-center text-gray-600 border-t mt-20">
        <p>© 2025 Healthify. Your journey to better health starts here.</p>
      </footer>
    </div>
  );
};
