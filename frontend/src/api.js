import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function analyzeClaim(data) {
  const response = await api.post("/claims/analyze", data);
  return response.data;
}
