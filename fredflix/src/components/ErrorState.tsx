interface ErrorStateProps {
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  actionLabel = 'Try again',
  onAction,
}: ErrorStateProps) {
  return (
    <div
      className="error-state"
      role="alert"
    >
      <h3>{title}</h3>
      <p>{message}</p>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="button button-secondary"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
