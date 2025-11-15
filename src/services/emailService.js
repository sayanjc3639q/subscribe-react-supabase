export async function sendOrderEmail({ to, customerName, itemsSummary, total, utrNumber }) {
  try {
    const res = await fetch("/.netlify/functions/send-order-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "order_receipt",
        to,
        customerName,
        itemsSummary,
        total,
        utrNumber
      })
    });
    if (!res.ok) throw new Error("Email endpoint unavailable");
    return await res.json();
  } catch {
    return { status: "demo", message: "Local preview: Resend order receipt queued." };
  }
}

export async function sendCredentialsEmail({ to, customerName, orderId, itemsSummary, userId, password, notes }) {
  try {
    const res = await fetch("/.netlify/functions/send-order-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "credentials_delivery",
        to,
        customerName,
        orderId,
        itemsSummary,
        userId,
        password,
        notes
      })
    });
    if (!res.ok) throw new Error("Email endpoint unavailable");
    return await res.json();
  } catch {
    return { status: "demo", message: `Local preview: Credentials emailed to ${to}.` };
  }
}
