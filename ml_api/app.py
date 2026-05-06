from flask import Flask, request, jsonify
import pickle
import pandas as pd
import numpy as np

app = Flask(__name__)

# Load model and columns
model = pickle.load(open(r"c:\Users\DELL\AI-Insurance-Fraud-Detection-System\ml_api\model.pkl", "rb"))
columns = pickle.load(open(r"c:\Users\DELL\AI-Insurance-Fraud-Detection-System\ml_api\columns.pkl", "rb"))
print("Loaded columns:", columns)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json() or {}
    features = data.get("features", [])

    if not isinstance(features, list) or len(features) != 6:
        return jsonify({"error": "features must be an array of 6 numeric values."}), 400

    age, claimAmount, premium, sex, monthsAsCustomer, incidentHour = map(float, features)

    # Create full input with all columns set to 0
    input_data = {col: 0 for col in columns}
    
    # Fill the provided features
    input_data['age'] = age
    input_data['total_claim_amount'] = claimAmount
    input_data['policy_annual_premium'] = premium
    input_data['insured_sex'] = sex
    input_data['months_as_customer'] = monthsAsCustomer
    input_data['incident_hour_of_the_day'] = incidentHour
    
    # Calculate claim_ratio in the model (backend doesn't send it)
    input_data['claim_ratio'] = claimAmount / premium if premium > 0 else 0
    
    # Create DataFrame
    input_df = pd.DataFrame([input_data])
    
    # Predict
    prediction = int(model.predict(input_df)[0])
    probability = float(model.predict_proba(input_df)[0][1])
    
    return jsonify({"prediction": prediction, "probability": probability})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
