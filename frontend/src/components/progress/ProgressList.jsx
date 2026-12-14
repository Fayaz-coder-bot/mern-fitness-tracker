import ProgressCard from './ProgressCard';
import EmptyState from '../common/EmptyState';
import Skeleton from '../common/Skeleton';

export default function ProgressList({
  entries,
  loading,
  onEdit,
  onDelete,
  onAdd,
}) {
  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        <Skeleton className="h-52" count={4} />
      </div>
    );
  }

  if (!entries.length) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <EmptyState
          icon="📊"
          title="No progress entries yet"
          message="Log your weight and measurements to track your journey."
          actionLabel="+ Log Progress"
          onAction={onAdd}
        />
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {entries.map((p) => (
        <ProgressCard key={p._id} entry={p} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}