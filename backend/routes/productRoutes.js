const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
  createProductReview,
  getProductPriceHistory,
  getProductsBySupplier,
} = require('../controllers/productController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');
const upload = require('../middleware/uploadMiddleware.js');

router.route('/').get(getProducts).post(protect, admin, upload.single('image'), createProduct);
router.route('/supplier/:supplierId').get(getProductsBySupplier);
router.route('/:id/reviews').post(protect, createProductReview);
router.route('/:id/price-history').get(getProductPriceHistory);

router
  .route('/:id')
  .get(getProductById)
  .delete(protect, admin, deleteProduct)
  .put(protect, admin, updateProduct);

module.exports = router;
