import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { getPlans, getOrders } from "../services/ottService";

export const useShopStore = create(
  persist(
    (set, get) => ({
      plans: [],
      orders: [],
      loading: false,
      cycle: "monthly",
      theme: "dark",
      cartItems: [],
      watchIds: [],
      recentSearches: [],

      loadInitialData: async () => {
        set({ loading: true });
        try {
          const [plans, orders] = await Promise.all([getPlans(), getOrders()]);
          set({ plans, orders, loading: false });
        } catch {
          set({ loading: false });
        }
      },

      refreshOrders: async () => {
        const orders = await getOrders();
        set({ orders });
      },

      setCycle: (cycle) => set({ cycle }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark"
        })),

      addRecentSearch: (q) => {
        const clean = q.trim();
        if (!clean) return;
        set((state) => ({
          recentSearches: [clean, ...state.recentSearches.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 5)
        }));
      },

      addToCart: (id, customCycle) => {
        const { cartItems, cycle } = get();
        const itemCycle = customCycle || cycle;
        const existing = cartItems.find((item) => item.id === id);
        if (existing) {
          set({
            cartItems: cartItems.map((item) =>
              item.id === id ? { ...item, quantity: Math.min(item.quantity + 1, 10), cycle: itemCycle } : item
            )
          });
          toast.success("Updated quantity in cart");
          return;
        }
        set({ cartItems: [...cartItems, { id, quantity: 1, cycle: itemCycle }] });
        toast.success("Added to cart");
      },

      updateQuantity: (id, delta) => {
        const { cartItems } = get();
        const target = cartItems.find((item) => item.id === id);
        if (!target) return;
        const nextQty = target.quantity + delta;
        if (nextQty <= 0) {
          set({ cartItems: cartItems.filter((item) => item.id !== id) });
          toast("Removed from cart");
          return;
        }
        set({
          cartItems: cartItems.map((item) =>
            item.id === id ? { ...item, quantity: Math.min(nextQty, 10) } : item
          )
        });
      },

      updateItemCycle: (id, newCycle) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === id ? { ...item, cycle: newCycle } : item
          )
        }));
      },

      removeFromCart: (id) => {
        set((state) => ({ cartItems: state.cartItems.filter((x) => x.id !== id) }));
        toast("Removed from cart");
      },

      clearCart: () => set({ cartItems: [] }),

      toggleWatch: (id) => {
        const { watchIds } = get();
        const exists = watchIds.includes(id);
        set({
          watchIds: exists ? watchIds.filter((x) => x !== id) : [...watchIds, id]
        });
        toast.success(exists ? "Removed from watchlist" : "Saved to watchlist");
      },

      moveWatchToCart: (id) => {
        const { watchIds, addToCart } = get();
        addToCart(id);
        set({ watchIds: watchIds.filter((x) => x !== id) });
      }
    }),
    {
      name: "subscribe-shop-storage",
      partialize: (state) => ({
        cycle: state.cycle,
        theme: state.theme,
        cartItems: state.cartItems,
        watchIds: state.watchIds,
        recentSearches: state.recentSearches
      })
    }
  )
);
