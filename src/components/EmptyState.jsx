export function EmptyState({
  title = 'No matching places found',
  message = 'Try adjusting your search text or clearing one of the active filters.',
  actionLabel = 'Clear search and filters',
  onAction,
}) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{message}</p>
      {onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
