const mongoose = require('mongoose');
const { MEAL_TYPES } = require('../config/constants');

const foodItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    quantity: { type: Number, default: 1, min: 0 },
    calories: { type: Number, default: 0, min: 0 },
    protein: { type: Number, default: 0, min: 0 },
    carbs: { type: Number, default: 0, min: 0 },
    fats: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const nutritionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    mealType: {
      type: String,
      enum: MEAL_TYPES,
      required: true,
      index: true,
    },
    foodItems: { type: [foodItemSchema], default: [] },
    totalCalories: { type: Number, default: 0, min: 0 },
    date: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

// Auto-calculate totalCalories on create / save
nutritionSchema.pre('save', function (next) {
  this.totalCalories = (this.foodItems || []).reduce(
    (sum, item) => sum + (item.calories || 0) * (item.quantity || 1),
    0
  );
  next();
});

nutritionSchema.index({ user: 1, date: -1 });
nutritionSchema.index({ user: 1, mealType: 1, date: -1 });
nutritionSchema.index({ user: 1, 'foodItems.name': 1 });

module.exports = mongoose.model('Nutrition', nutritionSchema);