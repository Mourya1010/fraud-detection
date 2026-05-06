import React from "react";

function PredictionResult({ result, probability, reasons }) {
  return (
    <div style={{ background: "#f8fafc", borderRadius: "24px", padding: "24px", boxShadow: "0 24px 80px rgba(15, 23, 42, 0.06)" }}>
      <h2 style={{ marginBottom: "12px" }}>Prediction Result</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "22px" }}>
        <div style={{ padding: "18px", background: "white", borderRadius: "18px" }}>
          <p style={{ color: "#475569", marginBottom: "10px" }}>Result</p>
          <p style={{ fontSize: "1.45rem", fontWeight: "700", color: result === "Fraud" ? "#b91c1c" : "#15803d" }}>{result}</p>
        </div>
        <div style={{ padding: "18px", background: "white", borderRadius: "18px" }}>
          <p style={{ color: "#475569", marginBottom: "10px" }}>Risk Score</p>
          <p style={{ fontSize: "1.45rem", fontWeight: "700" }}>{Math.round(probability * 100)}%</p>
        </div>
      </div>
      <div style={{ padding: "18px", background: "white", borderRadius: "18px" }}>
        <p style={{ color: "#475569", marginBottom: "10px" }}>Reasons</p>
        <ul style={{ marginLeft: "18px", color: "#334155" }}>
          {reasons.length > 0 ? reasons.map((reason, index) => <li key={index}>{reason}</li>) : <li>No specific flags detected.</li>}
        </ul>
      </div>
    </div>
  );
}

export default PredictionResult;
