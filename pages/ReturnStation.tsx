
import React, { useState, useRef, useEffect } from 'react';
import { ArrowDownLeft, Book as BookIcon, CheckCircle, AlertCircle, Loader2, DollarSign, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from './services/api';

const ReturnStation: React.FC = () => {
  const [barcode, setBarcode] = useState('');
  const [lastReturn, setLastReturn] = useState<{ message: string, fine: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  // Day 5: Persistent Focus Trick
  useEffect(() => {
    inputRef.current?.focus();
    
    const handleGlobalClick = () => {
      if (document.activeElement?.tagName !== 'INPUT') {
        inputRef.current?.focus();
      }
    };
    
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleReturn = async () => {
    if (!barcode) return;
    
    setIsLoading(true);
    const loadingToast = toast.loading("Checking in book...");

    try {
      const response = await api.returnBook(barcode);
      toast.success("Return Processed!", { id: loadingToast });
      setLastReturn({ message: response.message, fine: response.fine });
      setBarcode('');
    } catch (error: any) {
      toast.error(error.message || "Return failed", { id: loadingToast });
      setBarcode('');
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleReturn();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <div className="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-2xl mb-4">
          <ArrowDownLeft size={32} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Return Station</h1>
        <p className="text-gray-500 max-w-md mx-auto mt-2 font-medium">
          Place your book under the scanner to instantly return it to inventory.
        </p>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border-2 border-gray-50 space-y-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-emerald-600 text-white rounded-xl">
            <BookIcon size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Scan Library Tag</h3>
            <p className="text-sm text-gray-500">Cursor is automatically focused for scanning</p>
          </div>
        </div>

        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            placeholder="Waiting for barcode scan..."
            className="w-full pl-6 pr-14 py-6 bg-gray-50 border-2 border-gray-100 rounded-3xl font-mono text-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-gray-300"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="absolute right-6 top-1/2 -translate-y-1/2">
            {isLoading ? <Loader2 className="animate-spin text-emerald-600" size={32} /> : <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />}
          </div>
        </div>

        {lastReturn && (
          <div className="p-8 rounded-3xl border-2 animate-in zoom-in-95 duration-200 bg-emerald-50 border-emerald-100">
            <div className="flex items-start gap-5">
              <div className="p-2 rounded-full bg-emerald-200 text-emerald-700">
                <CheckCircle size={28} />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-emerald-900">Book Checked In</h4>
                <p className="mt-1 font-medium text-emerald-700">{lastReturn.message}</p>

                {lastReturn.fine > 0 && (
                  <div className="mt-6 p-4 bg-rose-600 text-white rounded-2xl flex items-center justify-between shadow-lg shadow-rose-200">
                    <div className="flex items-center gap-3">
                      <DollarSign size={20} />
                      <span className="font-bold uppercase tracking-widest text-xs">Overdue Fine Collected</span>
                    </div>
                    <span className="text-2xl font-black">${lastReturn.fine.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-3xl flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
            <Clock className="text-blue-400" size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">System Time</p>
            <p className="font-mono text-sm">{new Date().toLocaleString()}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Station</p>
          <p className="text-sm font-bold text-emerald-400">Inventory Syncing...</p>
        </div>
      </div>
    </div>
  );
};

export default ReturnStation;
