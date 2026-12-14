const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const {
  startOfDay,
  startOfWeek,
  addDays,
  formatDateKey,
} = require('../utils/dateHelpers');

const escapeRegex = (str = '') =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const parseAnalyticsQuery = (query = {}) => {
  const days = Math.min(Math.max(parseInt(query.days, 10) || 30, 1), 365);
  const weeks = Math.min(Math.max(parseInt(query.weeks, 10) || 8, 1), 52);
  const exercise =
    typeof query.exercise === 'string' ? query.exercise.trim() : '';
  return { days, weeks, exercise };
};

const getWorkoutAnalytics = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { weeks, exercise } = parseAnalyticsQuery(req.query);
  const now = new Date();
  const startDate = startOfWeek(addDays(now, -7 * (weeks - 1)));

  const exerciseField = exercise
    ? {
        $filter: {
          input: '$exercises',
          as: 'ex',
          cond: { $eq: [{ $toLower: '$$ex.name' }, exercise.toLowerCase()] },
        },
      }
    : '$exercises';

  const liftingProgress = await Workout.aggregate([
    { $match: { user: userId, date: { $gte: startDate } } },
    { $project: { date: 1, exercises: exerciseField } },
    { $unwind: '$exercises' },
    { $match: { 'exercises.weight': { $gt: 0 } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        maxWeight: { $max: '$exercises.weight' },
      },
    },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, date: '$_id', weight: '$maxWeight' } },
  ]);

  const rawWorkouts = await Workout.find({
    user: userId,
    date: { $gte: startDate },
  })
    .select('date')
    .lean();

  const weekMap = {};
  for (let i = weeks - 1; i >= 0; i--) {
    const ws = startOfWeek(addDays(now, -7 * i));
    weekMap[formatDateKey(ws)] = 0;
  }
  for (const w of rawWorkouts) {
    const key = formatDateKey(startOfWeek(w.date));
    if (weekMap[key] !== undefined) weekMap[key] += 1;
  }
  const frequency = Object.keys(weekMap)
    .sort()
    .map((weekStart) => ({ weekStart, count: weekMap[weekStart] }));

  let exerciseHistory = [];
  if (exercise) {
    const pattern = new RegExp(`^${escapeRegex(exercise)}$`, 'i');
    exerciseHistory = await Workout.aggregate([
      { $match: { user: userId, 'exercises.name': pattern } },
      { $unwind: '$exercises' },
      { $match: { 'exercises.name': pattern } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          maxWeight: { $max: '$exercises.weight' },
          totalSets: { $sum: '$exercises.sets' },
          totalReps: { $sum: '$exercises.reps' },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          date: '$_id',
          maxWeight: 1,
          totalSets: 1,
          totalReps: 1,
        },
      },
    ]);
  }

  const categoryDistribution = await Workout.aggregate([
    { $match: { user: userId } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $project: { _id: 0, category: '$_id', count: 1 } },
  ]);

  res.json(
    new ApiResponse(200, {
      liftingProgress,
      frequency,
      exerciseHistory,
      categoryDistribution,
      meta: { weeks, exercise: exercise || null },
    })
  );
});

const getNutritionAnalytics = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { days } = parseAnalyticsQuery(req.query);
  const now = new Date();
  const startDate = startOfDay(addDays(now, -(days - 1)));

  const calorieAgg = await Nutrition.aggregate([
    { $match: { user: userId, date: { $gte: startDate } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        calories: { $sum: '$totalCalories' },
      },
    },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, date: '$_id', calories: 1 } },
  ]);

  const calorieMap = {};
  for (const item of calorieAgg) calorieMap[item.date] = item.calories;

  const calorieTrend = [];
  for (let i = days - 1; i >= 0; i--) {
    const key = formatDateKey(addDays(now, -i));
    calorieTrend.push({ date: key, calories: calorieMap[key] || 0 });
  }

  const macroAgg = await Nutrition.aggregate([
    { $match: { user: userId, date: { $gte: startDate } } },
    { $unwind: { path: '$foodItems', preserveNullAndEmptyArrays: false } },
    {
      $group: {
        _id: null,
        protein: {
          $sum: {
            $multiply: [
              { $ifNull: ['$foodItems.protein', 0] },
              { $ifNull: ['$foodItems.quantity', 1] },
            ],
          },
        },
        carbs: {
          $sum: {
            $multiply: [
              { $ifNull: ['$foodItems.carbs', 0] },
              { $ifNull: ['$foodItems.quantity', 1] },
            ],
          },
        },
        fats: {
          $sum: {
            $multiply: [
              { $ifNull: ['$foodItems.fats', 0] },
              { $ifNull: ['$foodItems.quantity', 1] },
            ],
          },
        },
      },
    },
  ]);

  const rawMacro = macroAgg[0] || { protein: 0, carbs: 0, fats: 0 };
  const macroDistribution = {
    protein: Math.round(rawMacro.protein * 10) / 10,
    carbs: Math.round(rawMacro.carbs * 10) / 10,
    fats: Math.round(rawMacro.fats * 10) / 10,
  };

  const dailyConsumption = calorieTrend.slice(-7);

  res.json(
    new ApiResponse(200, {
      calorieTrend,
      macroDistribution,
      dailyConsumption,
      meta: { days },
    })
  );
});

module.exports = { getWorkoutAnalytics, getNutritionAnalytics };