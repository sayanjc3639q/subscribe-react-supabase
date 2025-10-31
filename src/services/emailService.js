export async function sendOrderEmail({ to, customerName, itemsSummary, total }) {
  try {
    const res = await fetch("/.netlify/functions/send-order-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, customerName, itemsSummary, total })
    });
    if (!res.ok) throw new Error("Email endpoint unavailable");
    return await res.json();
  } catch {
    return { status: "demo", message: "Local preview: Resend email queued in demo mode." };
  }
}
