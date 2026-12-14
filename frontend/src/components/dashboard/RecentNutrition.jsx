import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';
import { formatCalories } from '../../utils/formatNumber';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

const MEAL_COLORS = {
  breakfast: 'yellow',
  lunch: 'green',
  dinner: 'purple',
  snacks: 'orange',
};

export default function RecentNutrition({ entries = [] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
          Recent Nutrition
        </h2>
        <Link
          to="/nutrition"
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          View all
        </Link>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {entries.length === 0 ? (
          <EmptyState
            icon="🍽️"
            title="No meals logged"
            message="Start tracking your nutrition to see entries here."
          />
        ) : (
          entries.map((n) => (
            <div
              key={n._id}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge color={MEAL_COLORS[n.mealType] || 'gray'}>
                      {n.mealType}
                    </Badge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDate(n.date)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 truncate">
                    {(n.foodItems || []).map((f) => f.name).join(', ')}
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex-shrink-0">
                  {formatCalories(n.totalCalories)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}