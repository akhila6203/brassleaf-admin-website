const express = require('express');
const router = express.Router();

const asyncHandler = require('../middleware/asyncHandler');
const ctrl = require('../controllers/customerAuthController');

router.post(
  '/register',
  asyncHandler(ctrl.register)
);

router.post(
  '/login',
  asyncHandler(ctrl.login)
);

router.post(
  '/forgot-password',
  asyncHandler(ctrl.forgotPassword)
);

router.post(
  '/set-password',
  asyncHandler(ctrl.setPassword)
);

module.exports = router;