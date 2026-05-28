import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

// ------------------------------------------------------------
// One card in the Cats list. Receives a breed object and shows
// image, name, origin, temperament and life span.
//
// The "View details" button is a <Link> rather than a button so
// react-router-dom handles client-side navigation to /cats/:id.
// ------------------------------------------------------------
export default function CatCard({ cat }) {
  // Most breed images are .jpg but a few are .png. We start with
  // .jpg, fall back to .png on first error, and finally render a
  // placeholder div if both fail.
  const [imgState, setImgState] = useState('jpg');
  const [added, setAdded] = useState(false);

  const { addItem } = useCart();

  const origin = cat.origin || 'Unknown';
  const temperament = cat.temperament || 'Unknown';
  const lifeSpan = cat.life_span ? `${cat.life_span} years` : 'Unknown';
  const refId = cat.reference_image_id;

  // onError handler – walks through jpg → png → placeholder.
  const handleError = () => {
    if (imgState === 'jpg') setImgState('png');
    else setImgState('placeholder');
  };

  // Add cat to the cart, storing only the fields the cart needs.
  // Brief "Added ✓" feedback.
  const handleAdd = () => {
    addItem({
      id: cat.id,
      name: cat.name,
      origin,
      image: `https://cdn2.thecatapi.com/images/${refId}.jpg`,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="cat-card">
      {/* Image (or placeholder) that links to the detail page. */}
      <Link to={`/cats/${cat.id}`} className="cat-card-image-link">
        {imgState === 'placeholder' ? (
          <div className="cat-card-image-placeholder" aria-hidden="true">🐱</div>
        ) : (
          /* Image with onError handler to implement the fallback chain. */
          <img
            src={`https://cdn2.thecatapi.com/images/${refId}.${imgState}`}
            alt={cat.name}
            className="cat-card-image"
            loading="lazy"
            onError={handleError}
          />
        )}
      </Link>
      {/* Card body with name, origin, temperament and life span */}
      <div className="cat-card-body">
        <h2>{cat.name}</h2>
        <p className="origin">{origin}</p>

        <dl className="cat-card-meta">
          <div>
            <dt>Temperament</dt>
            <dd>{temperament}</dd>
          </div>
          <div>
            <dt>Life span</dt>
            <dd>{lifeSpan}</dd>
          </div>
        </dl>

        {/* Buttons to view details and add to cart. */}
        <div className="cat-card-actions">
          <Link to={`/cats/${cat.id}`} className="btn btn-secondary">
            View details
          </Link>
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
  );
}
