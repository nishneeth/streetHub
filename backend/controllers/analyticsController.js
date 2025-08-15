const asyncHandler = require('express-async-handler');
const User = require('../models/userModel.js');
const Order = require('../models/orderModel.js');
const Product = require('../models/productModel.js');

// @desc    Get analytics data
// @route   GET /api/analytics
// @access  Private/Admin
const getAnalytics = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments({});
  const totalOrders = await Order.countDocuments({});
  const totalProducts = await Product.countDocuments({});

  const totalSales = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$totalPrice' },
      },
    },
  ]);

  const sales = totalSales.length > 0 ? totalSales[0].totalSales : 0;

  res.json({ totalUsers, totalOrders, totalProducts, totalSales: sales });
});

module.exports = { getAnalytics };
