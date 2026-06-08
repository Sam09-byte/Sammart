import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface Product {
  id: number;
  cat: string;
  brand: string;
  name: string;
  weight: string;
  emoji: string;
  image: string;
  price: number;
  mrp: number;
  stock: boolean;
}

interface CartContextType {
  cart: Record<number, number>;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  totalItems: number;
  city: string;
  setCity: (c: string) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [city, setCity] = useState("Mumbai");

  const addToCart = useCallback((product: Product) => {
    setCart(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => {
      const qty = (prev[productId] || 0) - 1;
      if (qty <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: qty };
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems, city, setCity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export const FREE_DELIVERY_THRESHOLD = 99;
export const DELIVERY_FEE = 30;
