import express from 'express';
import {
  getPortfolio,
  replacePortfolio,
  updatePortfolioSection,
  resetPortfolio,
} from '../controllers/portfolioController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPortfolio);
router.put('/', requireAdmin, replacePortfolio);
router.patch('/:sectionKey', requireAdmin, updatePortfolioSection);
router.post('/reset', requireAdmin, resetPortfolio);

export default router;
