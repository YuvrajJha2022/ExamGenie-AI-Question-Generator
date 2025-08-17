import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token automatically if present in localStorage
API.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("token");
    if (token && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    // ignore
  }
  return config;
});
