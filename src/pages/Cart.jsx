import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import CheckoutModal from '../components/CheckoutModal.jsx';
import '../styles/cart.css';

// ------------------------------------------------------------
// Cart page. Reads items from the CartContext and either:
//   - shows an "empty cart" message + link back to /cats, or
//   - lists the cats in the cart with Remove buttons and a
//     "Place order" button that opens the CheckoutModal.
// ------------------------------------------------------------
export default function Cart() {
  const { items, removeItem, clear } = useCart();
  const [showModal, setShowModal] = useState(false);

  // Called by CheckoutModal after the alert is dismissed – empty the cart and close the modal.
  const handleOrderComplete = () => {
    clear();
    setShowModal(false);
  };

  return (
    <>
      <header className="page-header">
        <h1>Cart</h1>
      </header>

      {items.length === 0 ? (
        // ---------- Empty state ----------
        <section className="cart-empty">
          <div className="cart-empty-icon" aria-hidden="true">🛒</div>
          <h2>Your cart is empty</h2>
          <p>You haven't added any cats yet. Explore our cats and find your favourite!</p>
          <Link to="/cats" className="btn btn-primary">Explore cats</Link>
        </section>
      ) : (
        // ---------- Cart with items ----------
        <>
          <section className="cart-items">
            {items.map((c, idx) => (
              // The same breed can be added twice, so we combine
              // id + index in the key to keep them unique.
              <article key={`${c.id}-${idx}`} className="cart-item">
                {c.image ? (
                  <img src={c.image} alt={c.name} />
                ) : (
                  <div className="cart-item-placeholder" aria-hidden="true">🐱</div>
                )}
                <div className="cart-item-info">
                  <h3>{c.name}</h3>
                  <p>{c.origin}</p>
                </div>
                <button className="btn-remove" onClick={() => removeItem(idx)}>
                  Remove
                </button>
              </article>
            ))}
          </section>

          <div className="cart-checkout">
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              Place order
            </button>
          </div>

          {/* Modal, only rendered visibly when showModal is true. */}
          <CheckoutModal
            show={showModal}
            onHide={() => setShowModal(false)}
            items={items}
            onSubmit={handleOrderComplete}
          />
        </>
      )}
    </>
  );
}
