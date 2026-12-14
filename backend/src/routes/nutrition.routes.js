const express = require('express');
const {
  listNutrition,
  getNutrition,
  createNutrition,
  updateNutrition,
  deleteNutrition,
} = require('../controllers/nutrition.controller');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const {
  createNutritionSchema,
  updateNutritionSchema,
  nutritionIdSchema,
  listNutritionSchema,
} = require('../validators/nutrition.validator');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(validate(listNutritionSchema), listNutrition)
  .post(validate(createNutritionSchema), createNutrition);

router
  .route('/:id')
  .get(validate(nutritionIdSchema), getNutrition)
  .put(validate(updateNutritionSchema), updateNutrition)
  .delete(validate(nutritionIdSchema), deleteNutrition);

module.exports = router;