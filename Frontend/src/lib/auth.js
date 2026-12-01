
const TOKEN_KEY = "token";

// Get the JWT token from localStorage
export const getToken = () => localStorage.getItem(TOKEN_KEY);

// Store the JWT token
export const setToken = (token) =>
  localStorage.setItem(TOKEN_KEY, token);

// Remove the JWT token (logout)
export const clearToken = () =>
  localStorage.removeItem(TOKEN_KEY);

// Check whether the user is authenticated
export const isAuthed = () => Boolean(getToken());
