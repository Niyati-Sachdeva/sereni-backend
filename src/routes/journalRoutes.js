import express from 'express';
import { createJournal, getJournals } from '../controllers/journalController.js';
import {protect} from '../middleware/authMiddleware.js';
 const router=express.Router();
 router.post('/',protect,createJournal);
 router.get('/',protect,getJournals)
 export default router;