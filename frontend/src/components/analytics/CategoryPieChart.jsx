import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import EmptyState from '../common/EmptyState';

const COLORS = {
  strength: '#3b82f6',
  cardio: '#ef4444',
  flexibility: '#8b5cf6',
  other: '#6b7280',
};

const FALLBACK_COLORS = ['#3b82f6', '#ef4444', '#8b5cf6', '#f59e0b', '#10b981'];

export default function CategoryPieChart({
  data = [],
  title = 'Category Distribution',
  subtitle = 'All workouts by category',
}) {
  const chartData = (data || []).map((d) => ({
    name: d.category,
    value: d.count,
  }));

  const total = chartData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
      </div>
      <div className="p-4">
        {total === 0 ? (
          <EmptyState
            icon="🥧"
            title="No data yet"
            message="Add workouts to see category breakdown."
          />
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={2}
                label={({ name, percent }) =>
                  `${name} (${(percent * 100).toFixed(0)}%)`
                }
                labelLine={false}
              >
                {chartData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[entry.name] || FALLBACK_COLORS[i % FALLBACK_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}