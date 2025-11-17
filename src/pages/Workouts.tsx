import { useEffect, useState } from 'react';
import { Activity, Clock, Flame, Dumbbell } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchWorkouts } from '../redux/slices/workoutsSlice';
import { Layout } from '../components/Layout';

export const Workouts = () => {
  const dispatch = useAppDispatch();
  const { workouts, loading } = useAppSelector((state) => state.workouts);
  const [filterType, setFilterType] = useState<'all' | 'cardio' | 'strength' | 'flexibility' | 'yoga'>('all');

  useEffect(() => {
    dispatch(fetchWorkouts());
  }, [dispatch]);

  const filteredWorkouts = workouts.filter(
    (workout) => filterType === 'all' || workout.type === filterType
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-orange-100 text-orange-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'cardio':
        return <Activity className="w-5 h-5" />;
      case 'strength':
        return <Dumbbell className="w-5 h-5" />;
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Workout Routines</h1>
          <p className="text-gray-600">Home-friendly exercises to achieve your fitness goals</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'All Workouts' },
              { value: 'cardio', label: 'Cardio' },
              { value: 'strength', label: 'Strength' },
              { value: 'flexibility', label: 'Flexibility' },
              { value: 'yoga', label: 'Yoga' },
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

        {loading ? (
          <div className="flex items-center justify-center min-h-[40vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
          </div>
        ) : filteredWorkouts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkouts.map((workout) => (
              <div
                key={workout.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="relative h-48 bg-gradient-to-br from-green-100 to-orange-100 flex items-center justify-center">
                  {workout.image_url ? (
                    <img
                      src={workout.image_url}
                      alt={workout.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-6xl">💪</span>
                  )}
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(
                        workout.difficulty
                      )}`}
                    >
                      {workout.difficulty.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold uppercase flex items-center gap-1">
                      {getTypeIcon(workout.type)}
                      {workout.type}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{workout.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{workout.description}</p>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                        <Clock className="w-4 h-4" />
                      </div>
                      <p className="text-lg font-bold text-gray-900">{workout.duration}</p>
                      <p className="text-xs text-gray-600">minutes</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                        <Flame className="w-4 h-4" />
                      </div>
                      <p className="text-lg font-bold text-gray-900">{workout.calories_burned}</p>
                      <p className="text-xs text-gray-600">calories</p>
                    </div>
                  </div>

                  {workout.type === 'strength' && workout.sets && workout.reps && (
                    <div className="bg-orange-50 rounded-lg p-3 mb-4">
                      <p className="text-sm text-center font-semibold text-orange-900">
                        {workout.sets} sets × {workout.reps} reps
                      </p>
                    </div>
                  )}

                  {workout.equipment_needed && workout.equipment_needed.length > 0 && (
                    <div className="border-t border-gray-100 pt-3">
                      <p className="text-xs text-gray-500 mb-1">Equipment needed:</p>
                      <div className="flex flex-wrap gap-1">
                        {workout.equipment_needed.map((equipment, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {equipment}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-600">No workouts found for this category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};
