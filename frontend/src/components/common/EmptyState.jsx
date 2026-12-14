import Button from './Button';

export default function EmptyState({
  icon = '📭',
  title = 'Nothing here yet',
  message = '',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-5xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
        {title}
      </h3>
      {message && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 max-w-md">
          {message}
        </p>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  );
}