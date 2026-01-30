
import React, { useState, useEffect } from 'react';
import { Search, Plus, Sparkles, Filter, ChevronRight, Book as BookIcon } from 'lucide-react';
import { Book, UserRole } from '../types';
import { getSmartSearch } from './services/geminiService';
import { api } from './services/api';

const Inventory: React.FC<{ role: UserRole }> = ({ role }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState<Book[]>(api.getBooks());
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Sync with API data on mount (Day 3 requirement)
  useEffect(() => {
    setBooks(api.getBooks());
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const allBooks = api.getBooks();
    
    if (!searchQuery.trim()) {
      setBooks(allBooks);
      return;
    }

    const filtered = allBooks.filter(b => 
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      b.author.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filtered.length > 0) {
      setBooks(filtered);
    } else {
      setIsAiSearching(true);
      const recommendedIds = await getSmartSearch(searchQuery, allBooks);
      const aiFiltered = allBooks.filter(b => recommendedIds.includes(b.id));
      setBooks(aiFiltered);
      setIsAiSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Book Inventory</h1>
          <p className="text-gray-500">Manage and explore our collection of {api.getBooks().length} books.</p>
        </div>
        {role === UserRole.TEACHER && (
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-shadow shadow-md">
            <Plus size={20} />
            <span>Add New Book</span>
          </button>
        )}
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by title, author, or describe a theme (AI Search)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            />
          </div>
          <button 
            type="submit"
            disabled={isAiSearching}
            className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors"
          >
            {isAiSearching ? 'AI Thinking...' : <><Sparkles size={18} /> Smart Search</>}
          </button>
          <button type="button" className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">
            <Filter size={20} />
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book) => (
          <div 
            key={book.id} 
            className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden group hover:shadow-md transition-all cursor-pointer"
            onClick={() => setSelectedBook(book)}
          >
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img src={book.cover_url} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 right-2">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase shadow-sm ${
                  book.available_copies > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {book.available_copies > 0 ? 'Available' : 'Out of Stock'}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 truncate">{book.title}</h3>
              <p className="text-sm text-gray-500 truncate mb-4">{book.author}</p>
              
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  {book.available_copies} / {book.total_copies} Copies
                </div>
                <ChevronRight className="text-gray-300 group-hover:text-blue-500 transition-colors" size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="relative h-64 bg-slate-100">
              <img src={selectedBook.cover_url} className="w-full h-full object-cover opacity-50" />
              <button 
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full backdrop-blur-md text-white transition-colors"
              >
                <Plus className="rotate-45" size={24} />
              </button>
              <div className="absolute -bottom-12 left-8 flex gap-6 items-end">
                <div className="w-32 h-44 rounded-lg shadow-xl overflow-hidden bg-white border-4 border-white">
                   <img src={selectedBook.cover_url} className="w-full h-full object-cover" />
                </div>
                <div className="pb-4">
                  <h2 className="text-3xl font-bold text-gray-900">{selectedBook.title}</h2>
                  <p className="text-gray-600 font-medium">{selectedBook.author}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 px-8 pb-8 space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">ISBN</p>
                  <p className="font-semibold text-gray-900">{selectedBook.isbn}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Barcode ID</p>
                  <p className="font-semibold text-gray-900">{selectedBook.barcode_id}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Status</p>
                  <p className={`font-semibold ${selectedBook.available_copies > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {selectedBook.available_copies > 0 ? 'In Library' : 'All Issued'}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                   <Sparkles className="text-blue-500" size={18} />
                   AI Plot Summary
                </h4>
                <p className="text-gray-600 leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100 italic">
                  {selectedBook.description || "A dynamic summary that explores the deep themes of this library classic."}
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-blue-200 transition-all hover:-translate-y-0.5">
                  {role === UserRole.TEACHER ? 'Edit Details' : 'Request Issue'}
                </button>
                <button 
                  onClick={() => setSelectedBook(null)}
                  className="px-6 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
