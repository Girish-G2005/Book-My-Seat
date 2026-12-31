import api from "./api";

// Signup API
export const signupUser = async (userData) => {
  const response = await api.post("/signup/", userData);
  return response.data;
};

// Login API
export const loginUser = async (credentials) => {
  const response = await api.post("/login/", credentials);
  return response.data;
};

// Request a new access token
export const refreshAccessToken = async (refresh) => {
  const response = await refreshClient.post("/refresh/", { refresh });
  return response.data;
};