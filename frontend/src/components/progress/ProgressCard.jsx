import { formatDate } from '../../utils/formatDate';
import Button from '../common/Button';

export default function ProgressCard({ entry, onEdit, onDelete }) {
  const hasMeasurements =
    entry.measurements &&
    (entry.measurements.chest ||
      entry.measurements.waist ||
      entry.measurements.arms ||
      entry.measurements.thighs);

  const hasPerformance =
    entry.performance &&
    (entry.performance.runTime || entry.performance.liftingWeight);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {formatDate(entry.date)}
          </p>
          {entry.weight != null && (
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
              {entry.weight} <span className="text-sm font-medium">kg</span>
            </p>
          )}
        </div>
        <span className="text-2xl">📊</span>
      </div>

      {hasMeasurements && (
        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase">
            Measurements
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {entry.measurements.chest > 0 && (
              <div className="bg-gray-50 dark:bg-gray-700/40 rounded p-2">
                <span className="text-gray-500 dark:text-gray-400">Chest:</span>{' '}
                <span className="font-medium">{entry.measurements.chest} cm</span>
              </div>
            )}
            {entry.measurements.waist > 0 && (
              <div className="bg-gray-50 dark:bg-gray-700/40 rounded p-2">
                <span className="text-gray-500 dark:text-gray-400">Waist:</span>{' '}
                <span className="font-medium">{entry.measurements.waist} cm</span>
              </div>
            )}
            {entry.measurements.arms > 0 && (
              <div className="bg-gray-50 dark:bg-gray-700/40 rounded p-2">
                <span className="text-gray-500 dark:text-gray-400">Arms:</span>{' '}
                <span className="font-medium">{entry.measurements.arms} cm</span>
              </div>
            )}
            {entry.measurements.thighs > 0 && (
              <div className="bg-gray-50 dark:bg-gray-700/40 rounded p-2">
                <span className="text-gray-500 dark:text-gray-400">Thighs:</span>{' '}
                <span className="font-medium">
                  {entry.measurements.thighs} cm
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {hasPerformance && (
        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase">
            Performance
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {entry.performance.runTime > 0 && (
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-2">
                <span className="text-gray-500 dark:text-gray-400">Run:</span>{' '}
                <span className="font-medium">
                  {entry.performance.runTime} min
                </span>
              </div>
            )}
            {entry.performance.liftingWeight > 0 && (
              <div className="bg-green-50 dark:bg-green-900/20 rounded p-2">
                <span className="text-gray-500 dark:text-gray-400">Lift:</span>{' '}
                <span className="font-medium">
                  {entry.performance.liftingWeight} kg
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-700">
        <Button size="sm" variant="secondary" onClick={() => onEdit(entry)}>
          Edit
        </Button>
        <Button size="sm" variant="danger" onClick={() => onDelete(entry)}>
          Delete
        </Button>
      </div>
    </div>
  );
}