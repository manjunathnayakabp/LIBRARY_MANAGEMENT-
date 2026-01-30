
import React, { useState, useRef, useEffect } from 'react';
import { Scan, User, Book as BookIcon, CheckCircle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from './services/api';

const ScanStation: React.FC = () => {
  const [studentId, setStudentId] = useState('');
  const [bookBarcode, setBookBarcode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const studentInputRef = useRef<HTMLInputElement>(null);
  const bookInputRef = useRef<HTMLInputElement>(null);

  // Day 5: Persistent Focus Trick
  useEffect(() => {
    // initial focus
    if (!studentId) {
      studentInputRef.current?.focus();
    } else {
      bookInputRef.current?.focus();
    }
    
    const handleGlobalClick = () => {
      if (document.activeElement?.tagName !== 'INPUT') {
        if (!studentId) {
          studentInputRef.current?.focus();
        } else {
          bookInputRef.current?.focus();
        }
      }
    };
    
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [studentId]);

  const handleIssue = async () => {
    if (!studentId || !bookBarcode) return;
    
    setIsLoading(true);
    const loadingToast = toast.loading("Processing transaction...");

    try {
      const response = await api.issueBook({
        member_id: studentId,
        book_barcode: bookBarcode
      });
      toast.success(response.message, { id: loadingToast });
      setBookBarcode(''); 
      bookInputRef.current?.focus();
    } catch (error: any) {
      toast.error(error.message || "An unexpected error occurred", { id: loadingToast });
      setBookBarcode('');
      bookInputRef.current?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleStudentKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && studentId) {
      bookInputRef.current?.focus();
    }
  };

  const handleBookKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && bookBarcode) {
      handleIssue();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <div className="inline-flex p-3 bg-blue-100 text-blue-600 rounded-2xl mb-4">
          <Scan size={32} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Issue Station</h1>
        <p className="text-gray-500 max-w-md mx-auto mt-2 font-medium">
          Barcode scanning is active. Keep the cursor focused in the fields.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Step 1: Student Scan */}
        <div className={`bg-white p-8 rounded-3xl border-2 transition-all ${
          !studentId ? 'border-blue-500 shadow-xl shadow-blue-50' : 'border-gray-100 opacity-75'
        }`}>
          <div className="flex items-center gap-4 mb-6">
            <div className={`p-3 rounded-xl ${!studentId ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
              <User size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Step 1: Student ID</h3>
              <p className="text-sm text-gray-500">Scan member card barcode</p>
            </div>
          </div>
          
          <div className="relative">
            <input
              ref={studentInputRef}
              type="text"
              placeholder="Waiting for scan..."
              className="w-full pl-4 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-2xl font-mono text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              onKeyDown={handleStudentKeyDown}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              {studentId ? <CheckCircle className="text-emerald-500" /> : <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />}
            </div>
          </div>
          
          {studentId && (
            <button 
              onClick={() => { setStudentId(''); }}
              className="mt-4 text-xs font-bold text-gray-400 hover:text-rose-500 uppercase tracking-widest flex items-center gap-2"
            >
              <ArrowRight className="rotate-180" size={14} /> Change Student
            </button>
          )}
        </div>

        {/* Step 2: Book Scan */}
        <div className={`bg-white p-8 rounded-3xl border-2 transition-all ${
          studentId ? 'border-emerald-500 shadow-xl shadow-emerald-50' : 'border-gray-100 opacity-50 pointer-events-none'
        }`}>
          <div className="flex items-center gap-4 mb-6">
            <div className={`p-3 rounded-xl ${studentId ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
              <BookIcon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Step 2: Book Barcode</h3>
              <p className="text-sm text-gray-500">Scan the book's library tag</p>
            </div>
          </div>

          <div className="relative">
            <input
              ref={bookInputRef}
              type="text"
              placeholder={studentId ? "Scan book barcode..." : "Complete Step 1 first"}
              className="w-full pl-4 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-2xl font-mono text-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
              value={bookBarcode}
              onChange={(e) => setBookBarcode(e.target.value)}
              onKeyDown={handleBookKeyDown}
              disabled={!studentId}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {isLoading ? <Loader2 className="animate-spin text-emerald-600" /> : <ArrowRight className="text-gray-300" />}
            </div>
          </div>

          <p className="mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">
            The system auto-submits on 'Enter' key from scanner
          </p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-2xl flex items-center justify-between">
        <div className="flex flex-wrap gap-8">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${studentId ? 'bg-emerald-500' : 'bg-slate-700'}`} />
            <span className="text-sm font-medium">Session: <span className="text-blue-400 font-bold">{studentId || 'Awaiting ID'}</span></span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium">Stock: <span className="text-emerald-400 font-bold">Live Sync</span></span>
          </div>
        </div>
        <div className="text-[10px] font-black uppercase tracking-tighter bg-slate-800 px-3 py-1 rounded-full text-slate-500">
           Hardware Station v2.5
        </div>
      </div>
    </div>
  );
};

export default ScanStation;
