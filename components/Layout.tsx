
import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  ArrowRightLeft, 
  LogOut, 
  Menu, 
  X,
  Library,
  Scan,
  ArrowDownLeft
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
  activePage: string;
  setActivePage: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activePage, setActivePage }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'scan-station', label: 'Issue Station', icon: Scan, roles: [UserRole.TEACHER] },
    { id: 'return-station', label: 'Return Station', icon: ArrowDownLeft, roles: [UserRole.TEACHER] },
    { id: 'inventory', label: 'Book Inventory', icon: BookOpen, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'transactions', label: 'Transactions', icon: ArrowRightLeft, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'members', label: 'Members', icon: Users, roles: [UserRole.TEACHER] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`bg-slate-900 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} fixed md:relative h-full z-30 shadow-2xl shadow-slate-950/50`}>
        <div className="p-6 flex items-center gap-3">
          <Library className="text-blue-400 w-8 h-8 shrink-0" />
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight truncate">LibriFlow</span>}
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                activePage === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-gray-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} className="shrink-0" />
              {isSidebarOpen && <span className="font-semibold text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 right-0 px-4">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 p-3 rounded-xl text-gray-500 hover:bg-red-900/20 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} className="shrink-0" />
            {isSidebarOpen && <span className="font-semibold text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col relative">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-4 flex justify-between items-center sticky top-0 z-20">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">{user.username}</p>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-tighter bg-blue-50 px-2 py-0.5 rounded">{user.role}</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold border-2 border-white shadow-md">
              {user.username[0].toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
