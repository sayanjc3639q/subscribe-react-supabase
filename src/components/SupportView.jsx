import React, { useState } from "react";
import { toast } from "sonner";
import { MessageCircle, Mail } from "lucide-react";
import { sendOrderEmail } from "../services/emailService";

export default function SupportView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [issue, setIssue] = useState("");
  const [sentMsg, setSentMsg] = useState("");
  const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";

  const handleTicket = async (e) => {
    e.preventDefault();
    await sendOrderEmail({
      to: email.trim(),
      customerName: name.trim(),
      itemsSummary: `Support Ticket: ${issue}`,
      total: 0
    });
    setSentMsg("Support ticket logged via Resend! For faster help, click Chat on WhatsApp.");
    toast.success("Support ticket sent via Resend!");
    setIssue("");
  };

  return (
    <div className="cart-grid">
      <div className="glass-panel">
        <h2>Customer Support</h2>
        <p style={{ color: "var(--muted)", margin: "10px 0 16px" }}>
          Daily support from <strong>9:00 AM to 11:00 PM IST</strong> for instant replacements, PIN resets, and renewals.
        </p>
        <a
          href={`https://wa.me/${waNum}?text=${encodeURIComponent("Hi SUBsCRIBE Support, I need help with my subscription.")}`}
          target="_blank"
          rel="noreferrer"
          className="btn whatsapp"
        >
          <MessageCircle size={15} /> Chat on WhatsApp
        </a>
      </div>

      <div className="glass-panel">
        <h3>Email Support Ticket (Resend)</h3>
        <form className="form-col" onSubmit={handleTicket}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" required />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your Email" required />
          <input value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="Describe your issue..." required />
          <button type="submit" className="btn primary">
            <Mail size={14} /> Send Ticket
          </button>
        </form>
        {sentMsg && <p style={{ marginTop: "10px", fontSize: "13px", color: "var(--green)", fontWeight: 600 }}>{sentMsg}</p>}
      </div>
    </div>
  );
}
