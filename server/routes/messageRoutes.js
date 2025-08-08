import express from 'express';
import { sendMessage, getMessages } from '../controllers/messageController.js';

const router = express.Router();
import { protect } from '../middlewares/messageMiddleware.js';

router.post('/', protect, sendMessage);
router.get('/:user1/:user2', protect, getMessages);

export default router;
