const express = require('express');
const router = express.Router();

// Import video and user routes
const videoRoutes = require('./videos');
const userRoutes = require('./users');

// Use video and user routes
router.use('/videos', videoRoutes);
router.use('/users', userRoutes);

module.exports = router;