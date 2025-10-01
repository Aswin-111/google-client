export const TOKEN_KEY = "auth_token";
export const USER_KEY = "auth_user";

export function saveToken(token) {
  try { localStorage.setItem(TOKEN_KEY, token); } catch { }
}
export function getToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; }
}
export function clearToken() {
  try { localStorage.removeItem(TOKEN_KEY); } catch { }
}

export function saveUser(user) {
  try { localStorage.setItem(USER_KEY, JSON.stringify(user || {})); } catch { }
}
export function getUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || "{}"); } catch { return {}; }
}
export function clearUser() {
  try { localStorage.removeItem(USER_KEY); } catch { }
}
