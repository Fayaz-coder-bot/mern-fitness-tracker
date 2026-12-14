const ApiError = require('../utils/ApiError');

// Simple email-based admin guard.
// Set ADMIN_EMAILS=admin@fit.com,ops@fit.com in .env to whitelist admins.
const adminOnly = (req, _res, next) => {
  const adminEmails = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (!req.user || !adminEmails.includes((req.user.email || '').toLowerCase())) {
    return next(new ApiError(403, 'Admin access required'));
  }
  next();
};

module.exports = { adminOnly };