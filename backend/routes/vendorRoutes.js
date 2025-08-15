const express = require('express');
const router = express.Router();
const { getVendors } = require('../controllers/userController.js');

router.route('/').get(getVendors);

module.exports = router;
