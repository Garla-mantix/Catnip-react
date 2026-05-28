import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

// ------------------------------------------------------------
// Top navigation bar. Shown on every page via <Layout />.
//
// Two pieces of dynamic state:
//   open  – whether the mobile hamburger menu is expanded.
//   count – number of items in the cart, pulled from Context so
//           the badge updates automatically whenever any page
//           calls addItem() or removeItem().
//
// NavLink adds an "active" class to the current route's link;
// CSS picks that up to highlight the current page.
// ------------------------------------------------------------
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  // Helper used by every link – tapping a link on mobile should
  // also close the menu so it doesn't stay covering the page.
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="nav-brand">
        <Link to="/" onClick={close}>
          <img src="/logo.png" alt="Catnip" className="nav-logo" />
        </Link>
      </div>

      {/* Hamburger button – only visible on small screens */}
      <button
        className="nav-toggle"
        aria-label="Menu"
        onClick={() => setOpen(o => !o)}
      >
        <span className="hamburger" />
      </button>

      {/* Navigation links. */}
      <nav>
        <ul className={`nav-links${open ? ' open' : ''}`}>
          <li>
            <NavLink to="/" end onClick={close}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/cats" onClick={close}>Cats</NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={close}>About</NavLink>
          </li>
          <li>
            <NavLink to="/cart" className="cart-link" onClick={close}>
              Cart
              <span className="cart-badge">{count}</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}