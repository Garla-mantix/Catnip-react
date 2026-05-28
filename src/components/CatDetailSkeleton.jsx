// ------------------------------------------------------------
// Placeholder shown while the cat detail page is loading.
// ------------------------------------------------------------
export default function CatDetailSkeleton() {
  return (
    <div aria-hidden="true" aria-busy="true">
      <div className="skeleton skeleton-back" />

      <article className="cat-detail cat-detail-skeleton">
        <div className="skeleton skeleton-detail-image" />

        <div className="cat-detail-info">
          <div className="skeleton skeleton-detail-title" />
          <div className="skeleton skeleton-detail-origin" />

          <div className="skeleton skeleton-detail-line" />
          <div className="skeleton skeleton-detail-line" />
          <div className="skeleton skeleton-detail-line" />
          <div className="skeleton skeleton-detail-line is-short" />

          <div className="skeleton skeleton-detail-btn" />
        </div>
      </article>
    </div>
  );
}
