import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

const CATEGORY_COLORS = {
  strength: 'blue',
  cardio: 'red',
  flexibility: 'purple',
  other: 'gray',
};

export default function RecentWorkouts({ workouts = [] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
          Recent Workouts
        </h2>
        <Link
          to="/workouts"
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          View all
        </Link>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {workouts.length === 0 ? (
          <EmptyState
            icon="🏋️"
            title="No workouts yet"
            message="Log your first workout to see it here."
          />
        ) : (
          workouts.map((w) => (
            <div
              key={w._id}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-gray-100 truncate">
                    {w.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {formatDate(w.date)} • {w.exercises?.length || 0} exercise(s)
                  </p>
                </div>
                <Badge color={CATEGORY_COLORS[w.category] || 'gray'}>
                  {w.category}
                </Badge>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}