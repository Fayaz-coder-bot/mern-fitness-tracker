const express = require('express');
const {
  exportWorkoutsCSV,
  exportNutritionCSV,
  exportProgressCSV,
  exportReportPDF,
} = require('../controllers/export.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/workouts.csv', exportWorkoutsCSV);
router.get('/nutrition.csv', exportNutritionCSV);
router.get('/progress.csv', exportProgressCSV);
router.get('/report.pdf', exportReportPDF);

module.exports = router;