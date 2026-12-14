import express from 'express';
import {
  createMessage,
  getMessages,
  toggleMessageRead,
  deleteMessage,
} from '../controllers/messageController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', createMessage);
router.get('/', requireAdmin, getMessages);
router.patch('/:id/read', requireAdmin, toggleMessageRead);
router.delete('/:id', requireAdmin, deleteMessage);

export default router;
