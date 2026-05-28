import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Cats from './pages/Cats.jsx';
import CatDetail from './pages/CatDetail.jsx';
import About from './pages/About.jsx';
import Cart from './pages/Cart.jsx';

// ------------------------------------------------------------
// Top-level component. Defines the route table and wraps the
// whole tree in <CartProvider> so any page can read/write the cart.
//
// The outer <Route element={<Layout />}> renders the shared Navbar/
// Footer once and uses <Outlet /> for the inner page content.
// ------------------------------------------------------------
export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cats" element={<Cats />} />
          <Route path="/cats/:id" element={<CatDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}