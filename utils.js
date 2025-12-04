// central config
export const API_BASE = localStorage.getItem('API_BASE') || 'http://localhost:3001';

// helper to get auth header
export function authHeader() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: 'Bearer ' + token } : {};
}
