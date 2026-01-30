
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  BookOpen, Users, CheckCircle, AlertCircle, TrendingUp, Search, 
  Clock, ArrowRight, ShieldCheck, User as UserIcon, DollarSign
} from 'lucide-react';
import { UserRole, DashboardStats, IssuedBook } from '../types';
import { api } from './services/api';

const chartData = [
  { name: 'Mon', issued: 12, returned: 8 },
  { name: 'Tue', issued: 19, returned: 15 },
  { name: 'Wed', issued: 15, returned: 12 },
  { name: 'Thu', issued: 22, returned: 18 },
  { name: 'Fri', issued: 30, returned: 25 },
  { name: 'Sat', issued: 10, returned: 20 },
  { name: 'Sun', issued: 5, returned: 8 },
];

const Dashboard: React.FC<{ role: UserRole }> = ({ role }) => {
  const [stats, setStats] = useState<any>(null);
  const [history, setHistory] = useState<IssuedBook[]>([]);
  const [searchMember, setSearchMember] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const dashboardStats = await api.getDashboardStats();
      setStats(dashboardStats);

      const user = await api.getProfile();
      if (role === UserRole.STUDENT) {
        const userHistory = await api.getStudentHistory(user.member_id);
        setHistory(userHistory);
      } else {
        const allTx = api.getTransactions();
        setHistory(allTx.slice(0, 5));
      }
    };
    fetchData();
  }, [role]);

  if (!stats) return <div className="p-8 text-center animate-pulse">Loading dashboard data...</div>;

  const isTeacher = role === UserRole.TEACHER;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {isTeacher ? 'Library Overview' : 'My Library Portal'}
          </h1>
          <p className="text-slate-500 font-medium">
            {isTeacher ? "Comprehensive stats for LibriFlow management." : "Track your borrowed books and pending returns."}
          </p>
        </div>
        <div className="bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">System Live</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Books" value={stats.totalBooks} icon={BookOpen} color="bg-blue-600" />
        <StatCard 
          title={isTeacher ? "Issued Books" : "My Borrowed"} 
          value={isTeacher ? stats.issuedBooks : history.filter(h => h.status === 'ISSUED').length} 
          icon={isTeacher ? Users : CheckCircle} 
          color="bg-indigo-600" 
        />
        <StatCard 
          title={isTeacher ? "Available" : "Due Soon"} 
          value={isTeacher ? stats.availableBooks : history.filter(h => h.status === 'ISSUED').length} 
          icon={Clock} 
          color="bg-emerald-600" 
        />
        <StatCard 
          title={isTeacher ? "Total Fines" : "My Fines"} 
          value={`$${isTeacher ? stats.overdueFines.toFixed(2) : history.reduce((acc, h) => acc + h.fine_amount, 0).toFixed(2)}`} 
          icon={AlertCircle} 
          color="bg-rose-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area (Chart for Teacher, Active List for Student) */}
        <div className="lg:col-span-2 space-y-8">
          {isTeacher ? (
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/50">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Weekly Activity</h3>
                  <p className="text-sm text-gray-500 font-medium">Book distribution trends</p>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-black">
                  <TrendingUp size={14} /> +12%
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorIssued" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                    <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="issued" stroke="#4f46e5" fillOpacity={1} fill="url(#colorIssued)" strokeWidth={4} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-6">My Recent History</h3>
              <div className="overflow-hidden rounded-2xl border border-gray-100">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[10px] uppercase font-black tracking-widest text-gray-400">
                    <tr>
                      <th className="px-6 py-4">Book</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Due Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {history.map((h) => (
                      <tr key={h.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900">{h.book_title}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${
                            h.status === 'ISSUED' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {h.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-500 font-medium">{h.due_date}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {isTeacher && (
            <div className="bg-slate-900 p-8 rounded-[2rem] text-white flex items-center justify-between shadow-2xl">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Quick Student Search</h3>
                <div className="relative w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search by name or Member ID..."
                    value={searchMember}
                    onChange={(e) => setSearchMember(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none placeholder:text-slate-600 transition-all"
                  />
                </div>
              </div>
              <div className="hidden md:flex flex-col items-end gap-1">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Members</p>
                 <p className="text-4xl font-black text-blue-400">{stats.totalMembers}</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Activity */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
               <Clock size={18} className="text-blue-600" />
               {isTeacher ? 'Recent Activity' : 'System Alerts'}
            </h3>
            <div className="space-y-6">
              {history.length > 0 ? history.slice(0, 4).map((t, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110 ${
                    t.status === 'ISSUED' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {t.status === 'ISSUED' ? <ArrowRight size={20} /> : <CheckCircle size={20} />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 line-clamp-1">{t.book_title}</p>
                    <p className="text-xs text-gray-500 font-medium">
                      {isTeacher ? t.student_name : `Due in ${Math.max(0, Math.ceil((new Date(t.due_date).getTime() - new Date().getTime()) / (1000 * 3600 * 24)))} days`}
                    </p>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-gray-400 italic">No activity yet.</p>
              )}
            </div>
            {isTeacher && (
              <button className="w-full mt-8 py-4 bg-slate-50 text-slate-500 font-bold rounded-2xl hover:bg-slate-100 transition-colors text-sm">
                View Full Logs
              </button>
            )}
          </div>

          {!isTeacher && (
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2rem] text-white shadow-xl shadow-blue-200">
               <ShieldCheck size={32} className="mb-4 text-blue-200" />
               <h4 className="font-bold text-lg mb-2">Member Standing</h4>
               <p className="text-sm text-blue-100 opacity-80 leading-relaxed mb-6">Your account is in good standing. You can borrow up to 3 more books.</p>
               <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                 <div className="w-2/3 h-full bg-white"></div>
               </div>
               <p className="mt-2 text-[10px] font-black uppercase tracking-widest text-blue-200 text-right">Borrowing Limit: 2/5</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string | number, icon: any, color: string }> = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-5 transition-all hover:shadow-xl hover:-translate-y-1">
    <div className={`${color} p-4 rounded-2xl text-white shadow-lg shadow-${color.split('-')[1]}-200`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
    </div>
  </div>
);

export default Dashboard;
