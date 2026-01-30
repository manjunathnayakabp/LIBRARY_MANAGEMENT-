
import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Transactions from './pages/Transactions';
import ScanStation from './pages/ScanStation';
import ReturnStation from './pages/ReturnStation';
import Members from './pages/Members';
import { UserRole, User } from './types';
import { api } from './pages/services/api';
import { ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = api.getToken();
      if (token) {
        try {
          const userProfile = await api.getProfile();
          setCurrentUser(userProfile);
          setIsLoggedIn(true);
        } catch (error) {
          api.logout();
        }
      }
      setIsInitializing(false);
    };

    initAuth();
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    api.logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActivePage('dashboard');
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-blue-600">
            <ShieldCheck size={24} />
          </div>
        </div>
        <p className="mt-4 text-slate-500 font-bold animate-pulse">Establishing Secure Session...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '1rem',
            background: '#334155',
            color: '#fff',
            fontSize: '0.875rem',
            fontWeight: '600',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
        }}
      />
      <Layout 
        user={currentUser} 
        onLogout={handleLogout} 
        activePage={activePage} 
        setActivePage={setActivePage}
      >
        {activePage === 'dashboard' && <Dashboard role={currentUser!.role} />}
        {activePage === 'scan-station' && <ScanStation />}
        {activePage === 'return-station' && <ReturnStation />}
        {activePage === 'inventory' && <Inventory role={currentUser!.role} />}
        {activePage === 'transactions' && <Transactions role={currentUser!.role} />}
        {activePage === 'members' && <Members />}
      </Layout>
    </>
  );
};

export default App;
