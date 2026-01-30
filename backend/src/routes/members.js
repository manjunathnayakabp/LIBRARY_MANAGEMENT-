import express from 'express';
import { searchMembers, getMembers, getMemberById } from '../controllers/memberController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/search', authMiddleware, searchMembers);
router.get('/', authMiddleware, getMembers);
router.get('/:memberId', authMiddleware, getMemberById);

export default router;
