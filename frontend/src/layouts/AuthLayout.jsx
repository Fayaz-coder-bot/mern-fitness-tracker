import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#030712] overflow-hidden">
      
      {/* 🌟 Deep 3D Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-cyan-400/20 dark:bg-cyan-600/20 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-xl shadow-blue-500/30 flex items-center justify-center text-4xl mb-4 animate-float">
            🏋️
          </div>
          <h1 className="text-3xl font-extrabold text-gradient tracking-tight">
            Fitness Tracker
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Level up your fitness journey
          </p>
        </div>
        
        {/* 3D Glass Card */}
        <div className="glass p-8 rounded-[2rem] shadow-2xl shadow-slate-200/50 dark:shadow-black/50">
          <Outlet />
        </div>
      </div>
    </div>
  );
}