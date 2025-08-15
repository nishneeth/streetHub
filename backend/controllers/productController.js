const asyncHandler = require('express-async-handler');
const Product = require('../models/productModel.js');
const PriceHistory = require('../models/priceHistoryModel.js');
const cloudinary = require('../config/cloudinary.js');

// @desc    Fetch all products with search and filtering
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const { keyword, category, brand, minPrice, maxPrice } = req.query;
  const query = {};

  if (keyword) {
    query.name = {
      $regex: keyword,
      $options: 'i',
    };
  }

  if (category) {
    query.category = category;
  }

  if (brand) {
    query.brand = brand;
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) {
      query.price.$gte = Number(minPrice);
    }
    if (maxPrice) {
      query.price.$lte = Number(maxPrice);
    }
  }

  const products = await Product.find(query).populate('user', 'name');
  res.json(products);
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.remove();
    // Also remove price history
    await PriceHistory.deleteMany({ product: req.params.id });
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, price, description, brand, category, countInStock } = req.body;

  if (!req.file) {
    res.status(400);
    throw new Error('No image file uploaded');
  }

  const b64 = Buffer.from(req.file.buffer).toString("base64");
  let dataURI = "data:" + req.file.mimetype + ";base64," + b64;
  const result = await cloudinary.uploader.upload(dataURI, {
    folder: "ecommerce_products",
  });

  const product = new Product({
    name,
    price,
    user: req.user._id,
    image: result.secure_url,
    brand,
    category,
    countInStock,
    numReviews: 0,
    description,
  });

  const createdProduct = await product.save();

  // Log the initial price
  await PriceHistory.create({
    product: createdProduct._id,
    price: createdProduct.price,
  });

  res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const { name, price, description, image, brand, category, countInStock } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    const oldPrice = product.price;
    product.name = name;
    product.price = price;
    product.description = description;
    product.image = image;
    product.brand = brand;
    product.category = category;
    product.countInStock = countInStock;

    const updatedProduct = await product.save();

    // Log price change if it happened
    if (oldPrice !== updatedProduct.price) {
      await PriceHistory.create({
        product: updatedProduct._id,
        price: updatedProduct.price,
      });
    }

    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('Product already reviewed');
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    product.reviews.push(review);

    product.numReviews = product.reviews.length;

    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    res.status(201).json({ message: 'Review added' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Get product price history
// @route   GET /api/products/:id/price-history
// @access  Public
const getProductPriceHistory = asyncHandler(async (req, res) => {
  const priceHistory = await PriceHistory.find({ product: req.params.id }).sort({ createdAt: 'desc' });
  res.json(priceHistory);
});

// @desc    Fetch all products for a specific supplier
// @route   GET /api/products/supplier/:supplierId
// @access  Public
const getProductsBySupplier = asyncHandler(async (req, res) => {
  const { supplierId } = req.params;
  const products = await Product.find({ user: supplierId }).populate('user', 'name');
  res.json(products);
});

module.exports = {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
  createProductReview,
  getProductPriceHistory,
  getProductsBySupplier,
};
