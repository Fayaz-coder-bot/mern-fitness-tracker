import WorkoutCard from './WorkoutCard';
import EmptyState from '../common/EmptyState';
import Skeleton from '../common/Skeleton';

export default function WorkoutList({
  workouts,
  loading,
  onEdit,
  onDelete,
  onAdd,
}) {
  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        <Skeleton className="h-48" count={4} />
      </div>
    );
  }

  if (!workouts.length) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <EmptyState
          icon="🏋️"
          title="No workouts found"
          message="Create your first workout to get started."
          actionLabel="+ Add Workout"
          onAction={onAdd}
        />
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {workouts.map((w) => (
        <WorkoutCard
          key={w._id}
          workout={w}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}