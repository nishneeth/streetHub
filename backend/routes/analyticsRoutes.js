const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/analyticsController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, admin, getAnalytics);

module.exports = router;
