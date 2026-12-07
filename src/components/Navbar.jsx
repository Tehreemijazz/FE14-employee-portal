import { NavLink, useNavigate } from "react-router-dom";
import { useAuth, useTheme } from "../context";
import UserBadge from "./UserBadge";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav className="navbar">
      <strong>Employee Portal</strong>
      {isAuthenticated && (
        <>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/employees">Employees</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </>
      )}
      <span className="spacer" />
      <button onClick={toggleTheme}>{theme === "light" ? "Dark mode" : "Light mode"}</button>
      {isAuthenticated && (
        <>
          <UserBadge />
          <button onClick={handleLogout}>Log out</button>
        </>
      )}
    </nav>
  );
}
