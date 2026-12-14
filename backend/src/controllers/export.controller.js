const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const Progress = require('../models/Progress');
const asyncHandler = require('../utils/asyncHandler');
const { toCSV } = require('../utils/csvExporter');
const { generateFitnessReportPDF } = require('../utils/pdfExporter');
const { startOfDay, startOfWeek } = require('../utils/dateHelpers');

/* ---------------- CSV exports ---------------- */

const exportWorkoutsCSV = asyncHandler(async (req, res) => {
  const workouts = await Workout.find({ user: req.user._id })
    .sort({ date: -1 })
    .lean();

  const rows = workouts.map((w) => ({
    date: new Date(w.date).toISOString(),
    title: w.title,
    category: w.category,
    tags: (w.tags || []).join('|'),
    exercises: (w.exercises || [])
      .map((e) => `${e.name}(${e.sets}x${e.reps} @${e.weight}kg)`)
      .join(' | '),
  }));

  const fields = ['date', 'title', 'category', 'tags', 'exercises'];
  const { csv, filename } = toCSV(rows, fields, 'workouts.csv');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csv);
});

const exportNutritionCSV = asyncHandler(async (req, res) => {
  const entries = await Nutrition.find({ user: req.user._id })
    .sort({ date: -1 })
    .lean();

  const rows = entries.map((n) => ({
    date: new Date(n.date).toISOString(),
    mealType: n.mealType,
    totalCalories: n.totalCalories,
    foodItems: (n.foodItems || []).map((f) => f.name).join('|'),
    protein: (n.foodItems || []).reduce((s, f) => s + (f.protein || 0) * (f.quantity || 1), 0),
    carbs: (n.foodItems || []).reduce((s, f) => s + (f.carbs || 0) * (f.quantity || 1), 0),
    fats: (n.foodItems || []).reduce((s, f) => s + (f.fats || 0) * (f.quantity || 1), 0),
  }));

  const fields = ['date', 'mealType', 'totalCalories', 'foodItems', 'protein', 'carbs', 'fats'];
  const { csv, filename } = toCSV(rows, fields, 'nutrition.csv');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csv);
});

const exportProgressCSV = asyncHandler(async (req, res) => {
  const entries = await Progress.find({ user: req.user._id })
    .sort({ date: -1 })
    .lean();

  const rows = entries.map((p) => ({
    date: new Date(p.date).toISOString(),
    weight: p.weight ?? '',
    chest: p.measurements?.chest ?? '',
    waist: p.measurements?.waist ?? '',
    arms: p.measurements?.arms ?? '',
    thighs: p.measurements?.thighs ?? '',
    runTime: p.performance?.runTime ?? '',
    liftingWeight: p.performance?.liftingWeight ?? '',
  }));

  const fields = ['date', 'weight', 'chest', 'waist', 'arms', 'thighs', 'runTime', 'liftingWeight'];
  const { csv, filename } = toCSV(rows, fields, 'progress.csv');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csv);
});

/* ---------------- PDF full report ---------------- */

const exportReportPDF = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const now = new Date();
  const todayStart = startOfDay(now);
  const weekStart = startOfWeek(now);

  const [workouts, nutrition, progress, workoutsThisWeek, caloriesToday] =
    await Promise.all([
      Workout.find({ user: userId }).sort({ date: -1 }).limit(50).lean(),
      Nutrition.find({ user: userId }).sort({ date: -1 }).limit(50).lean(),
      Progress.find({ user: userId }).sort({ date: 1 }).limit(30).lean(),
      Workout.countDocuments({ user: userId, date: { $gte: weekStart } }),
      Nutrition.aggregate([
        { $match: { user: userId, date: { $gte: todayStart } } },
        { $group: { _id: null, total: { $sum: '$totalCalories' } } },
      ]),
    ]);

  const latestWeight = progress.length ? progress[progress.length - 1].weight : null;

  // Simple streak calc for report (mirrors dashboard)
  const toKey = (d) => {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(
      x.getDate()
    ).padStart(2, '0')}`;
  };
  const dayKeys = new Set(workouts.map((w) => toKey(w.date)));
  let cursor = startOfDay(now);
  let streak = 0;
  while (dayKeys.has(toKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  generateFitnessReportPDF(res, {
    user: req.user,
    stats: {
      workoutsThisWeek,
      caloriesToday: caloriesToday[0]?.total || 0,
      currentWeight: latestWeight,
      streak,
    },
    workouts,
    nutrition,
    progress,
  });
});

module.exports = {
  exportWorkoutsCSV,
  exportNutritionCSV,
  exportProgressCSV,
  exportReportPDF,
};