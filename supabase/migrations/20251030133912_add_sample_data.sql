/*
  # Add Sample Data for Healthify App

  ## Overview
  Populates the database with sample Indian meals, recipes, and workouts for testing and demonstration.

  ## Sample Data Added

  ### 1. Meals (20+ Indian meals)
  - Breakfast items: Poha, Upma, Idli, Paratha, etc.
  - Lunch items: Dal Tadka, Rajma, Chole, Biryani, etc.
  - Snacks: Samosa, Dhokla, Fruit Chaat, etc.
  - Dinner items: Roti with Sabzi, Khichdi, etc.

  ### 2. Recipes (15+ recipes)
  - Detailed Indian recipes with ingredients and steps
  - Mix of veg, non-veg, and vegan options
  - Various categories: main-course, snack, dessert, beverage

  ### 3. Workouts (12+ exercises)
  - Cardio, strength, flexibility, and yoga workouts
  - Home-friendly exercises
  - Different difficulty levels

  ## Important Notes
  - All sample data uses realistic calorie and macro values
  - Ingredients are stored as JSONB for flexibility
  - Workouts include equipment requirements
  - Data covers various dietary preferences (veg/non-veg/vegan)
*/

-- Sample Meals Data
INSERT INTO meals (name, type, calories, protein, carbs, fat, ingredients, steps, prep_time, is_veg, is_vegan) VALUES
('Masala Poha', 'breakfast', 250, 6, 45, 8, '[{"name": "Poha", "quantity": "1 cup"}, {"name": "Onion", "quantity": "1 medium"}, {"name": "Potato", "quantity": "1 small"}, {"name": "Peanuts", "quantity": "2 tbsp"}, {"name": "Turmeric", "quantity": "1/2 tsp"}]'::jsonb, ARRAY['Rinse poha in water and drain', 'Heat oil, add peanuts and spices', 'Add onions and potato, cook until soft', 'Add poha and mix well', 'Garnish with coriander'], 15, true, true),
('Vegetable Upma', 'breakfast', 220, 5, 40, 6, '[{"name": "Semolina", "quantity": "1 cup"}, {"name": "Mixed vegetables", "quantity": "1/2 cup"}, {"name": "Mustard seeds", "quantity": "1 tsp"}, {"name": "Curry leaves", "quantity": "few"}]'::jsonb, ARRAY['Roast semolina until golden', 'Heat oil, add mustard seeds and curry leaves', 'Add vegetables and cook', 'Add water and semolina, cook until done'], 20, true, true),
('Idli with Sambar', 'breakfast', 200, 8, 38, 3, '[{"name": "Idli batter", "quantity": "1 cup"}, {"name": "Sambar", "quantity": "1 bowl"}]'::jsonb, ARRAY['Steam idli batter for 10-12 minutes', 'Prepare sambar with lentils and vegetables', 'Serve hot idlis with sambar'], 25, true, true),
('Aloo Paratha', 'breakfast', 320, 8, 48, 12, '[{"name": "Wheat flour", "quantity": "2 cups"}, {"name": "Boiled potato", "quantity": "2 medium"}, {"name": "Spices", "quantity": "as needed"}, {"name": "Ghee", "quantity": "2 tsp"}]'::jsonb, ARRAY['Make dough with wheat flour', 'Prepare spiced potato filling', 'Roll paratha with filling inside', 'Cook on tawa with ghee until golden'], 30, true, false),
('Oats Porridge', 'breakfast', 180, 6, 30, 4, '[{"name": "Oats", "quantity": "1/2 cup"}, {"name": "Milk", "quantity": "1 cup"}, {"name": "Banana", "quantity": "1"}, {"name": "Honey", "quantity": "1 tsp"}]'::jsonb, ARRAY['Cook oats in milk', 'Add sliced banana', 'Drizzle honey on top'], 10, true, false),

