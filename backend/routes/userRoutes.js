const express = require('express');
const router = express.Router();
const {
  authUser,
  registerUser,
  getUserProfile,
  updateUserProfilePicture,
  getUsers,
} = require('../controllers/userController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');
const upload = require('../middleware/uploadMiddleware.js');

router.route('/').post(registerUser).get(protect, admin, getUsers);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile);
router.route('/profile/picture').put(protect, upload.single('image'), updateUserProfilePicture);

module.exports = router;
