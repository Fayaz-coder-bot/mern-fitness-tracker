const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyToken } = require('../utils/token');

const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new ApiError(401, 'Not authorized, no token');
  }
  const token = header.split(' ')[1];

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (_err) {
    throw new ApiError(401, 'Not authorized, token failed');
  }

  const user = await User.findById(decoded.id);
  if (!user) throw new ApiError(401, 'User not found');

  req.user = user;
  next();
});

module.exports = { protect };