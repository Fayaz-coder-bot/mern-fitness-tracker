const ApiError = require('../utils/ApiError');

// Reusable ownership guard.
// Usage: router.get('/:id', protect, checkOwnership(Workout), handler)
// Loads the document into req.document if it belongs to req.user,
// otherwise returns 404 (to avoid leaking existence).
const checkOwnership = (Model) => async (req, _res, next) => {
  try {
    const doc = await Model.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!doc) {
      return next(new ApiError(404, `${Model.modelName} not found`));
    }
    req.document = doc;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { checkOwnership };