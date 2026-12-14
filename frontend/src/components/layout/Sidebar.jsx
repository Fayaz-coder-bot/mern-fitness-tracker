import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/workouts', label: 'Workouts', icon: '🏋️' },
  { to: '/nutrition', label: 'Nutrition', icon: '🥗' },
  { to: '/progress', label: 'Progress', icon: '📈' },
  { to: '/analytics', label: 'Analytics', icon: '📉' },
  { to: '/profile', label: 'Profile', icon: '👤' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
  { to: '/support', label: 'Support', icon: '💬' },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-white/60 dark:bg-[#0B1120]/80 backdrop-blur-2xl border-r border-slate-200/60 dark:border-slate-800/60 min-h-[calc(100vh-4rem)] p-4 sticky top-16">
      <nav className="space-y-1.5 mt-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 overflow-hidden ${
                isActive
                  ? 'text-blue-700 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-900/30 shadow-inner'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 hover:translate-x-1'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 dark:bg-blue-500 rounded-r-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
                )}
                <span className="text-xl">{link.icon}</span>
                {link.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}