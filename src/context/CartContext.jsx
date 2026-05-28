import { createContext, useContext, useState } from 'react';

// ------------------------------------------------------------
// The cart Context object.
// <CartProvider> sets its value, and useCart() below reads it.
// ------------------------------------------------------------
const CartContext = createContext(null);

// ------------------------------------------------------------
// Wraps the whole app (App.jsx) and exposes the cart state
// to every descendant component via Context.
//
//   items = array of cats added to cart, each like
//           { id, name, origin, image }
// ------------------------------------------------------------
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Append a cat to the end of the cart.
  const addItem = (cat) => setItems(prev => [...prev, cat]);

  // Remove the cat at the given index.
  const removeItem = (index) =>
    setItems(prev => prev.filter((_, i) => i !== index));

  // Empty the cart after a successful order.
  const clear = () => setItems([]);

  // The object every consumer of useCart() receives.
  const value = {
    items,
    count: items.length,
    addItem,
    removeItem,
    clear,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ------------------------------------------------------------
// Custom hook every consumer uses to read the cart state.
// Throws if called outside <CartProvider> so mistakes fail loudly
// instead of silently returning undefined.
// ------------------------------------------------------------
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}