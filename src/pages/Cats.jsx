import { useMemo, useState } from 'react';
import { useCats } from '../hooks/useCats.js';
import CatCard from '../components/CatCard.jsx';
import CatCardSkeleton from '../components/CatCardSkeleton.jsx';
import Pagination from '../components/Pagination.jsx';
import '../styles/cats.css';

const PAGE_SIZE = 10;

// ------------------------------------------------------------
// The Cats list page. Combines three pieces of UI state:
//   cats     – the full breed list from the API (via useCats hook)
//   query    – current search input value
//   page     – current pagination page (1-indexed)
// ------------------------------------------------------------
export default function Cats() {
  const { cats, status } = useCats();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  // Apply the search filter. useMemo so we only recalculate when cats or query changes, not on every render.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? cats.filter(c => c.name.toLowerCase().includes(q)) : cats;
  }, [cats, query]);

  // Total pages based on the filtered list, not the full one.
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // Clamp the page in case the filter shrank the list so much that
  // the current page no longer exists (e.g. searching from page 3).
  const currentPage = Math.min(page, totalPages);

  // Slice out just the cats for this page: page 1 → 0..9, page 2 → 10..19 etc.
  const start = (currentPage - 1) * PAGE_SIZE;
  const slice = filtered.slice(start, start + PAGE_SIZE);

  // Reset to page 1 whenever the user types a new search query.
  const handleSearch = (e) => {
    setQuery(e.target.value);
    setPage(1);
  };

  return (
    <>
      <header className="page-header">
        <h1>Our cats</h1>
        <p>Explore our selection of amazing cat breeds from around the world.</p>
      </header>

      <search className="search-bar">
        <input
          type="search"
          placeholder="Search for a cat breed..."
          value={query}
          onChange={handleSearch}
        />
      </search>

      <section
        className="cat-grid"
        aria-label="Cat list"
        aria-busy={status === 'loading'}
      >
        {/* Skeleton placeholders while loading – one per expected card. */}
        {status === 'loading' &&
          Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <CatCardSkeleton key={i} />
          ))}

        {/* Status message */}
        {status === 'error' && (
          <p className="cats-status">Could not load cats. Please try again later.</p>
        )}
        {status === 'ready' && slice.length === 0 && (
          <p className="cats-status">No cats matched your search.</p>
        )}

        {/* Each cat becomes a <CatCard /> */}
        {status === 'ready' && slice.map(cat => (
          <CatCard key={cat.id} cat={cat} />
        ))}
      </section>

      {/* Hide pagination entirely while loading or when the filter returns nothing. */}
      {status === 'ready' && filtered.length > 0 && (
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onChange={setPage}
        />
      )}
    </>
  );
}
