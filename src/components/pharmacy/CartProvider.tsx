import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import { PRODUCTS } from "../../data/pharmacy";
import { CartContext, type CartContextType, type CartItem } from "./CartContext";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

  const addItem = useCallback((productId: string) => {
    const product = productById(productId);
    if (!product || !product.inStock) return;
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, quantity } : i
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => {
    const product = productById(i.productId);
    return sum + (product ? product.price * i.quantity : 0);
  }, 0);

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    setQuantity,
    itemCount,
    subtotal,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    toggleCart: () => setIsOpen((prev) => !prev),
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
