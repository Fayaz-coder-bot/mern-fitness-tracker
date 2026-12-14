const express = require('express');
const {
  getWorkoutAnalytics,
  getNutritionAnalytics,
} = require('../controllers/analytics.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/workouts', getWorkoutAnalytics);
router.get('/nutrition', getNutritionAnalytics);

module.exports = router;