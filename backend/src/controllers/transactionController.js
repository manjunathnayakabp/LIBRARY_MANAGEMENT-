import Transaction from '../models/Transaction.js';
import Book from '../models/Book.js';
import User from '../models/User.js';

export const issueBook = async (req, res) => {
  try {
    const { book_barcode, member_id } = req.body;

    // Find book by barcode
    const book = await Book.findOne({ barcode_id: book_barcode });
    if (!book) {
      return res.status(404).json({ error: 'Invalid Book Barcode' });
    }

    // Check availability
    if (book.available_copies <= 0) {
      return res.status(400).json({ error: 'No copies available' });
    }

    // Find member
    const member = await User.findById(member_id);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    // Create transaction
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 14 days loan period

    const transaction = new Transaction({
      book_id: book._id,
      book_title: book.title,
      student_id: member._id,
      student_name: `${member.first_name || ''} ${member.last_name || ''}`.trim(),
      librarian_id: req.userId,
      due_date: dueDate
    });

    await transaction.save();

    // Update book availability
    book.available_copies -= 1;
    await book.save();

    res.status(201).json({
      message: `Book "${book.title}" successfully issued!`,
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const returnBook = async (req, res) => {
  try {
    const { barcode } = req.body;

    // Find book
    const book = await Book.findOne({ barcode_id: barcode });
    if (!book) {
      return res.status(404).json({ error: 'Book not found.' });
    }

    // Find active transaction
    const transaction = await Transaction.findOne({
      book_id: book._id,
      status: 'ISSUED'
    });

    if (!transaction) {
      return res.status(404).json({ error: 'No active issue record found.' });
    }

    // Calculate fine if overdue
    const today = new Date();
    let fine = 0;

    if (today > transaction.due_date) {
      const diffTime = Math.abs(today.getTime() - transaction.due_date.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      fine = diffDays * 1.00; // $1 per day fine
    }

    // Update transaction
    transaction.return_date = today;
    transaction.status = 'RETURNED';
    transaction.fine_amount = fine;
    await transaction.save();

    // Update book availability
    book.available_copies += 1;
    await book.save();

    res.json({
      message: `Return successful for "${book.title}"`,
      fine,
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('book_id')
      .populate('student_id', 'username email first_name last_name')
      .sort({ created_at: -1 });
    
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getStudentHistory = async (req, res) => {
  try {
    const { studentId } = req.params;

    const transactions = await Transaction.find({ student_id: studentId })
      .populate('book_id')
      .sort({ created_at: -1 });
    
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getOverdueBooks = async (req, res) => {
  try {
    const today = new Date();
    
    const overdueTransactions = await Transaction.find({
      status: 'ISSUED',
      due_date: { $lt: today }
    })
      .populate('book_id')
      .populate('student_id', 'username email first_name last_name')
      .sort({ due_date: 1 });
    
    res.json(overdueTransactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
