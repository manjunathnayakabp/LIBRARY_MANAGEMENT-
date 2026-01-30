import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  isbn: {
    type: String,
    unique: true,
    required: true
  },
  barcode_id: {
    type: String,
    unique: true,
    required: true
  },
  description: String,
  cover_url: String,
  publisher: String,
  published_year: Number,
  category: String,
  total_copies: {
    type: Number,
    required: true,
    default: 1,
    min: 0
  },
  available_copies: {
    type: Number,
    required: true,
    default: 1,
    min: 0
  },
  is_active: {
    type: Boolean,
    default: true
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

const Book = mongoose.model('Book', bookSchema);
export default Book;
