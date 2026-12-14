const express = require('express');
const {
  listProgress,
  getProgress,
  createProgress,
  updateProgress,
  deleteProgress,
} = require('../controllers/progress.controller');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const {
  createProgressSchema,
  updateProgressSchema,
  progressIdSchema,
  listProgressSchema,
} = require('../validators/progress.validator');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(validate(listProgressSchema), listProgress)
  .post(validate(createProgressSchema), createProgress);

router
  .route('/:id')
  .get(validate(progressIdSchema), getProgress)
  .put(validate(updateProgressSchema), updateProgress)
  .delete(validate(progressIdSchema), deleteProgress);

module.exports = router;