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

// Refresh token API
export const refreshAccessToken = async (refresh) => {
  const response = await api.post("/refresh/", { refresh });
  return response.data;
};