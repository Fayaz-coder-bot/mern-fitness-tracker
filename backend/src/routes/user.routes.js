const express = require('express');
const {
  updateProfile,
  updateSettings,
  deleteAccount,
} = require('../controllers/user.controller');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const upload = require('../middleware/upload');
const {
  updateProfileSchema,
  updateSettingsSchema,
} = require('../validators/user.validator');

const router = express.Router();

router.use(protect);

// Multipart (optional file) + JSON both supported
router.put(
  '/profile',
  upload.single('profilePic'),
  validate(updateProfileSchema),
  updateProfile
);

router.put('/settings', validate(updateSettingsSchema), updateSettings);

router.delete('/account', deleteAccount);

module.exports = router;