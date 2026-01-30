import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  book_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  book_title: String,
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  student_name: String,
  librarian_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  issue_date: {
    type: Date,
    default: Date.now
  },
  due_date: {
    type: Date,
    required: true
  },
  return_date: Date,
  status: {
    type: String,
    enum: ['ISSUED', 'RETURNED', 'OVERDUE'],
    default: 'ISSUED'
  },
  fine_amount: {
    type: Number,
    default: 0
  },
  fine_paid: {
    type: Boolean,
    default: false
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;
