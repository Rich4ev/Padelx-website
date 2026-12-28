import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Product, ProductVariant } from '../data/catalogData';

export interface CartItem {
  key: string;
  product: Product;
  variantLabel?: string;
  unitPrice: number;
  image: string;
  maxQty?: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, variant?: ProductVariant) => void;
  updateQty: (itemKey: string, quantity: number) => void;
  removeItem: (itemKey: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'padelx_cart_v1';

function makeKey(productId: string, variantLabel?: string): string {
  return variantLabel && variantLabel !== 'Default' ? `${productId}::${variantLabel}` : productId;
}

function normalizeStoredItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is Partial<CartItem> & { product: Product; quantity: number } =>
      Boolean(entry && typeof entry === 'object' && 'product' in entry && entry.product?.id)
    )
    .map((entry) => ({
      key: entry.key || makeKey(entry.product.id, entry.variantLabel),
      product: entry.product,
      variantLabel: entry.variantLabel,
      unitPrice: typeof entry.unitPrice === 'number' ? entry.unitPrice : entry.product.price,
      image: entry.image || entry.product.image,
      maxQty: typeof entry.maxQty === 'number' ? entry.maxQty : undefined,
      quantity: Math.max(1, Number(entry.quantity) || 1),
    }));
}

const CartContext = createContext<CartContextValue>({
  items: [],
  isOpen: false,
  totalCount: 0,
  subtotal: 0,
  openCart: () => {},
  closeCart: () => {},
  addItem: () => {},
  updateQty: () => {},
  removeItem: () => {},
  clearCart: () => {},
});

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeStoredItems(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: Product, variant?: ProductVariant) => {
    const chosenVariant =
      variant ||
      product.variants.find((v) => v.inventoryQty > 0) ||
      product.variants[0];

    const maxQty = chosenVariant ? chosenVariant.inventoryQty : product.totalStock;
    if (maxQty <= 0) return;

    const variantLabel =
      chosenVariant && chosenVariant.label !== 'Default' ? chosenVariant.label : undefined;
    const key = makeKey(product.id, variantLabel);
    const unitPrice = chosenVariant ? chosenVariant.price : product.price;
    const image = chosenVariant?.image || product.image;

    setItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        const nextQty = Math.min(existing.quantity + 1, maxQty);
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: nextQty, maxQty } : entry
        );
      }
      return [...prev, { key, product, variantLabel, unitPrice, image, maxQty, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const updateQty = useCallback((itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((entry) => entry.key !== itemKey));
      return;
    }
    setItems((prev) =>
      prev.map((entry) => {
        if (entry.key !== itemKey) return entry;
        const capped = typeof entry.maxQty === 'number' && entry.maxQty > 0
          ? Math.min(quantity, entry.maxQty)
          : quantity;
        return { ...entry, quantity: capped };
      })
    );
  }, []);

  const removeItem = useCallback((itemKey: string) => {
    setItems((prev) => prev.filter((entry) => entry.key !== itemKey));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        openCart,
        closeCart,
        addItem,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  return useContext(CartContext);
}
