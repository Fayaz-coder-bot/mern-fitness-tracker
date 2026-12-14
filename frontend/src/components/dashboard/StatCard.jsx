export default function StatCard({ icon, label, value, subtitle, color = 'blue' }) {
  const themes = {
    blue: { bg: 'from-blue-500/20 to-cyan-500/5', text: 'text-blue-600 dark:text-blue-400', glow: 'group-hover:shadow-blue-500/30' },
    green: { bg: 'from-emerald-500/20 to-teal-500/5', text: 'text-emerald-600 dark:text-emerald-400', glow: 'group-hover:shadow-emerald-500/30' },
    purple: { bg: 'from-purple-500/20 to-pink-500/5', text: 'text-purple-600 dark:text-purple-400', glow: 'group-hover:shadow-purple-500/30' },
    orange: { bg: 'from-orange-500/20 to-amber-500/5', text: 'text-orange-600 dark:text-orange-400', glow: 'group-hover:shadow-orange-500/30' },
  };

  const t = themes[color];

  return (
    <div className={`group relative card-3d card-3d-hover rounded-[1.5rem] p-6 overflow-hidden cursor-default`}>
      
      {/* Background Gradient Blur */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${t.bg} rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>
      
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
            {label}
          </p>
          <p className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {value} <span className="text-sm font-semibold text-slate-400">{subtitle}</span>
          </p>
        </div>
        
        {/* 3D Icon */}
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-white dark:bg-slate-800 shadow-lg ${t.text} group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500`}>
          {icon}
        </div>
      </div>
    </div>
  );
}