import React, { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => sessionStorage.getItem('auth_token') || null);
  function setToken(t) {
    if (t) sessionStorage.setItem('auth_token', t);
    else sessionStorage.removeItem('auth_token');
    setTokenState(t || null);
  }
  const value = useMemo(() => ({ token, setToken }), [token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
