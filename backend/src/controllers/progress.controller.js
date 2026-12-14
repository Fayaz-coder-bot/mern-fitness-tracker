const Progress = require('../models/Progress');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

const buildFilter = (userId, query) => {
  const filter = { user: userId };
  if (query.from || query.to) {
    filter.date = {};
    if (query.from) filter.date.$gte = query.from;
    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.date.$lte = end;
    }
  }
  return filter;
};

const listProgress = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.validated.query);
  const filter = buildFilter(req.user._id, req.validated.query);
  const sortDir = req.validated.query.order === 'asc' ? 1 : -1;

  const [items, total] = await Promise.all([
    Progress.find(filter).sort({ date: sortDir }).skip(skip).limit(limit),
    Progress.countDocuments(filter),
  ]);

  res.json(
    new ApiResponse(200, {
      items,
      pagination: getPaginationMeta(total, page, limit),
    })
  );
});

const getProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.findOne({
    _id: req.validated.params.id,
    user: req.user._id,
  });
  if (!entry) throw new ApiError(404, 'Progress entry not found');
  res.json(new ApiResponse(200, { entry }));
});

const createProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.create({
    ...req.validated.body,
    user: req.user._id,
  });
  res.status(201).json(new ApiResponse(201, { entry }, 'Progress logged'));
});

const updateProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.findOneAndUpdate(
    { _id: req.validated.params.id, user: req.user._id },
    req.validated.body,
    { new: true, runValidators: true }
  );
  if (!entry) throw new ApiError(404, 'Progress entry not found');
  res.json(new ApiResponse(200, { entry }, 'Progress updated'));
});

const deleteProgress = asyncHandler(async (req, res) => {
  const entry = await Progress.findOneAndDelete({
    _id: req.validated.params.id,
    user: req.user._id,
  });
  if (!entry) throw new ApiError(404, 'Progress entry not found');
  res.json(new ApiResponse(200, { id: entry._id }, 'Progress deleted'));
});

module.exports = {
  listProgress,
  getProgress,
  createProgress,
  updateProgress,
  deleteProgress,
};