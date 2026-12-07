import { useState } from "react";
import { useEmployees } from "../context";

const empty = { name: "", department: "", position: "", email: "" };

// Talks to EmployeeContext directly: parent only says which employee (if any) is being edited.
export default function EmployeeForm({ editing, onDone }) {
  const { addEmployee, updateEmployee } = useEmployees();
  const [form, setForm] = useState(editing ?? empty);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    editing ? updateEmployee(form) : addEmployee(form);
    setForm(empty);
    onDone?.();
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h3>{editing ? "Edit employee" : "Add employee"}</h3>
      {Object.keys(empty).map((field) => (
        <input key={field} name={field} placeholder={field[0].toUpperCase() + field.slice(1)}
          value={form[field]} onChange={change} required type={field === "email" ? "email" : "text"} />
      ))}
      <div>
        <button type="submit">{editing ? "Save changes" : "Add employee"}</button>
        {editing && <button type="button" onClick={onDone}>Cancel</button>}
      </div>
    </form>
  );
}
