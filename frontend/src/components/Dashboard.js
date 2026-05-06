import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Claims", value: "1,520" },
    { label: "Fraud Cases", value: "132" },
    { label: "Genuine Cases", value: "1,388" },
  ];

  const [activeTab, setActiveTab] = React.useState("home");

  const renderDemoContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div style={boxStyle}>
            <h2>Fake Insurance Claim Detection System</h2>
            <p>
              This project focuses on identifying fraudulent insurance claims
              using machine learning techniques. The system analyzes various
              parameters such as claim amount, customer history, premium values,
              and incident timing to determine whether a claim is genuine or suspicious.
            </p>
            <p>
              By automating fraud detection, the system helps insurance companies
              reduce financial losses and improve claim processing efficiency.
              It acts as a decision-support tool rather than replacing human verification.
            </p>
          </div>
        );

      case "model":
        return (
          <div style={boxStyle}>
            <h2>Machine Learning Model</h2>
            <p>
              The system uses trained machine learning models such as Random Forest
              and AdaBoost to classify claims. These models were trained on a dataset
              containing multiple features like age, claim amount, premium, and
              customer duration.
            </p>
            <p>
              Feature engineering techniques such as claim ratio calculation were applied
              to improve prediction accuracy. The model outputs a prediction along with
              a probability score indicating the likelihood of fraud.
            </p>
          </div>
        );

      case "workflow":
        return (
          <div style={boxStyle}>
            <h2>System Workflow</h2>
            <p>
              The workflow begins when a user enters claim details through the frontend form.
              These inputs are sent to the backend API, where they are processed and forwarded
              to the machine learning model for prediction.
            </p>
            <p>
              The model analyzes the input features and returns whether the claim is fraudulent
              or genuine. The result is then displayed on the dashboard along with probability
              and reasoning factors.
            </p>
          </div>
        );

      case "features":
        return (
          <div style={boxStyle}>
            <h2>Key Features Used</h2>
            <p>
              The model uses important attributes such as:
              age of the customer, claim amount, premium value,
              gender, months as a customer, and incident hour.
            </p>
            <p>
              These features help identify unusual patterns such as high claim amounts
              compared to premium, suspicious timing of incidents, or abnormal customer behavior.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  const boxStyle = {
    background: "white",
    padding: "24px",
    borderRadius: "18px",
    marginBottom: "24px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f7fb", padding: "32px" }}>

      {/* 🔥 PROJECT NAVBAR */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          background: "white",
          borderRadius: "16px",
          marginBottom: "24px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
        }}
      >
        <h2 style={{ color: "#2563eb" }}>MLS</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          {["overview", "model", "workflow", "features"].map((item) => (
            <span
              key={item}
              onClick={() => setActiveTab(item)}
              style={{
                cursor: "pointer",
                fontWeight: "500",
                borderBottom:
                  activeTab === item ? "2px solid #2563eb" : "none",
                paddingBottom: "4px"
              }}
            >
              {item.toUpperCase()}
            </span>
          ))}
        </div>
      </div>

      {/* 🔥 Dynamic Project Content */}
      {renderDemoContent()}

      {/* 🔥 YOUR ORIGINAL CODE (UNCHANGED) */}
      <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "32px",
            flexWrap: "wrap"
          }}
        >
          <div>
            <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>
              Welcome back!
            </h1>
            <p style={{ color: "#64748b" }}>
              Use the dashboard to review claim analytics and start a new analysis.
            </p>
          </div>
          <button
            onClick={() => navigate("/claim")}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "14px",
              padding: "14px 24px",
              fontSize: "1rem"
            }}
          >
            Analyze New Claim
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px"
          }}
        >
          {stats.map((item) => (
            <div
              key={item.label}
              style={{
                background: "white",
                borderRadius: "22px",
                padding: "24px",
                boxShadow: "0 20px 40px rgba(15, 23, 42, 0.08)"
              }}
            >
              <p style={{ color: "#64748b", marginBottom: "12px" }}>
                {item.label}
              </p>
              <p style={{ fontSize: "1.9rem", fontWeight: "700" }}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;