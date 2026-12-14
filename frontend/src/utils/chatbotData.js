export const botResponses = [
  {
    keywords: ['hi', 'hello', 'hey', 'salam', 'hy'],
    reply: "Hello! I am your FitBot. How can I help you today? You can ask me about workouts, exercises, diet, weight loss, weight gain, or request a custom diet plan."
  },
  {
    keywords: ['breakfast', 'morning food'],
    reply: "For breakfast, focus on high protein and complex carbs. Good options: Oats with milk and banana, 3-4 boiled eggs, Greek yogurt with berries, or whole-wheat toast with peanut butter."
  },
  {
    keywords: ['lunch', 'afternoon food'],
    reply: "For lunch, aim for a balanced meal. Good options: Grilled chicken breast with brown rice and salad, fish with quinoa, or a high-protein lentil (daal) bowl with whole wheat roti."
  },
  {
    keywords: ['dinner', 'night food'],
    reply: "For dinner, keep it light but protein-heavy for recovery. Good options: Grilled salmon or chicken with steamed broccoli, sweet potato, or a paneer/chicken salad."
  },
  {
    keywords: ['snack', 'snacks', 'evening food'],
    reply: "Healthy snacks: A handful of almonds/walnuts, protein shake, an apple with peanut butter, or roasted chickpeas."
  },
  {
    keywords: ['weight loss', 'lose weight', 'fat loss', 'reduce weight', 'belly fat'],
    reply: "For weight loss, you need a Caloric Deficit (eat fewer calories than you burn). Focus on high protein, high fiber (vegetables), and drink plenty of water. Avoid sugar and processed foods. Combine this with cardio and strength training."
  },
  {
    keywords: ['weight gain', 'gain weight', 'muscle gain', 'bulk', 'bulking'],
    reply: "For weight and muscle gain, you need a Caloric Surplus (eat more calories than you burn). Focus on complex carbs (rice, oats, potatoes), high protein (chicken, beef, eggs, whey), and healthy fats. Lift heavy weights 4-5 times a week."
  },
  {
    keywords: ['workout', 'work out', 'exercise', 'exercises', 'routine', 'plan'],
    reply: "To log a workout, go to the Workouts page, click Add Workout, and enter your exercises. For a good routine, try Push/Pull/Legs or Upper/Lower splits. Track your sets and reps to see progress."
  },
  {
    keywords: ['water', 'hydration'],
    reply: "Hydration is crucial. Aim for 3 to 4 liters of water daily. Drink more if you sweat heavily during workouts."
  }
];

export const fallbackReply = "I am not exactly sure about that. Please ask me about:\n- Workouts & Exercises\n- Diet & Food (Breakfast, Lunch, Dinner)\n- Weight Loss or Weight Gain\n- Type 'custom diet plan' to get a personalized plan.";

// Function to generate a fake diet plan based on user's routine input
export const generateDietPlan = (routineInput) => {
  const isCardio = routineInput.toLowerCase().includes('cardio') || routineInput.toLowerCase().includes('run') || routineInput.toLowerCase().includes('walk');
  const isStrength = routineInput.toLowerCase().includes('weight') || routineInput.toLowerCase().includes('gym') || routineInput.toLowerCase().includes('chest') || routineInput.toLowerCase().includes('leg');

  let plan = `Based on your routine (${routineInput}), here is a recommended daily diet plan:\n\n`;
  
  plan += "BREAKFAST:\nOats with milk, 1 banana, and 3 egg whites (or 1 whole egg).\n\n";
  
  if (isStrength) {
    plan += "LUNCH:\nGrilled chicken breast (200g), 1 cup brown rice, and a green salad. (High protein for muscle recovery).\n\n";
    plan += "DINNER:\nBaked salmon or lean beef, steamed broccoli, and 1 small sweet potato.\n\n";
    plan += "SNACKS:\nProtein shake with peanut butter.";
  } else if (isCardio) {
    plan += "LUNCH:\nTuna sandwich on whole wheat bread with lots of lettuce and tomatoes.\n\n";
    plan += "DINNER:\nQuinoa bowl with mixed vegetables and grilled tofu or chicken.\n\n";
    plan += "SNACKS:\nAn apple and a handful of almonds.";
  } else {
    plan += "LUNCH:\nLentil soup (Daal) with 1 whole wheat roti and mixed vegetables.\n\n";
    plan += "DINNER:\nGrilled chicken salad with olive oil dressing.\n\n";
    plan += "SNACKS:\nGreek yogurt with berries.";
  }

  plan += "\n\nDrink at least 3 liters of water. Track these meals in your Nutrition tab!";
  return plan;
};