// routes/questionRoutes.js
import express from 'express';
import { createQuestions, listQuestions, updateQuestion, deleteQuestion } from '../controllers/questionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', listQuestions);
router.post('/', protect, createQuestions);
router.put('/:id', protect, updateQuestion);
router.delete('/:id', protect, deleteQuestion);

export default router;
