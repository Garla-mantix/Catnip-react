// ------------------------------------------------------------
// Renders pagination buttons.
//
// Props:
//   page        – current page (1-indexed)
//   totalPages  – total number of pages
//   onChange    – callback the parent uses to update its page state
// ------------------------------------------------------------
export default function Pagination({ page, totalPages, onChange }) {
  // Switch page and scroll back to the top.
  const go = (next) => {
    onChange(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build the numeric page list once so JSX below stays clean.
  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <nav className="pagination" aria-label="Page navigation">
      {/* "Previous" disabled on page 1. */}
      <button
        onClick={() => go(page - 1)}
        disabled={page === 1}
      >
        &laquo; Previous
      </button>

      {/* One numbered button per page – mark the current one with the "active" class. */}
      {pages.map(i => (
        <button
          key={i}
          className={i === page ? 'active' : ''}
          onClick={() => go(i)}
        >
          {i}
        </button>
      ))}

      {/* "Next" disabled on the last page. */}
      <button
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
      >
        Next &raquo;
      </button>
    </nav>
  );
}
