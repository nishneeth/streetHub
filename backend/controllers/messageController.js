const asyncHandler = require('express-async-handler');
const Message = require('../models/messageModel.js');
const User = require('../models/userModel.js');
const { createNotification } = require('../utils/socketManager');

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
const sendMessage = asyncHandler(async (req, res) => {
  const { recipient, content } = req.body;

  if (!recipient || !content) {
    res.status(400);
    throw new Error('Recipient and content are required');
  }

  const message = await Message.create({
    sender: req.user._id,
    recipient,
    content,
  });

  // Create a notification for the recipient
  await createNotification(
    recipient,
    `You have a new message from ${req.user.name}`,
    `/messages/${req.user._id}`
  );

  res.status(201).json(message);
});

// @desc    Get messages between two users
// @route   GET /api/messages/:userId
// @access  Private
const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find({
    $or: [
      { sender: req.user._id, recipient: req.params.userId },
      { sender: req.params.userId, recipient: req.user._id },
    ],
  }).sort({ createdAt: 'asc' });

  res.json(messages);
});

module.exports = { sendMessage, getMessages };
