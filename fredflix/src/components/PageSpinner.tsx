export function PageSpinner({ label = 'Loading content...' }: { label?: string }) {
  return (
    <div
      className="page-spinner"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <span className="spinner-dot" />
      <span className="spinner-dot" />
      <span className="spinner-dot" />
    </div>
  );
}
