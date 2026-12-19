import express from 'express';
import { createMood } from '../controllers/moodController.js';
import {protect} from '../middleware/authMiddleware.js';
import { getMoods } from '../controllers/moodController.js';
const router =express.Router();
router.post('/',protect, createMood);
router.get('/',protect,getMoods);
export default router;