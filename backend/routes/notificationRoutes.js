const express = require('express');
const router = express.Router();
const { getNotifications, markAsRead } = require('../controllers/notificationController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').get(protect, getNotifications);
router.route('/read').put(protect, markAsRead);

module.exports = router;
