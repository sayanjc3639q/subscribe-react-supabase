import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const LOCAL_USERS_KEY = "subscribe_local_users";

const SEED_USERS = [
  { id: "admin-1", name: "Store Admin", email: "admin@subscribe.in", password_hash: "admin123", role: "admin" },
  { id: "cust-1", name: "Demo Customer", email: "demo@subscribe.in", password_hash: "demo123", role: "customer" }
];

function getLocalUsers() {
  const saved = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "[]");
  const merged = [...SEED_USERS];
  for (const u of saved) {
    if (!merged.some((m) => m.email.toLowerCase() === u.email.toLowerCase())) {
      merged.push(u);
    }
  }
  return merged;
}

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,

      login: async ({ email, password }) => {
        const cleanEmail = email.trim().toLowerCase();

        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase
            .from("app_users")
            .select("id, name, email, role, password_hash")
            .eq("email", cleanEmail)
            .maybeSingle();

          if (!error && data) {
            if (data.password_hash !== password) {
              toast.error("Invalid email or password");
              return { ok: false, error: "Invalid email or password" };
            }
            const sessionUser = { id: data.id, name: data.name, email: data.email, role: data.role };
            set({ user: sessionUser });
            toast.success(`Welcome back, ${data.name}`);
            return { ok: true, user: sessionUser };
          }
        }

        const localMatch = getLocalUsers().find(
          (u) => u.email.toLowerCase() === cleanEmail && u.password_hash === password
        );
        if (!localMatch) {
          toast.error("Invalid email or password");
          return { ok: false, error: "Invalid email or password" };
        }
        const sessionUser = {
          id: localMatch.id,
          name: localMatch.name,
          email: localMatch.email,
          role: localMatch.role
        };
        set({ user: sessionUser });
        toast.success(`Signed in as ${sessionUser.name}`);
        return { ok: true, user: sessionUser };
      },

      register: async ({ name, email, password }) => {
        const cleanEmail = email.trim().toLowerCase();
        const cleanName = name.trim();

        if (password.length < 6) {
          toast.error("Password must be at least 6 characters");
          return { ok: false, error: "Password too short" };
        }

        const newUser = {
          id: `user-${Date.now()}`,
          name: cleanName,
          email: cleanEmail,
          password_hash: password,
          role: "customer"
        };

        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase
            .from("app_users")
            .insert([{ name: cleanName, email: cleanEmail, password_hash: password, role: "customer" }])
            .select("id, name, email, role")
            .single();

          if (!error && data) {
            set({ user: data });
            toast.success("Account created and signed in");
            return { ok: true, user: data };
          }
        }

        const existing = getLocalUsers();
        if (existing.some((u) => u.email.toLowerCase() === cleanEmail)) {
          toast.error("An account with this email already exists");
          return { ok: false, error: "Email already registered" };
        }

        const saved = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "[]");
        saved.push(newUser);
        localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(saved));

        const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: "customer" };
        set({ user: sessionUser });
        toast.success("Account created and signed in");
        return { ok: true, user: sessionUser };
      },

      logout: () => {
        set({ user: null });
        toast("Signed out");
      }
    }),
    {
      name: "subscribe-auth-storage",
      partialize: (state) => ({ user: state.user })
    }
  )
);
