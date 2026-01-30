
import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, Clock, AlertCircle, DollarSign, ArrowRightLeft } from 'lucide-react';
import { IssuedBook, UserRole } from '../types';
import { api } from './services/api';

const Transactions: React.FC<{ role: UserRole }> = ({ role }) => {
  const [filter, setFilter] = useState<'ALL' | 'ISSUED' | 'RETURNED' | 'OVERDUE'>('ALL');
  const [txData, setTxData] = useState<IssuedBook[]>(api.getTransactions());

  useEffect(() => {
    setTxData(api.getTransactions());
  }, []);

  const filteredData = filter === 'ALL' 
    ? txData 
    : txData.filter(t => {
        if (filter === 'OVERDUE') {
           return t.status === 'ISSUED' && new Date(t.due_date) < new Date();
        }
        return t.status === filter;
      });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transaction Logs</h1>
          <p className="text-gray-500">Comprehensive history of library activity and revenue.</p>
        </div>
        {role === UserRole.TEACHER && (
          <div className="flex gap-3">
             <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-3">
               <DollarSign size={18} className="text-emerald-600" />
               <div>
                 <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Total Fines</p>
                 <p className="text-sm font-black text-emerald-700">
                    ${txData.reduce((acc, t) => acc + (t.fine_amount || 0), 0).toFixed(2)}
                 </p>
               </div>
             </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-50 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex bg-gray-50 p-1 rounded-xl">
            {(['ALL', 'ISSUED', 'RETURNED', 'OVERDUE'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                  filter === type 
                  ? 'bg-white text-blue-600 shadow-md' 
                  : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
            <input 
              type="text" 
              placeholder="Filter by name or book ID..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-bold tracking-widest">
              <tr>
                <th className="px-8 py-5">TXN Details</th>
                <th className="px-8 py-5">Book</th>
                <th className="px-8 py-5">Member</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Fine</th>
                <th className="px-8 py-5">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredData.map((t) => (
                <tr key={t.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-8 py-5">
                    <span className="font-mono text-[10px] text-gray-400 font-bold">#TXN-{t.id.slice(0, 6).toUpperCase()}</span>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold text-gray-900">{t.book_title}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">ID: {t.book_id}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-black text-xs">
                        {t.student_name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{t.student_name}</p>
                        <p className="text-[10px] text-gray-400 font-bold">{t.student_id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight ${
                      t.status === 'ISSUED' ? 'bg-blue-100 text-blue-700' :
                      t.status === 'RETURNED' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-rose-100 text-rose-700'
                    }`}>
                      {t.status === 'ISSUED' && <Clock size={12} />}
                      {t.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <p className={`text-sm font-black ${t.fine_amount > 0 ? 'text-rose-600' : 'text-gray-900'}`}>
                      ${t.fine_amount.toFixed(2)}
                    </p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[10px] text-gray-500">
                         <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                         <span className="font-bold">OUT:</span> {t.issue_date}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-500">
                         <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                         <span className="font-bold">DUE:</span> {t.due_date}
                      </div>
                      {t.return_date && (
                         <div className="flex items-center gap-2 text-[10px] text-emerald-600">
                           <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                           <span className="font-bold uppercase tracking-widest">RCVD: {t.return_date}</span>
                         </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredData.length === 0 && (
          <div className="p-20 text-center">
            <div className="bg-gray-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <ArrowRightLeft className="text-gray-200" size={40} />
            </div>
            <p className="font-black text-gray-900 text-xl tracking-tight">Clean Slate</p>
            <p className="text-sm text-gray-400 font-medium">No transactions match your current view.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
