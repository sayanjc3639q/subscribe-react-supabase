export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.includes("your_resend_api_key")) {
    return {
      statusCode: 200,
      body: JSON.stringify({ status: "demo", message: "RESEND_API_KEY not configured; simulated email." })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { type = "order_receipt", to, customerName, itemsSummary, total, utrNumber, orderId, userId, password, notes } = body;

    const isCredentials = type === "credentials_delivery";
    const subject = isCredentials
      ? `SUBsCRIBE Order #${orderId} Verified — Your Subscription Credentials`
      : `SUBsCRIBE Order Received (UPI UTR: ${utrNumber || "Pending"}) — Rs. ${total}`;

    const html = isCredentials
      ? `<h2>Payment Verified — Here are your credentials, ${customerName}!</h2>
         <p>Order <strong>#${orderId}</strong> has been verified by our admin team.</p>
         <pre>${itemsSummary}</pre>
         <div style="background:#f3f4f6;padding:12px;border-radius:8px;margin:12px 0;">
           <p><strong>User ID / Email:</strong> ${userId}</p>
           <p><strong>Password / PIN:</strong> ${password}</p>
           ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ""}
         </div>
         <p>Please do not change the account password. Contact Support if you need help.</p>`
      : `<h2>Thank you, ${customerName}!</h2>
         <p>We received your online order and UPI UTR reference (<strong>${utrNumber || "N/A"}</strong>):</p>
         <pre>${itemsSummary}</pre>
         <p><strong>Total Paid: Rs. ${total}</strong></p>
         <p>Status: <strong>Pending Admin Verification</strong>. Your login credentials will be emailed once verified.</p>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "SUBsCRIBE Orders <orders@subscribe.example.com>",
        to: [to],
        subject,
        html
      })
    });

    const data = await res.json();
    return { statusCode: res.ok ? 200 : 500, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}
