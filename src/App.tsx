import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Map as MapIcon, 
  TrendingUp, 
  BookOpen, 
  Bell, 
  Settings, 
  Search, 
  LayoutDashboard,
  Menu,
  X
} from 'lucide-react';
import Dashboard from './views/Dashboard';
import Commodities from './views/Commodities';
import MarketMap from './views/MarketMap';
import Forecasts from './views/Forecasts';
import Education from './views/Education';

export type View = 'dashboard' | 'commodities' | 'forecasts' | 'market-map' | 'education';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { id: View; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'commodities', label: 'Commodities', icon: <BarChart3 size={18} /> },
    { id: 'forecasts', label: 'Forecasts', icon: <TrendingUp size={18} /> },
    { id: 'market-map', label: 'Market Map', icon: <MapIcon size={18} /> },
    { id: 'education', label: 'Education', icon: <BookOpen size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-zinc-100 shadow-sm">
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 h-16">
          <div className="flex items-center gap-8">
            <span className="text-xl font-extrabold tracking-tight text-primary font-display cursor-pointer" onClick={() => setCurrentView('dashboard')}>
              Pantau Pangan Pekanbaru
            </span>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                    className={`relative py-1 text-sm font-medium transition-colors hover:text-primary cursor-pointer active:scale-95 ${
                    currentView === item.id ? 'text-primary font-bold' : 'text-zinc-500'
                  }`}
                >
                  {item.label}
                  {currentView === item.id && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-primary"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
              <input
                className="pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-full text-sm focus:outline-none focus:border-primary w-64 transition-all"
                placeholder="Search..."
                type="text"
              />
            </div>
            
            <div className="flex items-center gap-2">
                <button className="p-2 text-zinc-500 hover:bg-zinc-100 rounded-full transition-colors cursor-pointer active:scale-90">
                <Bell size={20} />
              </button>
                <button className="p-2 text-zinc-500 hover:bg-zinc-100 rounded-full transition-colors cursor-pointer active:scale-90">
                <Settings size={20} />
              </button>
              <div className="w-8 h-8 rounded-full overflow-hidden border border-zinc-200 ml-2">
                <img
                  alt="User"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Mobile menu toggle */}
              <button 
                className="md:hidden p-2 text-zinc-500 hover:bg-zinc-100 rounded-full transition-colors cursor-pointer active:scale-90"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </nav>
        
        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-b border-zinc-100 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                      className={`flex items-center gap-3 py-2 text-base font-medium transition-colors cursor-pointer active:scale-95 ${
                      currentView === item.id ? 'text-primary font-bold' : 'text-zinc-500'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-7xl mx-auto p-6"
          >
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'commodities' && <Commodities />}
            {currentView === 'market-map' && <MarketMap />}
            {currentView === 'forecasts' && <Forecasts />}
            {currentView === 'education' && <Education />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 mt-12 border-t border-zinc-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-400">Pantau Pangan Pekanbaru</span>
            <span className="text-xs text-zinc-500">|</span>
            <span className="text-xs text-zinc-500 font-display">© {new Date().getFullYear()} Teknik Informatika, Universitas Riau</span>
          </div>
          <div className="flex gap-6">
            <a className="text-xs text-zinc-400 hover:text-primary transition-colors font-display" href="#">Methodology</a>
            <a className="text-xs text-zinc-400 hover:text-primary transition-colors font-display" href="#">Privacy Policy</a>
            <a className="text-xs text-zinc-400 hover:text-primary transition-colors font-display" href="#">Contact Support</a>
            <a className="text-xs text-zinc-400 hover:text-primary transition-colors font-display" href="#">Open Data API</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
