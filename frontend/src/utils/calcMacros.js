export const sumMacros = (foodItems = []) =>
  (foodItems || []).reduce(
    (acc, item) => {
      const q = Number(item.quantity) || 1;
      return {
        protein: acc.protein + (Number(item.protein) || 0) * q,
        carbs: acc.carbs + (Number(item.carbs) || 0) * q,
        fats: acc.fats + (Number(item.fats) || 0) * q,
      };
    },
    { protein: 0, carbs: 0, fats: 0 }
  );

export const totalCalories = (foodItems = []) =>
  (foodItems || []).reduce(
    (sum, item) =>
      sum + (Number(item.calories) || 0) * (Number(item.quantity) || 1),
    0
  );