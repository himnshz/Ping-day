import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { PingProvider } from './contexts/PingContext';
import { Dashboard } from './views/Dashboard';
import { AddPing } from './views/AddPing';
import { Home, Plus, Settings } from 'lucide-react';

const Navbar: React.FC = () => {
    const location = useLocation();
    
    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md bg-white/90 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-full px-6 py-3 flex justify-between items-center z-50">
            <Link to="/" className={`p-3 rounded-full transition-all ${location.pathname === '/' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}>
                <Home size={24} strokeWidth={2.5} />
            </Link>
            
            <Link to="/add" className="bg-black text-white p-4 rounded-full shadow-lg shadow-slate-400/50 transform -translate-y-6 hover:scale-105 transition-transform active:scale-95 border-4 border-[#f8fafc]">
                <Plus size={28} strokeWidth={3} />
            </Link>

            <button className="p-3 rounded-full text-slate-400 hover:text-slate-600 transition-all">
                <Settings size={24} strokeWidth={2.5} />
            </button>
        </div>
    );
};

const Layout: React.FC<{children: React.ReactNode}> = ({ children }) => {
    return (
        <div className="min-h-screen max-w-md mx-auto bg-[#f8fafc] text-slate-900 relative">
            <div className="p-6">
                {children}
            </div>
            <Navbar />
        </div>
    );
}

const App: React.FC = () => {
  return (
    <PingProvider>
        <HashRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/add" element={<AddPing />} />
                </Routes>
            </Layout>
        </HashRouter>
    </PingProvider>
  );
};

export default App;
