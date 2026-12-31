
const TOKEN_KEY = "token";
const REFRESH_KEY = "refresh";

// Get access token
export const getToken = () => localStorage.getItem(TOKEN_KEY);

// Get refresh token
export const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);

// Store both tokens
export const setTokens = (access, refresh) => {
  localStorage.setItem(TOKEN_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
};

export const setAccessToken = (access) => {
  localStorage.setItem(TOKEN_KEY, access);
}

// Remove both tokens
export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

// Check authentication
export const isAuthed = () => Boolean(getToken());
