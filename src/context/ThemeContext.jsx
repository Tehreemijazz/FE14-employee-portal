import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Fallback value: if no provider exists, consumers still get a usable light theme.
// (Theme is non-critical, so a safe default is better than crashing.)
const fallback = { theme: "light", toggleTheme: () => {}, isFallback: true };
const ThemeContext = createContext(fallback);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "light"; } catch { return "light"; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "light" ? "dark" : "light")), []);
  const value = useMemo(() => ({ theme, toggleTheme, isFallback: false }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
