'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import type { CartItem, Product, ProductVariant } from '@/types/ecommerce';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: Product[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  quickViewProduct: Product | null;
  setIsCartOpen: (open: boolean) => void;
  openQuickView: (product: Product | null) => void;
  addToCart: (
    product: Product,
    options?: {
      variant?: ProductVariant | null;
      quantity?: number;
      personalisation_note?: string;
      openDrawer?: boolean;
    }
  ) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  moveWishlistToCart: (product: Product) => void;
  showToast: (message: string) => void;
}

const CART_KEY = 'handcrafts_cart_v1';
const WISHLIST_KEY = 'handcrafts_wishlist_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { user, supabaseReady } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  // Load initial localStorage state asynchronously after mount to avoid hydration mismatch
  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const savedCart = localStorage.getItem(CART_KEY);
        const savedWishlist = localStorage.getItem(WISHLIST_KEY);
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      } catch {
        // Ignore storage errors
      }
      setHydrated(true);
    });
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  // Sync wishlist & cart with Supabase when user signs in
  useEffect(() => {
    if (!user || !supabaseReady) return;
    (async () => {
      try {
        const res = await fetch('/api/wishlist');
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.items) && json.items.length > 0) {
            setWishlist(json.items);
          }
        }
      } catch {
        // Non-fatal
      }
    })();
  }, [user, supabaseReady]);

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        variant?: ProductVariant | null;
        quantity?: number;
        personalisation_note?: string;
        openDrawer?: boolean;
      }
    ) => {
      const qty = Math.max(1, options?.quantity ?? 1);
      const variant = options?.variant ?? product.variants?.[0] ?? null;
      const note = options?.personalisation_note?.trim() ?? '';
      const itemId = `${product.id}::${variant?.id ?? 'default'}::${note}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.id === itemId);
        if (existing) {
          return prev.map((i) =>
            i.id === itemId ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [...prev, { id: itemId, product, variant, quantity: qty, personalisation_note: note }];
      });

      if (user && supabaseReady) {
        fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            product_id: product.id,
            variant_id: variant?.id ?? null,
            quantity: qty,
            personalisation_note: note,
          }),
        }).catch(() => {});
      }

      if (options?.openDrawer !== false) {
        setIsCartOpen(true);
      }
      showToast(`Added "${product.name}" to your bag`);
    },
    [showToast, supabaseReady, user]
  );

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    if (user && supabaseReady) {
      fetch('/api/cart', { method: 'DELETE' }).catch(() => {});
    }
  }, [supabaseReady, user]);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlist.some((p) => p.id === product.id);
      setWishlist((prev) =>
        exists ? prev.filter((p) => p.id !== product.id) : [product, ...prev]
      );

      if (user && supabaseReady) {
        fetch('/api/wishlist', {
          method: exists ? 'DELETE' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product_id: product.id }),
        }).catch(() => {});
      }

      showToast(
        exists
          ? `Removed "${product.name}" from wishlist`
          : `Saved "${product.name}" to wishlist`
      );
    },
    [showToast, supabaseReady, user, wishlist]
  );

  const moveWishlistToCart = useCallback(
    (product: Product) => {
      addToCart(product, { openDrawer: true });
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      if (user && supabaseReady) {
        fetch('/api/wishlist', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product_id: product.id }),
        }).catch(() => {});
      }
    },
    [addToCart, supabaseReady, user]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const base = item.product.discount_price_inr ?? item.product.price_inr;
        const delta = item.variant?.price_delta_inr ?? 0;
        return sum + (base + delta) * item.quantity;
      }, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartSubtotal,
        isCartOpen,
        quickViewProduct,
        setIsCartOpen,
        openQuickView: setQuickViewProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        moveWishlistToCart,
        showToast,
      }}
    >
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-[#382C25]/15 bg-[#382C25] px-5 py-3 text-sm font-medium text-[#FFFDF8] shadow-xl"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="h-4 w-4 text-[#B66B4D]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
