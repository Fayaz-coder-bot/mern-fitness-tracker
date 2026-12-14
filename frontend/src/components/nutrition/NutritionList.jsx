import NutritionCard from './NutritionCard';
import EmptyState from '../common/EmptyState';
import Skeleton from '../common/Skeleton';

export default function NutritionList({
  entries,
  loading,
  onEdit,
  onDelete,
  onAdd,
}) {
  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        <Skeleton className="h-56" count={4} />
      </div>
    );
  }

  if (!entries.length) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <EmptyState
          icon="🍽️"
          title="No nutrition logs found"
          message="Start tracking your meals to see entries here."
          actionLabel="+ Log Nutrition"
          onAction={onAdd}
        />
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {entries.map((n) => (
        <NutritionCard
          key={n._id}
          entry={n}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}