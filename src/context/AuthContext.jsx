import { createContext, useCallback, useContext, useMemo, useState } from "react";

// null default = "no provider" marker, so useAuth can detect it.
const AuthContext = createContext(null);

// Demo users 
const USERS = [
  { id: 1, email: "admin@company.com", password: "admin123", name: "Amina Raza", role: "Admin" },
  { id: 2, email: "user@company.com", password: "user123", name: "Bilal Ahmed", role: "Employee" },
  { id: 3, email: "manager@company.com", password: "manager123", name: "Sarah Johnson", role: "Manager" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")) ?? null; } catch { return null; }
  });

  const login = useCallback((email, password) => {
    const found = USERS.find((u) => u.email === email && u.password === password);
    if (!found) return { ok: false, error: "Incorrect email or password." };
    const { password: _pw, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem("user", JSON.stringify(safeUser));
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("user");
  }, []);

  const value = useMemo(() => ({ user, isAuthenticated: !!user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === null) throw new Error("useAuth must be used inside <AuthProvider>. Wrap your app with it.");
  return ctx;
}
