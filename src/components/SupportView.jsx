import React, { useState } from "react";
import { toast } from "sonner";
import { MessageCircle, Mail, ChevronDown, ChevronUp, LifeBuoy } from "lucide-react";
import { sendOrderEmail } from "../services/emailService";

const SUPPORT_FAQS = [
  {
    q: "How long does UPI UTR verification take?",
    a: "During support hours (9:00 AM – 11:00 PM IST), UTR verification typically takes 5 to 30 minutes. Once verified, credentials are emailed automatically."
  },
  {
    q: "Where will I receive my subscription User ID and Password?",
    a: "Your credentials are sent to the email address you entered at checkout via Resend. Check your inbox and spam/promotions folder."
  },
  {
    q: "What if I entered the wrong UTR number?",
    a: "Message us on WhatsApp immediately with your Order ID and a screenshot of your UPI payment receipt so we can update it."
  },
  {
    q: "How does the replacement warranty work?",
    a: "If your plan faces any access issue during its active term, contact us via WhatsApp or email ticket below for a free replacement."
  }
];

export default function SupportView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [issue, setIssue] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";

  const handleTicket = async (e) => {
    e.preventDefault();
    await sendOrderEmail({
      to: email.trim(),
      customerName: name.trim(),
      itemsSummary: `Support Ticket: ${issue}`,
      total: 0
    });
    toast.success("Support ticket sent via Resend! We will reply shortly.");
    setIssue("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="cart-grid">
        <div className="glass-panel">
          <h2 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <LifeBuoy size={20} color="var(--accent)" /> Easy Customer Support
          </h2>
          <p style={{ color: "var(--muted)", marginBottom: "18px", fontSize: "14.5px" }}>
            Available daily from <strong>9:00 AM to 11:00 PM IST</strong> for fast UPI UTR checks, replacements, PIN resets, and renewals.
          </p>
          <a
            href={`https://wa.me/${waNum}?text=${encodeURIComponent("Hi SUBsCRIBE Support, I need help with my subscription.")}`}
            target="_blank"
            rel="noreferrer"
            className="btn lg whatsapp"
          >
            <MessageCircle size={17} /> Chat Directly on WhatsApp
          </a>
        </div>

        <div className="glass-panel">
          <h3>Send an Email Support Ticket</h3>
          <form className="form-col" onSubmit={handleTicket}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" required />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your Email" required />
            <textarea rows={3} value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="Include your Order ID and describe your issue..." required />
            <button type="submit" className="btn lg primary">
              <Mail size={15} /> Send Support Ticket
            </button>
          </form>
        </div>
      </div>

      <div className="glass-panel">
        <h2 style={{ marginBottom: "14px" }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {SUPPORT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="faq-item">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    color: "var(--text)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontWeight: 600,
                    fontSize: "14.5px",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  {item.q}
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {isOpen && <p style={{ fontSize: "13.5px", color: "var(--muted)", marginTop: "8px" }}>{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