('Dal Tadka', 'lunch', 280, 14, 42, 8, '[{"name": "Toor dal", "quantity": "1 cup"}, {"name": "Tomato", "quantity": "2"}, {"name": "Onion", "quantity": "1"}, {"name": "Spices", "quantity": "as needed"}]'::jsonb, ARRAY['Pressure cook dal until soft', 'Prepare tadka with ghee and spices', 'Mix tadka with dal', 'Serve hot with rice'], 30, true, true),
('Rajma Curry', 'lunch', 320, 15, 48, 9, '[{"name": "Kidney beans", "quantity": "1 cup"}, {"name": "Tomato", "quantity": "3"}, {"name": "Onion", "quantity": "2"}, {"name": "Spices", "quantity": "as needed"}]'::jsonb, ARRAY['Soak rajma overnight', 'Pressure cook until soft', 'Prepare curry with tomatoes and onions', 'Add cooked rajma and simmer'], 45, true, true),
('Chole Masala', 'lunch', 350, 16, 52, 10, '[{"name": "Chickpeas", "quantity": "1 cup"}, {"name": "Onion", "quantity": "2"}, {"name": "Tomato", "quantity": "2"}, {"name": "Chole masala", "quantity": "2 tbsp"}]'::jsonb, ARRAY['Soak and cook chickpeas', 'Make gravy with onions and tomatoes', 'Add chickpeas and chole masala', 'Simmer for 10 minutes'], 40, true, true),
('Vegetable Biryani', 'lunch', 420, 12, 68, 12, '[{"name": "Basmati rice", "quantity": "1 cup"}, {"name": "Mixed vegetables", "quantity": "2 cups"}, {"name": "Yogurt", "quantity": "1/2 cup"}, {"name": "Biryani masala", "quantity": "2 tbsp"}]'::jsonb, ARRAY['Cook rice until 70% done', 'Cook vegetables with spices', 'Layer rice and vegetables', 'Dum cook for 15 minutes'], 50, true, false),
('Paneer Tikka Masala', 'lunch', 380, 18, 22, 24, '[{"name": "Paneer", "quantity": "200g"}, {"name": "Cream", "quantity": "1/4 cup"}, {"name": "Tomato puree", "quantity": "1 cup"}, {"name": "Spices", "quantity": "as needed"}]'::jsonb, ARRAY['Marinate paneer with spices', 'Grill paneer until charred', 'Prepare masala gravy', 'Add grilled paneer to gravy'], 35, true, false),

('Samosa', 'snack', 260, 6, 32, 12, '[{"name": "Potato", "quantity": "3"}, {"name": "Peas", "quantity": "1/2 cup"}, {"name": "Maida", "quantity": "1 cup"}, {"name": "Spices", "quantity": "as needed"}]'::jsonb, ARRAY['Make dough with maida', 'Prepare spiced potato-pea filling', 'Shape samosas', 'Deep fry until golden'], 40, true, true),
('Dhokla', 'snack', 180, 5, 30, 4, '[{"name": "Besan", "quantity": "1 cup"}, {"name": "Yogurt", "quantity": "1/4 cup"}, {"name": "Eno", "quantity": "1 tsp"}, {"name": "Mustard seeds", "quantity": "1 tsp"}]'::jsonb, ARRAY['Make batter with besan and yogurt', 'Add eno and steam for 15 minutes', 'Prepare tempering with mustard seeds', 'Pour over dhokla'], 25, true, false),
('Fruit Chaat', 'snack', 120, 2, 28, 1, '[{"name": "Mixed fruits", "quantity": "2 cups"}, {"name": "Chaat masala", "quantity": "1 tsp"}, {"name": "Lemon juice", "quantity": "1 tbsp"}]'::jsonb, ARRAY['Cut fruits into bite-sized pieces', 'Mix with chaat masala and lemon juice', 'Serve fresh'], 10, true, true),
('Roasted Makhana', 'snack', 150, 4, 18, 7, '[{"name": "Makhana", "quantity": "1 cup"}, {"name": "Ghee", "quantity": "1 tsp"}, {"name": "Rock salt", "quantity": "to taste"}]'::jsonb, ARRAY['Heat ghee in pan', 'Roast makhana until crispy', 'Add salt and mix', 'Cool and serve'], 10, true, false),

