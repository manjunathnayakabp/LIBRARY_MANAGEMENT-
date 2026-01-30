import Book from '../models/Book.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find({ is_active: true }).sort({ created_at: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBookByBarcode = async (req, res) => {
  try {
    const { barcode } = req.params;
    const book = await Book.findOne({ barcode_id: barcode });
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchBooks = async (req, res) => {
  try {
    const { query } = req.query;
    
    const books = await Book.find({
      is_active: true,
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { author: { $regex: query, $options: 'i' } },
        { isbn: { $regex: query, $options: 'i' } }
      ]
    });
    
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author, isbn, barcode_id, total_copies, description, cover_url } = req.body;

    const existingBook = await Book.findOne({ $or: [{ isbn }, { barcode_id }] });
    if (existingBook) {
      return res.status(400).json({ error: 'Book with this ISBN or barcode already exists' });
    }

    const book = new Book({
      title,
      author,
      isbn,
      barcode_id,
      total_copies,
      available_copies: total_copies,
      description,
      cover_url
    });

    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalMembers = await User.countDocuments({ role: 'STUDENT' });
    const issuedBooks = await Transaction.countDocuments({ status: 'ISSUED' });
    const overdueFines = await Transaction.aggregate([
      { $match: { status: { $in: ['OVERDUE', 'RETURNED'] } } },
      { $group: { _id: null, total: { $sum: '$fine_amount' } } }
    ]);

    res.json({
      totalBooks,
      totalMembers,
      issuedBooks,
      overdueFines: overdueFines[0]?.total || 0,
      availableBooks: totalBooks - issuedBooks
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
