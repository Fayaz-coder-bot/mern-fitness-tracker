import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatDate } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function WorkoutFrequencyChart({
  data = [],
  title = 'Workout Frequency',
  subtitle = 'Workouts per week',
  dataKey = 'count',
  labelKey = 'weekStart',
  barLabel = 'Workouts',
  color = '#3b82f6',
}) {
  const chartData = (data || []).map((d) => ({
    week: formatDate(d[labelKey]),
    value: d[dataKey] || 0,
  }));

  const hasData = chartData.some((d) => d.value > 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
      </div>
      <div className="p-4">
        {!hasData ? (
          <EmptyState
            icon="📊"
            title="No data yet"
            message="Complete some activities to see this chart."
          />
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
                formatter={(v) => [`${v}`, barLabel]}
              />
              <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}