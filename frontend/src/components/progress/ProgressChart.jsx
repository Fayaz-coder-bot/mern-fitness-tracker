import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatDate } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function ProgressChart({ data = [] }) {
  // data is expected in ascending order (oldest → newest)
  const chartData = data
    .filter((p) => p.weight != null)
    .map((p) => ({
      date: formatDate(p.date),
      weight: p.weight,
      waist: p.measurements?.waist ?? null,
      liftingWeight: p.performance?.liftingWeight ?? null,
    }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-4">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
          Progress Over Time
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          Weight, waist, and lifting progression
        </p>
      </div>
      <div className="p-4">
        {chartData.length < 2 ? (
          <EmptyState
            icon="📈"
            title="Not enough data"
            message="Log at least 2 progress entries to see your trend chart."
          />
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#2563eb"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Weight (kg)"
                connectNulls
              />
              <Line
                type="monotone"
                dataKey="waist"
                stroke="#16a34a"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Waist (cm)"
                connectNulls
              />
              <Line
                type="monotone"
                dataKey="liftingWeight"
                stroke="#ea580c"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Lifting (kg)"
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}