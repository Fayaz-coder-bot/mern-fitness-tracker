const { z } = require('zod');
const { MEAL_TYPES } = require('../config/constants');

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id');

const foodItemSchema = z.object({
  name: z.string().trim().min(1, 'Food name required'),
  quantity: z.number().min(0).optional(),
  calories: z.number().min(0).optional(),
  protein: z.number().min(0).optional(),
  carbs: z.number().min(0).optional(),
  fats: z.number().min(0).optional(),
});

const createNutritionSchema = z.object({
  body: z.object({
    mealType: z.enum(MEAL_TYPES),
    foodItems: z.array(foodItemSchema).min(1, 'At least one food item required'),
    date: z.coerce.date().optional(),
  }),
});

const updateNutritionSchema = z.object({
  params: z.object({ id: objectId }),
  body: z
    .object({
      mealType: z.enum(MEAL_TYPES).optional(),
      foodItems: z.array(foodItemSchema).min(1).optional(),
      date: z.coerce.date().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field required',
    }),
});

const nutritionIdSchema = z.object({
  params: z.object({ id: objectId }),
});

const listNutritionSchema = z.object({
  query: z.object({
    mealType: z.enum(MEAL_TYPES).optional(),
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional(),
    q: z.string().optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

module.exports = {
  createNutritionSchema,
  updateNutritionSchema,
  nutritionIdSchema,
  listNutritionSchema,
};