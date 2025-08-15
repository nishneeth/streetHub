const asyncHandler = require('express-async-handler');
const GroupOrder = require('../models/groupOrderModel.js');
const Product = require('../models/productModel.js');
const { createNotification } = require('../utils/socketManager');
const User = require('../models/userModel.js');

// @desc    Create a new group order
// @route   POST /api/group-orders
// @access  Private
const createGroupOrder = asyncHandler(async (req, res) => {
  const {
    product: productId,
    vendorQuantity, // The quantity from the organizer
  } = req.body;

  if (!vendorQuantity || Number(vendorQuantity) <= 0) {
    res.status(400);
    throw new Error('Your contribution quantity must be greater than zero.');
  }

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const organizer = await User.findById(req.user._id);
  if (!organizer || !organizer.location) {
    res.status(400);
    throw new Error('User location not set. Please update your profile.');
  }

  if (!product.groupOrderPrice || !product.groupOrderMinQuantity) {
    res.status(400);
    throw new Error('This product does not have a group deal available.');
  }

  const groupOrder = new GroupOrder({
    product: productId,
    supplier: product.supplier,
    organizer: req.user._id,
    participants: [{ user: req.user._id, quantity: Number(vendorQuantity) }],
    targetQuantity: product.groupOrderMinQuantity,
    currentQuantity: Number(vendorQuantity),
    price: product.price,
    groupDiscountPrice: product.groupOrderPrice,
    location: organizer.location,
  });

  const createdGroupOrder = await groupOrder.save();
  res.status(201).json(createdGroupOrder);
});

// @desc    Join a group order
// @route   POST /api/group-orders/:id/join
// @access  Private
const joinGroupOrder = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const groupOrder = await GroupOrder.findById(req.params.id);

  if (groupOrder && groupOrder.status === 'open') {
    const alreadyJoined = groupOrder.participants.find(
      (p) => p.user.toString() === req.user._id.toString()
    );

    if (alreadyJoined) {
      res.status(400);
      throw new Error('You have already joined this group order');
    }

    groupOrder.participants.push({ user: req.user._id, quantity });
    groupOrder.currentQuantity += quantity;

    // Notify the organizer
    await createNotification(
      groupOrder.organizer,
      `${req.user.name} has joined your group order.`,
      `/group-orders/${groupOrder._id}`
    );

    if (groupOrder.currentQuantity >= groupOrder.targetQuantity) {
      groupOrder.status = 'successful';
      // Notify all participants of success
      groupOrder.participants.forEach(participant => {
        createNotification(
          participant.user,
          `The group order for product has been successfully completed!`,
          `/group-orders/${groupOrder._id}`
        );
      });
    }

    const updatedGroupOrder = await groupOrder.save();
    res.json(updatedGroupOrder);
  } else {
    res.status(404);
    throw new Error('Group order not found or is not open');
  }
});

// @desc    Get nearby open group orders
// @route   GET /api/group-orders/nearby
// @access  Private
const getNearbyGroupOrders = asyncHandler(async (req, res) => {
  const { longitude, latitude, radius } = req.query; // radius in meters

  if (!longitude || !latitude || !radius) {
    res.status(400);
    throw new Error('Longitude, latitude, and radius are required');
  }

  const groupOrders = await GroupOrder.find({
    status: 'open',
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
        $maxDistance: parseInt(radius),
      },
    },
  })
    .populate('product', 'name price')
    .populate('supplier', 'name');

  res.json(groupOrders);
});

// @desc    Get group order by ID
// @route   GET /api/group-orders/:id
// @access  Public
const getGroupOrderById = asyncHandler(async (req, res) => {
  const groupOrder = await GroupOrder.findById(req.params.id)
    .populate('product', 'name price image')
    .populate('supplier', 'name')
    .populate('organizer', 'name')
    .populate('participants.user', 'name');

  if (groupOrder) {
    res.json(groupOrder);
  } else {
    res.status(404);
    throw new Error('Group order not found');
  }
});

// @desc    Update group order status
// @route   PUT /api/group-orders/:id/status
// @access  Private/Admin
const updateGroupOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const groupOrder = await GroupOrder.findById(req.params.id);

  if (groupOrder) {
    groupOrder.status = status;
    const updatedGroupOrder = await groupOrder.save();

    // Notify all participants of the status change
    groupOrder.participants.forEach(participant => {
      createNotification(
        participant.user,
        `The status of your group order has been updated to ${status}.`,
        `/group-orders/${groupOrder._id}`
      );
    });

    res.json(updatedGroupOrder);
  } else {
    res.status(404);
    throw new Error('Group order not found');
  }
});

// @desc    Get group orders for the current user (organized or participated in)
// @route   GET /api/group-orders/my-orders
// @access  Private
const getMyGroupOrders = asyncHandler(async (req, res) => {
  const groupOrders = await GroupOrder.find({
    $or: [
      { organizer: req.user._id },
      { 'participants.user': req.user._id },
    ],
  })
  .populate('product', 'name price image')
  .populate('supplier', 'name');

  res.json(groupOrders);
});

module.exports = {
  createGroupOrder,
  joinGroupOrder,
  getNearbyGroupOrders,
  getGroupOrderById,
  updateGroupOrderStatus,
  getMyGroupOrders,
};
