const Workout = require('../models/Workout');
const Notification = require('../models/Notification');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

// Build mongoose filter from validated query
const buildFilter = (userId, query) => {
  const filter = { user: userId };
  if (query.category) filter.category = query.category;
  if (query.tag) filter.tags = query.tag;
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
    const rx = new RegExp(query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ title: rx }, { 'exercises.name': rx }, { tags: rx }];
  }
  return filter;
};

const listWorkouts = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.validated.query);
  const filter = buildFilter(req.user._id, req.validated.query);

  const [items, total] = await Promise.all([
    Workout.find(filter).sort({ date: -1 }).skip(skip).limit(limit),
    Workout.countDocuments(filter),
  ]);

  res.json(
    new ApiResponse(200, {
      items,
      pagination: getPaginationMeta(total, page, limit),
    })
  );
});

const getWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOne({
    _id: req.validated.params.id,
    user: req.user._id,
  });
  if (!workout) throw new ApiError(404, 'Workout not found');
  res.json(new ApiResponse(200, { workout }));
});

const createWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.create({
    ...req.validated.body,
    user: req.user._id,
  });

  // Fire-and-forget notification (won't fail request)
  Notification.create({
    user: req.user._id,
    type: 'workout',
    message: `Workout logged: ${workout.title}`,
  }).catch(() => {});

  res.status(201).json(new ApiResponse(201, { workout }, 'Workout created'));
});

const updateWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOneAndUpdate(
    { _id: req.validated.params.id, user: req.user._id },
    req.validated.body,
    { new: true, runValidators: true }
  );
  if (!workout) throw new ApiError(404, 'Workout not found');
  res.json(new ApiResponse(200, { workout }, 'Workout updated'));
});

const deleteWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOneAndDelete({
    _id: req.validated.params.id,
    user: req.user._id,
  });
  if (!workout) throw new ApiError(404, 'Workout not found');
  res.json(new ApiResponse(200, { id: workout._id }, 'Workout deleted'));
});

module.exports = {
  listWorkouts,
  getWorkout,
  createWorkout,
  updateWorkout,
  deleteWorkout,
};