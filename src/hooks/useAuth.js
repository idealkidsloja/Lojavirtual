// src/hooks/useAuth.js
export function useAuth() {
  const token = localStorage.getItem('token');
  return { isAuth: !!token };
}
