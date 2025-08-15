const express = require('express');
const router = express.Router();
const { sendMessage, getMessages } = require('../controllers/messageController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').post(protect, sendMessage);
router.route('/:userId').get(protect, getMessages);

module.exports = router;
