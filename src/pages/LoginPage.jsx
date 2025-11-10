import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import clsx from "clsx";
import { LogIn, UserPlus, Shield } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

export default function LoginPage() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { user, login, register, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res =
      mode === "login"
        ? await login({ email, password })
        : await register({ name, email, password });
    setLoading(false);
    if (res.ok) {
      navigate(res.user.role === "admin" ? "/admin" : "/");
    }
  };

  const quickLogin = async (demoEmail, demoPass) => {
    setLoading(true);
    const res = await login({ email: demoEmail, password: demoPass });
    setLoading(false);
    if (res.ok) {
      navigate(res.user.role === "admin" ? "/admin" : "/");
    }
  };

  if (user) {
    return (
      <div className="glass-panel" style={{ maxWidth: "480px", margin: "0 auto" }}>
        <h2>Signed In</h2>
        <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>
          Logged in as <strong>{user.name}</strong> ({user.email}) &bull; Role:{" "}
          <strong style={{ textTransform: "uppercase" }}>{user.role}</strong>
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {user.role === "admin" && (
            <Link to="/admin" className="btn primary">
              <Shield size={14} /> Open Admin Verification
            </Link>
          )}
          <Link to="/orders" className="btn">View My Orders</Link>
          <button className="btn danger" onClick={logout}>Sign Out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ maxWidth: "460px", margin: "0 auto" }}>
      <div style={{ display: "flex", gap: "8px", marginBottom: "18px" }}>
        <button
          type="button"
          className={clsx("btn", mode === "login" && "primary")}
          style={{ flex: 1 }}
          onClick={() => setMode("login")}
        >
          <LogIn size={14} /> Sign In
        </button>
        <button
          type="button"
          className={clsx("btn", mode === "register" && "primary")}
          style={{ flex: 1 }}
          onClick={() => setMode("register")}
        >
          <UserPlus size={14} /> Create Account
        </button>
      </div>

      <h2>{mode === "login" ? "Welcome Back" : "Create Customer Account"}</h2>
      <p style={{ color: "var(--muted)", fontSize: "13px", marginTop: "4px" }}>
        Sign in to track UPI UTR verifications and receive subscription credentials.
      </p>

      <form className="form-col" onSubmit={handleSubmit}>
        {mode === "register" && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            required
          />
        )}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password (min 6 chars)"
          required
        />
        <button type="submit" className="btn primary" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>

      <div style={{ marginTop: "18px", paddingTop: "14px", borderTop: "1px solid var(--border)" }}>
        <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "8px" }}>
          Quick Demo Access:
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn"
            style={{ flex: 1 }}
            onClick={() => quickLogin("demo@subscribe.in", "demo123")}
          >
            Customer Demo
          </button>
          <button
            type="button"
            className="btn"
            style={{ flex: 1 }}
            onClick={() => quickLogin("admin@subscribe.in", "admin123")}
          >
            <Shield size={13} /> Admin Demo
          </button>
        </div>
      </div>
    </div>
  );
}
