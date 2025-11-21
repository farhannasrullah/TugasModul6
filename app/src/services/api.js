// src/services/api.js
import { BACKEND_URL } from "./config.js";
import * as SecureStore from "expo-secure-store";

async function request(path, options = {}) {
  if (!BACKEND_URL) {
    throw new Error("BACKEND_URL is not set in app.json");
  }

  // ambil token dari SecureStore (jika ada)
  let authHeader = {};
  try {
    const token = await SecureStore.getItemAsync("access_token");
    if (token) {
      authHeader.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    // ignore retrieval errors - lanjut tanpa auth
  }

  const response = await fetch(`${BACKEND_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      ...authHeader,
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.status === 204 ? null : response.json();
}

export const Api = {
  getSensorReadings() {
    return request("/api/readings");
  },
  getThresholds() {
    return request("/api/thresholds");
  },
  createThreshold(payload) {
    return request("/api/thresholds", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
