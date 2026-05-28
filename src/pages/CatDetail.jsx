import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCats } from '../hooks/useCats.js';
import { useCart } from '../context/CartContext.jsx';
import CatDetailSkeleton from '../components/CatDetailSkeleton.jsx';
import '../styles/cat-detail.css';

// ------------------------------------------------------------
// Detail page for a single cat. Reached via /cats/:id from the
// "View details" button on each CatCard.
// ------------------------------------------------------------
export default function CatDetail() {
  // :id segment from /cats/:id route.
  const { id } = useParams();

  const { cats, status } = useCats();
  const { addItem } = useCart();

  // Local UI state.
  const [added, setAdded] = useState(false);
  const [imgState, setImgState] = useState('jpg');

  // Render guards while data is still loading or if it failed.
  if (status === 'loading') {
    return <CatDetailSkeleton />;
  }
  if (status === 'error') {
    return <p className="cats-status">Could not load cats. Please try again later.</p>;
  }

  // Find the breed matching the URL id.
  const cat = cats.find(c => c.id === id);

  // Bad/old id in the URL – tell the user instead of crashing.
  if (!cat) {
    return (
      <>
        <Link to="/cats" className="cat-detail-back">&larr; Back to cats</Link>
        <p className="cats-status">Cat not found.</p>
      </>
    );
  }

  const origin = cat.origin || 'Unknown';
  const description = cat.description || 'No description available.';
  const refId = cat.reference_image_id;

  // ------------------------------------------------------------
  // Add cat to the cart via the Context hook.
  // ------------------------------------------------------------
  const handleAdd = () => {
    addItem({
      id: cat.id,
      name: cat.name,
      origin,
      image: `https://cdn2.thecatapi.com/images/${refId}.jpg`,
    });

    // Brief visual feedback so the user knows the click registered.
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  // Image fallback chain: jpg → png → placeholder.
  const handleImgError = () => {
    if (imgState === 'jpg') setImgState('png');
    else setImgState('placeholder');
  };

  return (
    <>
      <Link to="/cats" className="cat-detail-back">&larr; Back to cats</Link>

      {/* Cat image. */}
      <article className="cat-detail">
        {imgState === 'placeholder' ? (
          <div className="cat-detail-placeholder" aria-hidden="true">🐱</div>
        ) : (
          <img
            src={`https://cdn2.thecatapi.com/images/${refId}.${imgState}`}
            alt={cat.name}
            className="cat-detail-image"
            onError={handleImgError}
          />
        )}

        {/* Cat info. */}
        <div className="cat-detail-info">
          <h1>{cat.name}</h1>
          <p className="origin">From {origin}</p>
          <p className="description">{description}</p>

          {/* Button to add to cart. */}
          <div className="cat-detail-actions">
            <button
              className="btn btn-primary"
              onClick={handleAdd}
              disabled={added}
            >
              <span key={added ? 'added' : 'idle'} className="btn-label">
                {added ? 'Added ✓' : 'Add to cart'}
              </span>
            </button>
          </div>
        </div>
      </article>
    </>
  );
}