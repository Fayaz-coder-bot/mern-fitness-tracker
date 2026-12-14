const Feedback = require('../models/Feedback');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const submitFeedback = asyncHandler(async (req, res) => {
  const { subject, message } = req.validated.body;
  const feedback = await Feedback.create({
    user: req.user._id,
    subject,
    message,
  });
  res
    .status(201)
    .json(new ApiResponse(201, { feedback }, 'Feedback submitted — thank you!'));
});

module.exports = { submitFeedback };