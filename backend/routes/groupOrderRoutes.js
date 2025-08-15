const express = require('express');
const router = express.Router();
const {
  createGroupOrder,
  joinGroupOrder,
  getNearbyGroupOrders,
  getGroupOrderById,
  updateGroupOrderStatus,
  getMyGroupOrders,
} = require('../controllers/groupOrderController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/').post(protect, createGroupOrder);
router.route('/nearby').get(protect, getNearbyGroupOrders);
router.route('/my-orders').get(protect, getMyGroupOrders);
router.route('/:id').get(getGroupOrderById);
router.route('/:id/join').post(protect, joinGroupOrder);
router.route('/:id/status').put(protect, admin, updateGroupOrderStatus);

module.exports = router;
