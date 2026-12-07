import { useState } from "react";
import { useAuth, useEmployees } from "../context";
import EmployeeForm from "../components/EmployeeForm";

export default function Employees() {
  const { employees, deleteEmployee } = useEmployees();
  const { user } = useAuth();
  const [editing, setEditing] = useState(null);
  const isAdmin = user.role === "Admin";

  return (
    <section>
      <h2>Employees ({employees.length})</h2>
      {isAdmin && <EmployeeForm key={editing?.id ?? "new"} editing={editing} onDone={() => setEditing(null)} />}
      {employees.length === 0 && <p className="muted">No employees yet. Add the first one above.</p>}
      <div className="grid">
        {employees.map((e) => (
          <div className="card" key={e.id}>
            <h3>{e.name}</h3>
            <p>{e.position} - {e.department}</p>
            <p className="muted">{e.email}</p>
            {isAdmin && (
              <div>
                <button onClick={() => setEditing(e)}>Edit</button>
                <button onClick={() => deleteEmployee(e.id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
