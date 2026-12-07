import { useAuth } from "../context";

// Consumer #1 of AuthContext (also used by Navbar, Dashboard, Profile) - no props needed.
export default function UserBadge() {
  const { user } = useAuth();
  if (!user) return <span className="muted">Guest</span>;
  return (
    <span className="badge">
      <span className="avatar">{user.name[0]}</span>
      {user.name} <small>({user.role})</small>
    </span>
  );
}
