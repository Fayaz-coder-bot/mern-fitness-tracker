const Nutrition = require('../models/Nutrition');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

// Sum of (calories × quantity) per food item
const calcTotalCalories = (items = []) =>
  items.reduce(
    (sum, item) => sum + (Number(item.calories) || 0) * (Number(item.quantity) || 1),
    0
  );

const buildFilter = (userId, query) => {
  const filter = { user: userId };
  if (query.mealType) filter.mealType = query.mealType;
  if (query.from || query.to) {
    filter.date = {};
    if (query.from) filter.date.$gte = query.from;
    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.date.$lte = end;
    }
  }
  if (query.q) {
    const rx = new RegExp(
      query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      'i'
    );
    filter['foodItems.name'] = rx;
  }
  return filter;
};

const listNutrition = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.validated.query);
  const filter = buildFilter(req.user._id, req.validated.query);

  const [items, total] = await Promise.all([
    Nutrition.find(filter).sort({ date: -1 }).skip(skip).limit(limit),
    Nutrition.countDocuments(filter),
  ]);

  res.json(
    new ApiResponse(200, {
      items,
      pagination: getPaginationMeta(total, page, limit),
    })
  );
});

const getNutrition = asyncHandler(async (req, res) => {
  const entry = await Nutrition.findOne({
    _id: req.validated.params.id,
    user: req.user._id,
  });
  if (!entry) throw new ApiError(404, 'Nutrition entry not found');
  res.json(new ApiResponse(200, { entry }));
});

const createNutrition = asyncHandler(async (req, res) => {
  const { mealType, foodItems, date } = req.validated.body;
  const entry = await Nutrition.create({
    user: req.user._id,
    mealType,
    foodItems,
    date: date || new Date(),
    // pre-save hook will recalc totalCalories
  });
  res.status(201).json(new ApiResponse(201, { entry }, 'Nutrition logged'));
});

const updateNutrition = asyncHandler(async (req, res) => {
  const update = { ...req.validated.body };

  // Recalc totalCalories if foodItems changed (findOneAndUpdate skips pre-save)
  if (Array.isArray(update.foodItems)) {
    update.totalCalories = calcTotalCalories(update.foodItems);
  }

  const entry = await Nutrition.findOneAndUpdate(
    { _id: req.validated.params.id, user: req.user._id },
    update,
    { new: true, runValidators: true }
  );
  if (!entry) throw new ApiError(404, 'Nutrition entry not found');
  res.json(new ApiResponse(200, { entry }, 'Nutrition updated'));
});

const deleteNutrition = asyncHandler(async (req, res) => {
  const entry = await Nutrition.findOneAndDelete({
    _id: req.validated.params.id,
    user: req.user._id,
  });
  if (!entry) throw new ApiError(404, 'Nutrition entry not found');
  res.json(new ApiResponse(200, { id: entry._id }, 'Nutrition deleted'));
});

module.exports = {
  listNutrition,
  getNutrition,
  createNutrition,
  updateNutrition,
  deleteNutrition,
};