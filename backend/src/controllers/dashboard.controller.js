const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const Progress = require('../models/Progress');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { startOfDay, startOfWeek, formatDateKey } = require('../utils/dateHelpers');

const MOTIVATIONAL_QUOTES = [
  'The only bad workout is the one that did not happen.',
  'Fitness is not about being better than someone else — it is about being better than you used to be.',
  'Take care of your body. It is the only place you have to live.',
  'The pain you feel today will be the strength you feel tomorrow.',
  'Success starts with self-discipline.',
  'Your body can stand almost anything. It is your mind you have to convince.',
  'Do not wish for it — work for it.',
  'Wake up with determination. Go to bed with satisfaction.',
  'Small steps every day lead to big results.',
  'Push yourself, because no one else is going to do it for you.',
  'Strength does not come from winning. Struggles develop strengths.',
  'The best project you will ever work on is you.',
];

const calculateStreak = (dates = []) => {
  if (!dates.length) return 0;

  const toKey = (d) => {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(
      x.getDate()
    ).padStart(2, '0')}`;
  };

  const dayKeys = new Set(dates.map(toKey));

  const today = startOfDay(new Date());
  const todayKey = toKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = toKey(yesterday);

  let cursor;
  if (dayKeys.has(todayKey)) cursor = new Date(today);
  else if (dayKeys.has(yesterdayKey)) cursor = new Date(yesterday);
  else return 0;

  let streak = 0;
  while (dayKeys.has(toKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

const getDashboard = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const now = new Date();
  const todayStart = startOfDay(now);
  const weekStart = startOfWeek(now);

  const [
    workoutsThisWeek,
    caloriesAgg,
    latestProgress,
    recentWorkouts,
    recentNutrition,
    progressSnapshot,
    workoutDatesForStreak,
  ] = await Promise.all([
    Workout.countDocuments({ user: userId, date: { $gte: weekStart } }),
    Nutrition.aggregate([
      { $match: { user: userId, date: { $gte: todayStart } } },
      { $group: { _id: null, total: { $sum: '$totalCalories' } } },
    ]),
    Progress.findOne({ user: userId }).sort({ date: -1 }).lean(),
    Workout.find({ user: userId }).sort({ date: -1 }).limit(5).lean(),
    Nutrition.find({ user: userId }).sort({ date: -1 }).limit(5).lean(),
    Progress.find({ user: userId }).sort({ date: 1 }).limit(10).lean(),
    Workout.find({ user: userId }).select('date').sort({ date: -1 }).limit(365).lean(),
  ]);

  const caloriesToday = caloriesAgg[0]?.total || 0;
  const currentWeight = latestProgress?.weight ?? null;
  const streak = calculateStreak(workoutDatesForStreak.map((w) => w.date));

  const dayOfYear = Math.floor(
    (now - new Date(now.getFullYear(), 0, 0)) / 86400000
  );
  const quoteText = MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];

  res.json(
    new ApiResponse(200, {
      statCards: {
        workoutsThisWeek,
        caloriesToday,
        currentWeight,
        streak,
      },
      recentWorkouts,
      recentNutrition,
      progressSnapshot,
      quote: { text: quoteText, date: formatDateKey(now) },
    })
  );
});

module.exports = { getDashboard };