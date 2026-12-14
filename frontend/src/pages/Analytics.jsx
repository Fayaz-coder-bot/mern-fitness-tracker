import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { toast } from 'react-toastify';
import { analyticsApi } from '../api/analytics.api';
import useDebounce from '../hooks/useDebounce';
import { formatDate } from '../utils/formatDate';
import PageHeader from '../components/layout/PageHeader';
import Select from '../components/common/Select';
import Input from '../components/common/Input';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import LiftingProgressChart from '../components/analytics/LiftingProgressChart';
import WorkoutFrequencyChart from '../components/analytics/WorkoutFrequencyChart';
import CategoryPieChart from '../components/analytics/CategoryPieChart';
import CalorieTrendChart from '../components/analytics/CalorieTrendChart';
import MacroPieChart from '../components/analytics/MacroPieChart';

export default function Analytics() {
  const [weeks, setWeeks] = useState('8');
  const [days, setDays] = useState('30');
  const [exercise, setExercise] = useState('');
  const debouncedExercise = useDebounce(exercise, 500);

  const [workoutData, setWorkoutData] = useState(null);
  const [nutritionData, setNutritionData] = useState(null);
  const [loadingWorkouts, setLoadingWorkouts] = useState(true);
  const [loadingNutrition, setLoadingNutrition] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      setLoadingWorkouts(true);
      try {
        const params = { weeks };
        if (debouncedExercise.trim()) params.exercise = debouncedExercise.trim();
        const res = await analyticsApi.workouts(params);
        if (!cancelled) setWorkoutData(res.data.data);
      } catch (err) {
        if (!cancelled) {
          toast.error(
            err.response?.data?.message || 'Failed to load workout analytics'
          );
        }
      } finally {
        if (!cancelled) setLoadingWorkouts(false);
      }
    };
    fetch();
    return () => {
      cancelled = true;
    };
  }, [weeks, debouncedExercise]);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      setLoadingNutrition(true);
      try {
        const res = await analyticsApi.nutrition({ days });
        if (!cancelled) setNutritionData(res.data.data);
      } catch (err) {
        if (!cancelled) {
          toast.error(
            err.response?.data?.message || 'Failed to load nutrition analytics'
          );
        }
      } finally {
        if (!cancelled) setLoadingNutrition(false);
      }
    };
    fetch();
    return () => {
      cancelled = true;
    };
  }, [days]);

  const exerciseHistoryMapped =
    workoutData?.exerciseHistory?.map((h) => ({
      date: h.date,
      weight: h.maxWeight,
    })) || [];

  const dailyConsumptionData =
    nutritionData?.dailyConsumption?.map((d) => ({
      date: formatDate(d.date),
      calories: d.calories || 0,
    })) || [];

  const hasDailyData = dailyConsumptionData.some((d) => d.calories > 0);

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Visualize your fitness progress with charts"
      />

      {/* Global filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
        <div className="grid md:grid-cols-3 gap-3">
          <Select
            label="Workout period (weeks)"
            value={weeks}
            onChange={(e) => setWeeks(e.target.value)}
            options={[
              { value: '4', label: 'Last 4 weeks' },
              { value: '8', label: 'Last 8 weeks' },
              { value: '12', label: 'Last 12 weeks' },
              { value: '16', label: 'Last 16 weeks' },
              { value: '26', label: 'Last 26 weeks' },
            ]}
          />
          <Select
            label="Nutrition period (days)"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            options={[
              { value: '7', label: 'Last 7 days' },
              { value: '30', label: 'Last 30 days' },
              { value: '60', label: 'Last 60 days' },
              { value: '90', label: 'Last 90 days' },
            ]}
          />
          <Input
            label="Exercise history (search)"
            placeholder="e.g. Bench Press"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
          />
        </div>
      </div>

      {/* WORKOUT ANALYTICS */}
      <section className="mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
          🏋️ Workout Analytics
        </h2>

        {loadingWorkouts ? (
          <Loader />
        ) : (
          <div className="grid lg:grid-cols-2 gap-4">
            <LiftingProgressChart
              data={workoutData?.liftingProgress || []}
              title="Lifting Weight Progress"
              subtitle={`Max weight per session (last ${weeks} weeks)`}
              dataKey="weight"
              yLabel="Weight (kg)"
            />
            <WorkoutFrequencyChart
              data={workoutData?.frequency || []}
              title="Workout Frequency"
              subtitle={`Workouts per week (last ${weeks} weeks)`}
            />
            <CategoryPieChart data={workoutData?.categoryDistribution || []} />

            {/* Exercise history — inline with mapped data */}
            {debouncedExercise.trim() ? (
              <LiftingProgressChart
                data={exerciseHistoryMapped}
                title={`Exercise History: ${debouncedExercise}`}
                subtitle="Max weight per session for this exercise"
                dataKey="weight"
                yLabel="Max weight (kg)"
                color="#10b981"
              />
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                    Exercise History
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Search an exercise above to see its history
                  </p>
                </div>
                <EmptyState
                  icon="🔍"
                  title="Search an exercise"
                  message="Type an exercise name (e.g. Bench Press) in the field above."
                />
              </div>
            )}
          </div>
        )}
      </section>

      {/* NUTRITION ANALYTICS */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
          🍽️ Nutrition Analytics
        </h2>

        {loadingNutrition ? (
          <Loader />
        ) : (
          <div className="grid lg:grid-cols-2 gap-4">
            <CalorieTrendChart
              data={nutritionData?.calorieTrend || []}
              title="Calorie Intake Trend"
              subtitle={`Daily calories (last ${days} days)`}
            />
            <MacroPieChart data={nutritionData?.macroDistribution} />

            {/* Daily consumption bar — inline */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                  Daily Consumption
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Calories per day (last 7 days)
                </p>
              </div>
              <div className="p-4">
                {!hasDailyData ? (
                  <EmptyState
                    icon="🍽️"
                    title="No data yet"
                    message="Log meals to see daily consumption."
                  />
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={dailyConsumptionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11 }}
                        stroke="#9ca3af"
                      />
                      <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '6px',
                          fontSize: '12px',
                        }}
                        formatter={(v) => [`${v} kcal`, 'Calories']}
                      />
                      <Bar
                        dataKey="calories"
                        fill="#ea580c"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}