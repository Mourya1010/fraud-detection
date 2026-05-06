import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "linear-gradient(135deg, #1e3a8a, #3b82f6)"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#ffffff",
          borderRadius: "24px",
          padding: "36px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.2)"
        }}
      >
        {/* 🔥 Branding */}
        <h2 style={{ color: "#2563eb", marginBottom: "6px" }}>MLS</h2>

        <h1 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
          AI Insurance Fraud Detection
        </h1>

        <p style={{ color: "#64748b", marginBottom: "24px" }}>
          Secure login to analyze insurance claims and detect fraudulent patterns.
        </p>

        {/* 🔹 Email */}
        <label style={{ display: "block", marginBottom: "14px", color: "#334155" }}>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid #cbd5e1",
              outline: "none"
            }}
            placeholder="you@example.com"
          />
        </label>

        {/* 🔹 Password */}
        <label style={{ display: "block", marginBottom: "20px", color: "#334155" }}>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              marginTop: "8px",
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid #cbd5e1",
              outline: "none"
            }}
            placeholder="Enter password"
          />
        </label>

        {/* 🔹 Small helper text */}
        <p style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px" }}>
          This demo login does not require backend authentication.
        </p>

        {/* 🔹 Button (logic unchanged) */}
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 10px 20px rgba(37, 99, 235, 0.3)"
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;