('Roti with Mix Veg', 'dinner', 320, 10, 52, 8, '[{"name": "Whole wheat roti", "quantity": "3"}, {"name": "Mixed vegetables", "quantity": "1 cup"}, {"name": "Spices", "quantity": "as needed"}]'::jsonb, ARRAY['Prepare vegetable curry', 'Make fresh rotis', 'Serve together'], 35, true, true),
('Khichdi', 'dinner', 240, 8, 42, 5, '[{"name": "Rice", "quantity": "1/2 cup"}, {"name": "Moong dal", "quantity": "1/2 cup"}, {"name": "Ghee", "quantity": "1 tsp"}, {"name": "Cumin", "quantity": "1 tsp"}]'::jsonb, ARRAY['Wash rice and dal together', 'Pressure cook with water and spices', 'Add ghee tempering', 'Serve with yogurt'], 25, true, false),
('Palak Paneer', 'dinner', 310, 16, 18, 20, '[{"name": "Spinach", "quantity": "2 cups"}, {"name": "Paneer", "quantity": "150g"}, {"name": "Cream", "quantity": "2 tbsp"}, {"name": "Spices", "quantity": "as needed"}]'::jsonb, ARRAY['Blanch and puree spinach', 'Prepare gravy with onions', 'Add spinach puree and cream', 'Add paneer cubes'], 30, true, false),
('Chicken Curry', 'dinner', 380, 32, 12, 22, '[{"name": "Chicken", "quantity": "300g"}, {"name": "Onion", "quantity": "2"}, {"name": "Tomato", "quantity": "3"}, {"name": "Garam masala", "quantity": "1 tbsp"}]'::jsonb, ARRAY['Marinate chicken with spices', 'Cook onions until brown', 'Add tomatoes and make gravy', 'Add chicken and cook until done'], 45, false, false),
('Egg Bhurji', 'dinner', 220, 16, 6, 15, '[{"name": "Eggs", "quantity": "3"}, {"name": "Onion", "quantity": "1"}, {"name": "Tomato", "quantity": "1"}, {"name": "Green chili", "quantity": "2"}]'::jsonb, ARRAY['Beat eggs', 'Saute onions and tomatoes', 'Add eggs and scramble', 'Cook until done'], 15, false, false)
ON CONFLICT DO NOTHING;

