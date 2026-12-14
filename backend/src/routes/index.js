const express = require('express');
const authRoutes = require('./auth.routes');
const healthRoutes = require('./health.routes');
const userRoutes = require('./user.routes');
const workoutRoutes = require('./workout.routes');
const nutritionRoutes = require('./nutrition.routes');
const progressRoutes = require('./progress.routes');
const dashboardRoutes = require('./dashboard.routes');
const analyticsRoutes = require('./analytics.routes');
const notificationRoutes = require('./notification.routes');
const searchRoutes = require('./search.routes');
const exportRoutes = require('./export.routes');
const feedbackRoutes = require('./feedback.routes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/workouts', workoutRoutes);
router.use('/nutrition', nutritionRoutes);
router.use('/progress', progressRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/notifications', notificationRoutes);
router.use('/search', searchRoutes);
router.use('/export', exportRoutes);
router.use('/feedback', feedbackRoutes);

module.exports = router;