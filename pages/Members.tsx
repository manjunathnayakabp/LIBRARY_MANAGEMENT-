
import React, { useState, useEffect } from 'react';
import { Search, Users, Mail, UserCheck, ShieldAlert, ArrowRight } from 'lucide-react';
import { api } from './services/api';

const Members: React.FC = () => {
  const [query, setQuery] = useState('');
  const [members, setMembers] = useState<{name: string, id: string, email: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    handleSearch();
  }, []);

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const results = await api.searchMembers(query);
      setMembers(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Member Directory</h1>
          <p className="text-gray-500 font-medium">Search and manage active students and faculty.</p>
        </div>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-bold border border-blue-100 flex items-center gap-2">
           <UserCheck size={14} /> 128 Total Registered
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xl shadow-slate-200/50">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or Member ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pl-12 pr-32 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
          />
          <button 
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-colors"
          >
            Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          [1,2,3].map(i => (
            <div key={i} className="bg-white h-48 rounded-[2rem] border border-gray-100 animate-pulse"></div>
          ))
        ) : members.map((member) => (
          <div key={member.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-blue-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-2xl font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {member.name[0]}
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900">{member.name}</h3>
                <p className="text-sm font-bold text-blue-500">{member.id}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                <Mail size={16} className="text-gray-400" />
                {member.email}
              </div>
              <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] font-black uppercase text-emerald-600">Active Standing</span>
                </div>
                <button className="text-blue-600 p-2 hover:bg-blue-50 rounded-xl transition-colors">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {members.length === 0 && !isLoading && (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldAlert size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">No Members Found</h3>
            <p className="text-gray-500">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Members;
