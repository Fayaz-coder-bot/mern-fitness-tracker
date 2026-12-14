const express = require('express');
const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Fitness Tracker API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

module.exports = router;