import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { dashboardApi } from '../api/dashboard.api';
import { useAuth } from '../context/AuthContext';
import { formatWeight } from '../utils/formatNumber';
import PageHeader from '../components/layout/PageHeader';
import StatCard from '../components/dashboard/StatCard';
import RecentWorkouts from '../components/dashboard/RecentWorkouts';
import RecentNutrition from '../components/dashboard/RecentNutrition';
import ProgressSnapshot from '../components/dashboard/ProgressSnapshot';
import Loader from '../components/common/Loader';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await dashboardApi.get();
        setData(res.data.data);
      } catch (err) {
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <Loader />;
  if (!data) return null;

  const { statCards, recentWorkouts, recentNutrition, progressSnapshot, quote } = data;
  const units = user?.settings?.units || 'metric';

  return (
    <div className="space-y-8">
      <div className="animate-slide-up" style={{ animationDelay: '0.05s' }}>
        <PageHeader
          title={`Hello, ${user?.name?.split(' ')[0] || 'there'} 👋`}
          subtitle="Here is your fitness overview for today"
        />
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <StatCard icon="🏋️" label="Workouts" value={statCards.workoutsThisWeek} subtitle="this week" color="blue" />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <StatCard icon="🔥" label="Calories" value={statCards.caloriesToday} subtitle="today" color="orange" />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <StatCard icon="⚖️" label="Weight" value={statCards.currentWeight != null ? formatWeight(statCards.currentWeight, units) : '—'} color="green" />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.25s' }}>
          <StatCard icon="🎯" label="Streak" value={statCards.streak} subtitle="days" color="purple" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="card-3d rounded-[1.5rem] p-2 h-full">
            <ProgressSnapshot data={progressSnapshot} />
          </div>
        </div>
        
        {/* Luxury 3D Quote Card */}
        <div className="animate-slide-up" style={{ animationDelay: '0.35s' }}>
          <div className="relative card-3d-hover bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-[1.5rem] p-8 text-white h-full overflow-hidden shadow-xl shadow-purple-500/20 flex flex-col justify-center">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-white opacity-20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-black opacity-20 rounded-full blur-2xl"></div>
            
            <p className="text-5xl mb-6 opacity-90 drop-shadow-md">💪</p>
            <p className="text-xl font-bold leading-relaxed relative z-10 drop-shadow-sm">
              "{quote?.text}"
            </p>
            <p className="text-xs text-white/80 mt-8 font-bold uppercase tracking-widest relative z-10">
              Quote of the day
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="card-3d rounded-[1.5rem] p-1">
            <RecentWorkouts workouts={recentWorkouts} />
          </div>
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <div className="card-3d rounded-[1.5rem] p-1">
            <RecentNutrition entries={recentNutrition} />
          </div>
        </div>
      </div>
    </div>
  );
}