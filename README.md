# Healthify - Personalized Indian Diet & Fitness Tracker

A full-featured health and fitness tracking application built with React, Redux Toolkit, and Supabase. Healthify provides personalized meal plans, workout routines, and progress tracking designed specifically for Indian lifestyles.

## Features

### Authentication
- Email/password authentication with Supabase Auth
- Secure JWT-based session management
- User registration and login flows

### Onboarding & Profile
- Complete user profile setup with:
  - Personal details (name, age, gender, height, weight)
  - Activity level selection
  - Dietary goals (lose, maintain, or gain weight)
  - Food preferences (veg, non-veg, vegan)
- Automatic BMI calculation
- Personalized calorie target based on user data
- Editable profile settings

### Dashboard
- Overview of health metrics (BMI, daily calorie target, protein intake)
- Today's meal plan at a glance
- Progress summary
- Quick access to all features

### Meal Planning
- Auto-generated daily meal plans based on preferences
- Breakfast, lunch, snack, and dinner recommendations
- Detailed nutritional information (calories, protein, carbs, fat)
- Ingredient lists and preparation instructions
- Swap individual meals for variety
- Mark meals as completed
- Generate new meal plans anytime

### Recipe Collection
- Extensive library of Indian recipes
- Search and filter by dietary preference (veg/non-veg/vegan)
- Detailed recipe pages with:
  - Ingredients with quantities
  - Step-by-step cooking instructions
  - Prep and cook times
  - Serving information
  - Calorie count per serving
- Save favorite recipes
- Recipe categories (main-course, snack, dessert, beverage)

### Workout Routines
- Home-friendly exercise library
- Filter by workout type (cardio, strength, flexibility, yoga)
- Difficulty levels (beginner, intermediate, advanced)
- Exercise details including:
  - Duration
  - Sets and reps (for strength training)
  - Calories burned
  - Equipment needed
  - Exercise descriptions

### Progress Tracking
- Log daily weight and water intake
- Visual progress charts using Recharts
- Weight trend tracking over time
- Water intake monitoring
- Add notes to progress entries
- Complete progress history

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Recharts** - Data visualization
- **Lucide React** - Icons

### Backend & Database
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Row Level Security (RLS)
- **Supabase Client** - API integration

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   cd healthify-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   The `.env` file should contain your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup**

   The database schema and sample data are already set up via migrations. The database includes:
   - User profiles table
   - Meals library (20+ Indian meals)
   - Recipes collection (15+ recipes)
   - Workouts library (12+ exercises)
   - Progress tracking tables
   - User meal plans
   - Favorites

5. **Run the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

6. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
/src
  /components       # Reusable UI components
    Layout.tsx      # Main layout with navigation
    PrivateRoute.tsx # Protected route wrapper
  /lib              # Library configurations
    supabase.ts     # Supabase client setup
  /pages            # Page components
    Landing.tsx     # Landing page
    Login.tsx       # Login page
    Register.tsx    # Registration page
    Onboarding.tsx  # User onboarding flow
    Dashboard.tsx   # Main dashboard
    Meals.tsx       # Meal planning page
    Recipes.tsx     # Recipe list
    RecipeDetail.tsx # Individual recipe view
    Workouts.tsx    # Workout library
    Progress.tsx    # Progress tracking
    Profile.tsx     # User profile & settings
  /redux            # Redux state management
    /slices         # Redux slices
      authSlice.ts  # Authentication state
      profileSlice.ts # User profile state
      mealsSlice.ts # Meals & meal plans state
      recipesSlice.ts # Recipes & favorites state
      workoutsSlice.ts # Workouts state
      progressSlice.ts # Progress tracking state
    hooks.ts        # Typed Redux hooks
    store.ts        # Redux store configuration
  /types            # TypeScript type definitions
    index.ts        # Shared types
  App.tsx           # Main app component with routing
  main.tsx          # App entry point
  index.css         # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Type check with TypeScript

## Key Features Implementation

### BMI & Calorie Calculation
The app automatically calculates:
- BMI from height and weight
- Daily calorie target using Mifflin-St Jeor equation
- Adjustments based on activity level and goals

### Meal Plan Generation
- Filters meals by dietary preference
- Randomly selects balanced meals for each meal type
- Creates personalized daily plans
- Allows swapping individual meals

### Row Level Security
All user data is protected with Supabase RLS policies:
- Users can only access their own data
- Meals, recipes, and workouts are publicly readable
- Progress entries are private to each user

### Progress Visualization
Uses Recharts to display:
- Weight trends over time
- Water intake patterns
- Clear visual feedback on health journey

## Sample Data

The app comes with pre-populated sample data:
- **20+ Meals**: Including breakfast items (Poha, Upma, Idli), lunch options (Dal Tadka, Rajma, Biryani), snacks (Samosa, Dhokla), and dinner choices
- **15+ Recipes**: Detailed Indian recipes with complete instructions
- **12+ Workouts**: Home-friendly exercises across all categories

## Design Philosophy

- **Clean & Modern UI**: Professional design with green/orange theme
- **Mobile Responsive**: Optimized for all screen sizes
- **User-Centric**: Intuitive navigation and clear information hierarchy
- **Indian Context**: Culturally relevant food choices and measurements
- **Data Privacy**: Secure authentication and data protection

## Security Features

- JWT-based authentication
- Row Level Security on all tables
- Secure password hashing
- Protected API routes
- Input validation

## Future Enhancements

Potential features for future releases:
- Meal planning calendar
- Recipe rating and reviews
- Workout video demonstrations
- Social features and challenges
- Nutrition tracking improvements
- Integration with fitness devices
- Meal prep planning

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as a demonstration application.

## Support

For issues or questions, please check the documentation or create an issue in the repository.

---

Built with ❤️ for the health-conscious Indian community
