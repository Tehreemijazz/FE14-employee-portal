import { ThemeProvider } from "./ThemeContext";
import { AuthProvider } from "./AuthContext";
import { EmployeeProvider } from "./EmployeeContext";

// One custom provider component composing all contexts (no "provider pyramid" in main.jsx).
export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <EmployeeProvider>{children}</EmployeeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
