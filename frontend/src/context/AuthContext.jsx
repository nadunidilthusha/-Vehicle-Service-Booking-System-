// context/AuthContext.jsx – keeps the admin login state for the whole app
import { createContext, useCallback, useMemo, useState } from "react";
import { login as loginApi } from "../api/authApi";
import { TOKEN_KEY } from "../utils/constants";

export const AuthContext = createContext(null);

const readToken = () => localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readToken);

  const login = useCallback(async ({ username, password, remember }) => {
    const data = await loginApi({ username, password });
    const store = remember ? localStorage : sessionStorage;
    store.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, []);

  const value = useMemo(() => ({ token, isAuthenticated: !!token, login, logout }), [token, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
