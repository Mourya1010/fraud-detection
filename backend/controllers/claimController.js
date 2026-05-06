const axios = require("axios");

async function submitClaim(req, res) {
  try {
    const { features } = req.body;

    // Validate input is an array
    if (!Array.isArray(features)) {
      return res.status(400).json({ error: "features must be an array" });
    }

    // Validate array length is exactly 6
    if (features.length !== 6) {
      return res.status(400).json({ error: "features must contain exactly 6 values" });
    }

    // Convert to numbers and validate all are numeric
    const parsedFeatures = features.map((f, idx) => {
      const num = Number(f);
      if (isNaN(num)) {
        throw new Error(`Feature at index ${idx} is not a valid number`);
      }
      return num;
    });

    const [age, claimAmount, premium, sex, monthsAsCustomer, incidentHour] = parsedFeatures;

    // Call Python ML API with 6 features (NOT including claim_ratio)
    const response = await axios.post("http://127.0.0.1:5000/predict", {
      features: [age, claimAmount, premium, sex, monthsAsCustomer, incidentHour]
    });

    const { prediction, probability } = response.data;
    const result = prediction === 1 ? "Fraud" : "Genuine";
    const reasons = [];

    // Calculate claim ratio locally for reasoning only (NOT sent to model)
    const claimRatio = premium > 0 ? claimAmount / premium : 0;

    // Add reasoning based on feature analysis
    if (claimAmount > 100000) {
      reasons.push("High claim amount");
    }
    if (claimRatio > 0.8) {
      reasons.push("Suspicious claim ratio");
    }
    if (age < 25 && claimRatio > 0.5) {
      reasons.push("Younger driver with high claim ratio");
    }
    if (sex === 1) {
      reasons.push("Female claimant");
    }
    if (incidentHour < 6 || incidentHour > 22) {
      reasons.push("Incident at unusual hour");
    }

    res.json({ result, probability, reasons });
  } catch (error) {
    console.error("Backend error:", error.message || error);

    // Handle Axios errors from Python API
    if (error.response?.data?.error) {
      return res.status(error.response.status || 500).json({ error: error.response.data.error });
    }

    // Handle validation errors
    if (error.message && error.message.includes("is not a valid number")) {
      return res.status(400).json({ error: error.message });
    }

    // Generic error handling
    res.status(500).json({ error: "Unable to analyze claim at this time." });
  }
}

module.exports = { submitClaim };
