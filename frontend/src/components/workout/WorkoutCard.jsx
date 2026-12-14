import { formatDate } from '../../utils/formatDate';
import Badge from '../common/Badge';
import Button from '../common/Button';

const CATEGORY_COLORS = {
  strength: 'blue',
  cardio: 'red',
  flexibility: 'purple',
  other: 'gray',
};

export default function WorkoutCard({ workout, onEdit, onDelete }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
            {workout.title}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {formatDate(workout.date)}
          </p>
        </div>
        <Badge color={CATEGORY_COLORS[workout.category] || 'gray'}>
          {workout.category}
        </Badge>
      </div>

      {workout.exercises?.length > 0 && (
        <ul className="space-y-1 mb-3 text-sm text-gray-700 dark:text-gray-300">
          {workout.exercises.slice(0, 4).map((ex, i) => (
            <li key={i} className="flex items-center gap-1">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span className="truncate">
                {ex.name}
                {ex.sets > 0 && ` · ${ex.sets}x${ex.reps}`}
                {ex.weight > 0 && ` @ ${ex.weight}kg`}
              </span>
            </li>
          ))}
          {workout.exercises.length > 4 && (
            <li className="text-xs text-gray-500 dark:text-gray-400">
              +{workout.exercises.length - 4} more
            </li>
          )}
        </ul>
      )}

      {workout.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {workout.tags.map((t, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
            >
              #{t}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
        <Button size="sm" variant="secondary" onClick={() => onEdit(workout)}>
          Edit
        </Button>
        <Button size="sm" variant="danger" onClick={() => onDelete(workout)}>
          Delete
        </Button>
      </div>
    </div>
  );
}