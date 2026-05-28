// ------------------------------------------------------------
// Placeholder card shown while the breed list is loading.
// ------------------------------------------------------------
export default function CatCardSkeleton() {
  return (
    <article className="cat-card cat-card-skeleton" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="cat-card-body">
        <div className="skeleton skeleton-line skeleton-title" />
        <div className="skeleton skeleton-line skeleton-origin" />

        <dl className="cat-card-meta">
          <div>
            <div className="skeleton skeleton-line skeleton-label" />
            <div className="skeleton skeleton-line skeleton-value" />
          </div>
          <div>
            <div className="skeleton skeleton-line skeleton-label" />
            <div className="skeleton skeleton-line skeleton-value" />
          </div>
        </dl>

        <div className="cat-card-actions">
          <div className="skeleton skeleton-btn" />
          <div className="skeleton skeleton-btn" />
        </div>
      </div>
    </article>
  );
}
