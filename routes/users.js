const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Route to create a new user
router.post('/register', userController.createUser);

// Route to get videos uploaded by a specific user
router.get('/:userId/videos', userController.getUserVideos);

// Route to get user details
router.get('/:userId', userController.getUserDetails);

// Export the router
module.exports = router;