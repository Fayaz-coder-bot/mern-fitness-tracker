const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });
  if (!result.success) {
    const details = result.error.issues.map((i) => ({
      path: i.path.join('.'),
      message: i.message,
    }));
    return next(new ApiError(422, 'Validation failed', details));
  }
  req.validated = result.data;
  next();
};

module.exports = validate;