-- Sample Recipes Data
INSERT INTO recipes (title, description, ingredients, steps, calories_per_serving, servings, prep_time, cook_time, is_veg, is_vegan, category) VALUES
('Classic Masala Dosa', 'Crispy South Indian crepe with spiced potato filling', '[{"name": "Dosa batter", "quantity": "2 cups"}, {"name": "Potato", "quantity": "4"}, {"name": "Onion", "quantity": "2"}, {"name": "Mustard seeds", "quantity": "1 tsp"}, {"name": "Turmeric", "quantity": "1/2 tsp"}]'::jsonb, ARRAY['Make potato masala with spices', 'Heat tawa and spread dosa batter thin', 'Place potato filling on dosa', 'Fold and serve with chutney'], 320, 4, 20, 15, true, true, 'main-course'),
('Paneer Butter Masala', 'Rich and creamy paneer curry', '[{"name": "Paneer", "quantity": "400g"}, {"name": "Tomato", "quantity": "6"}, {"name": "Butter", "quantity": "3 tbsp"}, {"name": "Cream", "quantity": "1/2 cup"}, {"name": "Kasuri methi", "quantity": "1 tbsp"}]'::jsonb, ARRAY['Make tomato puree', 'Cook with butter and spices', 'Add cream and kasuri methi', 'Add paneer cubes and simmer'], 420, 4, 15, 25, true, false, 'main-course'),
('Chana Masala', 'Spicy chickpea curry', '[{"name": "Chickpeas", "quantity": "2 cups"}, {"name": "Onion", "quantity": "3"}, {"name": "Tomato", "quantity": "4"}, {"name": "Chole masala", "quantity": "3 tbsp"}, {"name": "Amchur", "quantity": "1 tsp"}]'::jsonb, ARRAY['Soak and cook chickpeas', 'Make onion-tomato gravy', 'Add chole masala and amchur', 'Add chickpeas and simmer'], 280, 6, 30, 35, true, true, 'main-course'),
('Aloo Gobi', 'Potato and cauliflower dry curry', '[{"name": "Potato", "quantity": "3"}, {"name": "Cauliflower", "quantity": "1 medium"}, {"name": "Turmeric", "quantity": "1 tsp"}, {"name": "Cumin seeds", "quantity": "1 tsp"}]'::jsonb, ARRAY['Cut vegetables into pieces', 'Heat oil and add cumin seeds', 'Add vegetables with spices', 'Cover and cook until tender'], 180, 4, 15, 20, true, true, 'main-course'),
('Veg Pulao', 'Fragrant rice with vegetables', '[{"name": "Basmati rice", "quantity": "2 cups"}, {"name": "Mixed vegetables", "quantity": "2 cups"}, {"name": "Whole spices", "quantity": "as needed"}, {"name": "Ghee", "quantity": "2 tbsp"}]'::jsonb, ARRAY['Wash and soak rice', 'Saute vegetables with spices', 'Add rice and water', 'Cook until rice is done'], 350, 4, 10, 25, true, false, 'main-course'),
('Pav Bhaji', 'Spiced mixed vegetable curry with bread', '[{"name": "Mixed vegetables", "quantity": "4 cups"}, {"name": "Pav bhaji masala", "quantity": "3 tbsp"}, {"name": "Butter", "quantity": "4 tbsp"}, {"name": "Pav", "quantity": "8"}]'::jsonb, ARRAY['Boil and mash vegetables', 'Cook with pav bhaji masala and butter', 'Toast pav with butter', 'Serve bhaji with pav'], 380, 4, 20, 30, true, false, 'main-course'),
('Dal Makhani', 'Creamy black lentil curry', '[{"name": "Black lentils", "quantity": "1 cup"}, {"name": "Kidney beans", "quantity": "1/4 cup"}, {"name": "Cream", "quantity": "1/2 cup"}, {"name": "Butter", "quantity": "3 tbsp"}]'::jsonb, ARRAY['Soak lentils overnight', 'Pressure cook until very soft', 'Add cream and butter', 'Simmer for 30 minutes'], 340, 6, 15, 60, true, false, 'main-course'),
('Malai Kofta', 'Fried paneer balls in creamy gravy', '[{"name": "Paneer", "quantity": "200g"}, {"name": "Potato", "quantity": "2"}, {"name": "Cream", "quantity": "1/2 cup"}, {"name": "Cashew paste", "quantity": "3 tbsp"}]'::jsonb, ARRAY['Make koftas with paneer and potato', 'Deep fry koftas', 'Prepare creamy gravy', 'Add koftas before serving'], 450, 4, 30, 25, true, false, 'main-course'),
('Vada Pav', 'Spiced potato fritter in bun', '[{"name": "Potato", "quantity": "4"}, {"name": "Besan", "quantity": "1 cup"}, {"name": "Pav", "quantity": "6"}, {"name": "Green chutney", "quantity": "as needed"}]'::jsonb, ARRAY['Make spiced potato balls', 'Coat with besan batter', 'Deep fry until golden', 'Serve in pav with chutney'], 320, 6, 20, 15, true, true, 'snack'),
('Moong Dal Chilla', 'Savory lentil pancake', '[{"name": "Moong dal", "quantity": "1 cup"}, {"name": "Onion", "quantity": "1"}, {"name": "Tomato", "quantity": "1"}, {"name": "Ginger", "quantity": "1 inch"}]'::jsonb, ARRAY['Soak dal for 4 hours', 'Blend to make batter', 'Add vegetables to batter', 'Cook like pancakes'], 180, 4, 10, 20, true, true, 'snack'),
('Tandoori Chicken', 'Grilled chicken with yogurt marinade', '[{"name": "Chicken", "quantity": "500g"}, {"name": "Yogurt", "quantity": "1 cup"}, {"name": "Tandoori masala", "quantity": "3 tbsp"}, {"name": "Lemon juice", "quantity": "2 tbsp"}]'::jsonb, ARRAY['Marinate chicken for 4 hours', 'Preheat oven to 220°C', 'Grill chicken until charred', 'Serve with mint chutney'], 280, 4, 15, 30, false, false, 'main-course'),
('Gulab Jamun', 'Sweet milk solid balls in sugar syrup', '[{"name": "Milk powder", "quantity": "2 cups"}, {"name": "Maida", "quantity": "1/4 cup"}, {"name": "Sugar", "quantity": "2 cups"}, {"name": "Cardamom", "quantity": "4"}]'::jsonb, ARRAY['Make dough with milk powder', 'Shape into small balls', 'Deep fry on low heat', 'Soak in sugar syrup'], 250, 12, 20, 25, true, false, 'dessert'),
('Masala Chai', 'Spiced Indian tea', '[{"name": "Tea leaves", "quantity": "2 tsp"}, {"name": "Milk", "quantity": "1 cup"}, {"name": "Ginger", "quantity": "1 inch"}, {"name": "Cardamom", "quantity": "2"}]'::jsonb, ARRAY['Boil water with spices', 'Add tea leaves', 'Add milk and sugar', 'Strain and serve hot'], 80, 2, 5, 10, true, false, 'beverage')
ON CONFLICT DO NOTHING;

