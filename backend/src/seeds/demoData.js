// Demo data used by seed.js — realistic fitness tracker content
const demoUser = {
  name: 'Demo User',
  email: 'demo@fit.com',
  password: 'demo123',
  consent: true,
};

const demoWorkouts = [
  {
    title: 'Push Day — Chest/Shoulders/Triceps',
    category: 'strength',
    exercises: [
      { name: 'Bench Press', sets: 4, reps: 8, weight: 60, notes: 'Felt strong' },
      { name: 'Incline DB Press', sets: 3, reps: 10, weight: 22 },
      { name: 'Shoulder Press', sets: 3, reps: 10, weight: 18 },
      { name: 'Triceps Pushdown', sets: 3, reps: 12, weight: 25 },
    ],
    tags: ['chest', 'shoulders', 'upper'],
    dateOffsetDays: -1,
  },
  {
    title: 'Pull Day — Back/Biceps',
    category: 'strength',
    exercises: [
      { name: 'Deadlift', sets: 4, reps: 6, weight: 90 },
      { name: 'Pull Ups', sets: 3, reps: 8, weight: 0 },
      { name: 'Barbell Row', sets: 3, reps: 10, weight: 50 },
      { name: 'Bicep Curl', sets: 3, reps: 12, weight: 15 },
    ],
    tags: ['back', 'biceps', 'upper'],
    dateOffsetDays: -2,
  },
  {
    title: 'Leg Day',
    category: 'strength',
    exercises: [
      { name: 'Squat', sets: 4, reps: 8, weight: 80 },
      { name: 'Romanian Deadlift', sets: 3, reps: 10, weight: 60 },
      { name: 'Leg Press', sets: 3, reps: 12, weight: 120 },
      { name: 'Calf Raise', sets: 4, reps: 15, weight: 40 },
    ],
    tags: ['legs', 'lower'],
    dateOffsetDays: -3,
  },
  {
    title: 'Morning Run',
    category: 'cardio',
    exercises: [{ name: 'Treadmill Run', sets: 1, reps: 1, weight: 0, notes: '5 km in 28 min' }],
    tags: ['cardio', 'endurance'],
    dateOffsetDays: -4,
  },
  {
    title: 'Yoga & Stretching',
    category: 'flexibility',
    exercises: [{ name: 'Full Body Yoga', sets: 1, reps: 1, weight: 0 }],
    tags: ['yoga', 'recovery'],
    dateOffsetDays: -5,
  },
];

const demoNutrition = [
  {
    mealType: 'breakfast',
    foodItems: [
      { name: 'Oats', quantity: 1, calories: 150, protein: 5, carbs: 27, fats: 3 },
      { name: 'Banana', quantity: 2, calories: 90, protein: 1, carbs: 23, fats: 0.3 },
      { name: 'Milk', quantity: 1, calories: 120, protein: 8, carbs: 12, fats: 5 },
    ],
    dateOffsetDays: 0,
  },
  {
    mealType: 'lunch',
    foodItems: [
      { name: 'Chicken Breast', quantity: 1, calories: 250, protein: 45, carbs: 0, fats: 5 },
      { name: 'Rice', quantity: 2, calories: 200, protein: 4, carbs: 45, fats: 0.5 },
      { name: 'Salad', quantity: 1, calories: 60, protein: 2, carbs: 10, fats: 1 },
    ],
    dateOffsetDays: 0,
  },
  {
    mealType: 'dinner',
    foodItems: [
      { name: 'Grilled Salmon', quantity: 1, calories: 280, protein: 35, carbs: 0, fats: 15 },
      { name: 'Broccoli', quantity: 1, calories: 55, protein: 4, carbs: 11, fats: 0.6 },
    ],
    dateOffsetDays: -1,
  },
  {
    mealType: 'snacks',
    foodItems: [
      { name: 'Almonds', quantity: 1, calories: 160, protein: 6, carbs: 6, fats: 14 },
      { name: 'Apple', quantity: 1, calories: 95, protein: 0.5, carbs: 25, fats: 0.3 },
    ],
    dateOffsetDays: -2,
  },
];

const demoProgress = [
  {
    weight: 78,
    measurements: { chest: 100, waist: 85, arms: 35, thighs: 55 },
    performance: { runTime: 30, liftingWeight: 80 },
    dateOffsetDays: -30,
  },
  {
    weight: 77,
    measurements: { chest: 101, waist: 84, arms: 35.5, thighs: 55.5 },
    performance: { runTime: 29, liftingWeight: 85 },
    dateOffsetDays: -20,
  },
  {
    weight: 76,
    measurements: { chest: 102, waist: 83, arms: 36, thighs: 56 },
    performance: { runTime: 28, liftingWeight: 90 },
    dateOffsetDays: -10,
  },
  {
    weight: 75.5,
    measurements: { chest: 102.5, waist: 82, arms: 36.5, thighs: 56.5 },
    performance: { runTime: 28, liftingWeight: 92 },
    dateOffsetDays: 0,
  },
];

module.exports = { demoUser, demoWorkouts, demoNutrition, demoProgress };