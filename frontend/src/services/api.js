// This file sets up Axios so we don't have to repeat the base URL everywhere

import axios from "axios";

// Create an axios instance with the backend base URL
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// This runs before every request is sent
// It automatically attaches the JWT token (if it exists) to the request headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
