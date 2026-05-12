import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="nav-brand">
        <Link to="/" onClick={close}>
          <img src="/logo.png" alt="Catnip" className="nav-logo" />
        </Link>
      </div>

      <button
        className="nav-toggle"
        aria-label="Menu"
        onClick={() => setOpen(o => !o)}
      >
        <span className="hamburger" />
      </button>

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