-- Sample Workouts Data
INSERT INTO workouts (name, description, type, duration, sets, reps, calories_burned, difficulty, equipment_needed) VALUES
('Jumping Jacks', 'Full body cardio exercise that increases heart rate', 'cardio', 10, NULL, NULL, 80, 'beginner', ARRAY[]::text[]),
('High Knees', 'Running in place while lifting knees high', 'cardio', 10, NULL, NULL, 90, 'beginner', ARRAY[]::text[]),
('Burpees', 'Full body exercise combining squat, plank, and jump', 'cardio', 15, 3, 10, 150, 'advanced', ARRAY[]::text[]),
('Mountain Climbers', 'Core and cardio exercise in plank position', 'cardio', 10, 3, 15, 100, 'intermediate', ARRAY[]::text[]),
('Push-ups', 'Upper body strength exercise', 'strength', 10, 3, 12, 60, 'beginner', ARRAY[]::text[]),
('Squats', 'Lower body strength exercise', 'strength', 10, 3, 15, 70, 'beginner', ARRAY[]::text[]),
('Lunges', 'Lower body exercise targeting quads and glutes', 'strength', 12, 3, 12, 80, 'intermediate', ARRAY['mat']::text[]),
('Plank Hold', 'Core strengthening exercise', 'strength', 8, 3, NULL, 50, 'beginner', ARRAY['mat']::text[]),
('Bicycle Crunches', 'Core exercise targeting obliques', 'strength', 10, 3, 20, 60, 'intermediate', ARRAY['mat']::text[]),
('Cat-Cow Stretch', 'Spine flexibility exercise', 'flexibility', 8, 2, NULL, 30, 'beginner', ARRAY['yoga mat']::text[]),
('Surya Namaskar', 'Complete yoga sequence for full body', 'yoga', 20, 5, NULL, 100, 'intermediate', ARRAY['yoga mat']::text[]),
('Shavasana', 'Relaxation and meditation pose', 'yoga', 10, 1, NULL, 20, 'beginner', ARRAY['yoga mat']::text[])
ON CONFLICT DO NOTHING;