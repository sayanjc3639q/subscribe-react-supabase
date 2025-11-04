import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { getPlans, getOrders } from "../services/ottService";

export const useShopStore = create(
  persist(
    (set, get) => ({
      plans: [],
      orders: [],
      cycle: "monthly",
      theme: "dark",
      cartIds: [],
      watchIds: [],

      loadInitialData: async () => {
        const [plans, orders] = await Promise.all([getPlans(), getOrders()]);
        set({ plans, orders });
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

      addToCart: (id) => {
        const { cartIds } = get();
        if (cartIds.includes(id)) {
          toast.info("Item is already in your cart");
          return;
        }
        set({ cartIds: [...cartIds, id] });
        toast.success("Added to cart");
      },

      removeFromCart: (id) => {
        set((state) => ({ cartIds: state.cartIds.filter((x) => x !== id) }));
        toast("Removed from cart");
      },

      clearCart: () => set({ cartIds: [] }),

      toggleWatch: (id) => {
        const { watchIds } = get();
        const exists = watchIds.includes(id);
        set({
          watchIds: exists ? watchIds.filter((x) => x !== id) : [...watchIds, id]
        });
        toast.success(exists ? "Removed from watchlist" : "Saved to watchlist");
      }
    }),
    {
      name: "subscribe-shop-storage",
      partialize: (state) => ({
        cycle: state.cycle,
        theme: state.theme,
        cartIds: state.cartIds,
        watchIds: state.watchIds
      })
    }
  )
);
