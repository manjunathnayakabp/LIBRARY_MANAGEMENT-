import express from 'express';
import { issueBook, returnBook, getTransactions, getStudentHistory, getOverdueBooks } from '../controllers/transactionController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/issue', authMiddleware, issueBook);
router.post('/return', authMiddleware, returnBook);
router.get('/transactions', authMiddleware, getTransactions);
router.get('/transactions/student/:studentId', authMiddleware, getStudentHistory);
router.get('/overdues', authMiddleware, getOverdueBooks);

export default router;
