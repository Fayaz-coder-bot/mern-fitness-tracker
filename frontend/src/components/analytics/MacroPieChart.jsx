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
  Protein: '#ef4444',
  Carbs: '#3b82f6',
  Fats: '#f59e0b',
};

export default function MacroPieChart({
  data,
  title = 'Macronutrient Distribution',
  subtitle = 'Protein / Carbs / Fats (grams)',
}) {
  const chartData = data
    ? [
        { name: 'Protein', value: Number(data.protein) || 0 },
        { name: 'Carbs', value: Number(data.carbs) || 0 },
        { name: 'Fats', value: Number(data.fats) || 0 },
      ].filter((d) => d.value > 0)
    : [];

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
            icon="🥗"
            title="No data yet"
            message="Log food items with macros to see distribution."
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
                label={({ name, value }) =>
                  `${name}: ${Math.round(value)}g`
                }
                labelLine={false}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
                formatter={(v) => [`${Math.round(v * 10) / 10}g`, '']}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}