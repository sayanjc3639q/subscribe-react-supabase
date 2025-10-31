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
    const { to, customerName, itemsSummary, total } = JSON.parse(event.body || "{}");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "SUBsCRIBE Orders <orders@subscribe.example.com>",
        to: [to],
        subject: `SUBsCRIBE Order Confirmation — Rs. ${total}`,
        html: `<h2>Thank you, ${customerName}!</h2><p>Your OTT order has been recorded:</p><pre>${itemsSummary}</pre><p><strong>Total: Rs. ${total}</strong></p>`
      })
    });

    const data = await res.json();
    return { statusCode: res.ok ? 200 : 500, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}
