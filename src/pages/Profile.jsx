import UserBadge from "../components/UserBadge";
import { useAuth } from "../context";

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="card">
      <h2>My profile</h2>
      <UserBadge />
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </section>
  );
}
