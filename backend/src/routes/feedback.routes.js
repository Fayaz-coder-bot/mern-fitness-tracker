const express = require('express');
const { submitFeedback } = require('../controllers/feedback.controller');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { createFeedbackSchema } = require('../validators/feedback.validator');

const router = express.Router();

router.use(protect);
router.post('/', validate(createFeedbackSchema), submitFeedback);

module.exports = router;