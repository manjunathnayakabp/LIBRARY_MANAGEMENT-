import express from 'express';
import { getAllBooks, getBookByBarcode, searchBooks, createBook, getDashboardStats } from '../controllers/bookController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/books', authMiddleware, getAllBooks);
router.get('/books/search', authMiddleware, searchBooks);
router.get('/books/:barcode', authMiddleware, getBookByBarcode);
router.post('/books', authMiddleware, createBook);
router.get('/dashboard-stats', authMiddleware, getDashboardStats);

export default router;
