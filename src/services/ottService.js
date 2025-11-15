import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { FALLBACK_PLANS } from "../data/plans";

const LOCAL_ORDERS_KEY = "subscribe_supabase_orders";

export async function getPlans() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("plans").select("*").order("sold", { ascending: false });
    if (!error && data && data.length > 0) {
      return data;
    }
  }
  return FALLBACK_PLANS;
}

export async function submitOrder(orderPayload) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("orders").insert([orderPayload]).select();
    if (!error && data) {
      return { source: "supabase", order: data[0] };
    }
  }
  const existing = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || "[]");
  const localOrder = { ...orderPayload, id: Date.now(), created_at: new Date().toISOString() };
  existing.unshift(localOrder);
  localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(existing));
  return { source: "local", order: localOrder };
}

export async function getOrders() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (!error && data) {
      return data;
    }
  }
  return JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || "[]");
}

export async function updateOrderVerification(orderId, updates) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("orders")
      .update(updates)
      .eq("id", orderId)
      .select()
      .single();
    if (!error && data) {
      return { source: "supabase", order: data };
    }
  }
  const existing = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || "[]");
  const updatedList = existing.map((o) => (String(o.id) === String(orderId) ? { ...o, ...updates } : o));
  localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(updatedList));
  const updatedOrder = updatedList.find((o) => String(o.id) === String(orderId));
  return { source: "local", order: updatedOrder };
}
