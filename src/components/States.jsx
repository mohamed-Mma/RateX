export function Skeleton({ h = 20, w = '100%', r = 8 }) {
  return <span className="skeleton" style={{ height: h, width: w, borderRadius: r }} aria-hidden="true" />;
}

export function CardLoading({ label = 'Loading…', h = 220 }) {
  return (
    <div className="card-loading" style={{ minHeight: h }} role="status" aria-live="polite">
      <Skeleton h={14} w="40%" />
      <Skeleton h={h - 70} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <strong>Couldn’t load data</strong>
      <p>{error?.message || 'Something went wrong.'}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
