const express = require('express');
const router = express.Router();
const { getSuppliers } = require('../controllers/userController.js');

router.route('/').get(getSuppliers);

module.exports = router;
