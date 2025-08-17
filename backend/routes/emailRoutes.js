// routes/emailRoutes.js
import express from 'express';
import { sendPaperEmail } from '../controllers/emailController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/send', protect, sendPaperEmail);

export default router;
