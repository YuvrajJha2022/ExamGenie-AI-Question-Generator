// routes/topicRoutes.js
import express from 'express';
import { listTopics, createTopic, updateTopic, deleteTopic } from '../controllers/topicController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', listTopics);
router.post('/', protect, createTopic);
router.put('/:id', protect, updateTopic);
router.delete('/:id', protect, deleteTopic);

export default router;
