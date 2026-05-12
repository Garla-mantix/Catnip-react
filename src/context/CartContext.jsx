import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (cat) => setItems(prev => [...prev, cat]);
  const removeItem = (index) =>
    setItems(prev => prev.filter((_, i) => i !== index));
  const clear = () => setItems([]);

  const value = {
    items,
    count: items.length,
    addItem,
    removeItem,
    clear,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
