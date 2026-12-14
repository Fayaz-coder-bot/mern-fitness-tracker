const express = require('express');
const {
  listWorkouts,
  getWorkout,
  createWorkout,
  updateWorkout,
  deleteWorkout,
} = require('../controllers/workout.controller');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const {
  createWorkoutSchema,
  updateWorkoutSchema,
  workoutIdSchema,
  listWorkoutSchema,
} = require('../validators/workout.validator');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(validate(listWorkoutSchema), listWorkouts)
  .post(validate(createWorkoutSchema), createWorkout);

router
  .route('/:id')
  .get(validate(workoutIdSchema), getWorkout)
  .put(validate(updateWorkoutSchema), updateWorkout)
  .delete(validate(workoutIdSchema), deleteWorkout);

module.exports = router;