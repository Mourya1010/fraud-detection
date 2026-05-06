import React, { useState } from "react";
import { analyzeClaim } from "../api";
import PredictionResult from "./PredictionResult";

function ClaimForm() {
  const [age, setAge] = useState(45);
  const [claimAmount, setClaimAmount] = useState(120000);
  const [premium, setPremium] = useState(6500);
  const [sex, setSex] = useState(0);
  const [monthsAsCustomer, setMonthsAsCustomer] = useState(120);
  const [incidentHour, setIncidentHour] = useState(12);
  const [result, setResult] = useState(null);
  const [probability, setProbability] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const features = [
        Number(age),
        Number(claimAmount),
        Number(premium),
        Number(sex),
        Number(monthsAsCustomer),
        Number(incidentHour),
      ];
      const response = await analyzeClaim({ features });
      setResult(response.result);
      setProbability(response.probability);
      setReasons(response.reasons || []);
    } catch (err) {
      console.error(err);
      const message =
        err?.response?.data?.error ||
        err?.message ||
        "Unable to analyze the claim. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          background: "#ffffff",
          borderRadius: "24px",
          padding: "32px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.2)",
        }}
      >
        {/* 🔥 Heading */}
        <h2 style={{ color: "#2563eb", marginBottom: "6px" }}>MLS</h2>
        <h1 style={{ fontSize: "1.6rem", marginBottom: "10px" }}>
          Claim Analysis
        </h1>
        <p style={{ color: "#64748b", marginBottom: "24px" }}>
          Enter claim details to detect whether it is genuine or fraudulent using AI.
        </p>

        {/* 🔥 Form */}
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "18px" }}>
          {[
            { label: "Age", value: age, setter: setAge, type: "number" },
            { label: "Claim Amount", value: claimAmount, setter: setClaimAmount, type: "number" },
            { label: "Premium", value: premium, setter: setPremium, type: "number" },
            {
              label: "Sex",
              value: sex,
              setter: setSex,
              type: "select",
              options: [
                { value: 0, label: "Male" },
                { value: 1, label: "Female" },
              ],
            },
            {
              label: "Months as Customer",
              value: monthsAsCustomer,
              setter: setMonthsAsCustomer,
              type: "number",
            },
            {
              label: "Incident Hour (0-23)",
              value: incidentHour,
              setter: setIncidentHour,
              type: "number",
              min: 0,
              max: 23,
            },
          ].map((field) => (
            <label key={field.label} style={{ color: "#334155", fontWeight: "500" }}>
              {field.label}
              {field.type === "select" ? (
                <select
                  value={field.value}
                  onChange={(e) => field.setter(Number(e.target.value))}
                  style={inputStyle}
                >
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={field.value}
                  step={field.step || "1"}
                  min={field.min}
                  max={field.max}
                  onChange={(e) => field.setter(e.target.value)}
                  style={inputStyle}
                />
              )}
            </label>
          ))}

          {/* 🔥 Button */}
          <button
            type="submit"
            style={{
              padding: "14px",
              borderRadius: "14px",
              border: "none",
              background: "#2563eb",
              color: "white",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 10px 20px rgba(37, 99, 235, 0.3)",
            }}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze Claim"}
          </button>
        </form>

        {/* 🔥 Error */}
        {error && (
          <p style={{ color: "#b91c1c", marginTop: "16px" }}>{error}</p>
        )}

        {/* 🔥 Result */}
        {result && (
          <div style={{ marginTop: "28px" }}>
            <PredictionResult
              result={result}
              probability={probability}
              reasons={reasons}
            />
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  marginTop: "8px",
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid #cbd5e1",
  outline: "none",
};

export default ClaimForm;