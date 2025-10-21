import express from 'express';
const router = express.Router();
import { createVideo, likeVideo } from '../controllers/videoController.js';

// upload / create
router.post('/', createVideo);

// like
router.post('/:id/like', likeVideo);

export default router;