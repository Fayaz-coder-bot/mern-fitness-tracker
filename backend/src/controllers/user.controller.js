const User = require('../models/User');
const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const Progress = require('../models/Progress');
const Notification = require('../models/Notification');
const Feedback = require('../models/Feedback');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const updateProfile = asyncHandler(async (req, res) => {
  const { name, email } = req.validated.body;
  const update = {};
  if (name !== undefined) update.name = name;
  if (email !== undefined) update.email = email;
  if (req.file) update.profilePic = `/uploads/profiles/${req.file.filename}`;

  if (Object.keys(update).length === 0) {
    throw new ApiError(422, 'Provide at least one field or upload a profile picture');
  }

  if (update.email) {
    const existing = await User.findOne({
      email: update.email,
      _id: { $ne: req.user._id },
    });
    if (existing) throw new ApiError(409, 'Email already in use');
  }

  const user = await User.findByIdAndUpdate(req.user._id, update, {
    new: true,
    runValidators: true,
  });

  res.json(new ApiResponse(200, { user }, 'Profile updated'));
});

const updateSettings = asyncHandler(async (req, res) => {
  const { units, theme, notifications } = req.validated.body;
  const set = {};
  if (units !== undefined) set['settings.units'] = units;
  if (theme !== undefined) set['settings.theme'] = theme;
  if (notifications !== undefined) set['settings.notifications'] = notifications;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: set },
    { new: true, runValidators: true }
  );

  res.json(new ApiResponse(200, { user }, 'Settings updated'));
});

// GDPR-style: remove user + all related documents
const deleteAccount = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  await Promise.all([
    Workout.deleteMany({ user: userId }),
    Nutrition.deleteMany({ user: userId }),
    Progress.deleteMany({ user: userId }),
    Notification.deleteMany({ user: userId }),
    Feedback.deleteMany({ user: userId }),
  ]);
  await User.deleteOne({ _id: userId });

  res.json(
    new ApiResponse(200, { id: userId }, 'Account and all associated data deleted')
  );
});

module.exports = { updateProfile, updateSettings, deleteAccount };