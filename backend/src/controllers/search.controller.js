const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const Progress = require('../models/Progress');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const escapeRegex = (str = '') =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ALLOWED_TYPES = ['all', 'workout', 'nutrition', 'progress'];

const globalSearch = asyncHandler(async (req, res) => {
  const q = (req.query.q || '').trim();
  const type = ALLOWED_TYPES.includes(req.query.type) ? req.query.type : 'all';
  const userId = req.user._id;
  const limit = 10;

  // Empty query → empty results (prevents full-collection scans)
  if (!q) {
    return res.json(
      new ApiResponse(200, {
        query: '',
        type,
        results: { workouts: [], nutrition: [], progress: [] },
        total: 0,
      })
    );
  }

  const rx = new RegExp(escapeRegex(q), 'i');
  const tasks = { workouts: Promise.resolve(null), nutrition: Promise.resolve(null), progress: Promise.resolve(null) };

  if (type === 'all' || type === 'workout') {
    tasks.workouts = Workout.find({
      user: userId,
      $or: [{ title: rx }, { 'exercises.name': rx }, { tags: rx }],
    })
      .sort({ date: -1 })
      .limit(limit)
      .lean();
  }

  if (type === 'all' || type === 'nutrition') {
    tasks.nutrition = Nutrition.find({
      user: userId,
      'foodItems.name': rx,
    })
      .sort({ date: -1 })
      .limit(limit)
      .lean();
  }

  if (type === 'all' || type === 'progress') {
    // Progress has no text fields — search by date-range or return latest matches when query is numeric
    const num = Number(q);
    if (!isNaN(num) && isFinite(num)) {
      tasks.progress = Progress.find({
        user: userId,
        $or: [{ weight: num }, { 'performance.liftingWeight': num }, { 'performance.runTime': num }],
      })
        .sort({ date: -1 })
        .limit(limit)
        .lean();
    } else {
      tasks.progress = Promise.resolve([]);
    }
  }

  const [workouts, nutrition, progress] = await Promise.all([
    tasks.workouts,
    tasks.nutrition,
    tasks.progress,
  ]);

  const results = {
    workouts: workouts || [],
    nutrition: nutrition || [],
    progress: progress || [],
  };
  const total =
    results.workouts.length + results.nutrition.length + results.progress.length;

  res.json(new ApiResponse(200, { query: q, type, results, total }));
});

module.exports = { globalSearch };