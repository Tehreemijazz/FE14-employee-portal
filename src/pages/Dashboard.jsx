import { useAuth, useEmployees } from "../context";

export default function Dashboard() {
  const { user } = useAuth();
  const { employees } = useEmployees();
  const departments = new Set(employees.map((e) => e.department)).size;

  return (
    <section>
      <h2>Welcome back, {user.name}</h2>
      <div className="grid">
        <div className="card"><h3>{employees.length}</h3><p>Employees</p></div>
        <div className="card"><h3>{departments}</h3><p>Departments</p></div>
        <div className="card"><h3>{user.role}</h3><p>Your role</p></div>
      </div>
    </section>
  );
}
