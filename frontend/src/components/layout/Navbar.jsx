import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import NotificationBell from '../notifications/NotificationBell';
import ChatBot from '../chatbot/ChatBot'; 

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false); 
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const initials = (user?.name || '?').split(' ').map((p) => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();

  return (
    <header className="h-16 glass border-b border-slate-200/50 dark:border-slate-800/50 flex items-center px-4 md:px-6 sticky top-0 z-40 shadow-sm relative">
      <Link to="/dashboard" className="text-2xl font-extrabold text-gradient tracking-tight">
        🏋️ Fitness Tracker
      </Link>

      <div className="flex-1" />

      <div className="flex items-center gap-2 md:gap-4">
        
        {/* 🌟 ASK ME BUTTON (Red & White) */}
        <div className="relative">
          <button 
            onClick={() => setIsChatOpen(!isChatOpen)} 
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
          >
            AskMe
          </button>
          
          {/* Chatbot Component Dropdown */}
          <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </div>

        {/* Theme Toggle */}
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <span className="text-xl">{theme === 'light' ? '🌙' : '☀️'}</span>
        </button>

        {/* Notification Bell */}
        <NotificationBell />

        {/* User Menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 p-0.5 rounded-full ring-2 ring-transparent hover:ring-blue-500/50 transition-all duration-300 shadow-md"
          >
            {user?.profilePic ? (
              <img src={user.profilePic.startsWith('http') ? user.profilePic : `http://localhost:5000${user.profilePic}`} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
            ) : (
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-sm font-bold flex items-center justify-center">
                {initials || '?'}
              </span>
            )}
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 py-2 animate-slide-up origin-top-right">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
              <div className="py-1">
                <NavLink to="/profile" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">My Profile</NavLink>
                <NavLink to="/settings" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Settings</NavLink>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">Logout</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}