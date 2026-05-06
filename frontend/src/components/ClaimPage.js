import React from "react";
import ClaimForm from "./ClaimForm";

function ClaimPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#f4f7fb", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px" }}>
      <div style={{ width: "100%", maxWidth: "760px", background: "white", borderRadius: "24px", padding: "32px", boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)" }}>
        <h1 style={{ marginBottom: "16px" }}>New Claim Analysis</h1>
        <p style={{ color: "#64748b", marginBottom: "24px" }}>Enter claim details and review the fraud prediction.</p>
        <ClaimForm />
      </div>
    </div>
  );
}

export default ClaimPage;
