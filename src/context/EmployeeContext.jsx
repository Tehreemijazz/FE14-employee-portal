import { createContext, useCallback, useContext, useMemo, useReducer } from "react";

const EmployeeContext = createContext(null);

const initialEmployees = [
  { id: 1, name: "Sara Khan", department: "Engineering", position: "Frontend Developer", email: "sara@company.com" },
  { id: 2, name: "Omar Farooq", department: "Design", position: "UI Designer", email: "omar@company.com" },
  { id: 3, name: "Hina Malik", department: "HR", position: "HR Manager", email: "hina@company.com" },
];

function employeeReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { ...action.payload, id: Date.now() }];
    case "UPDATE":
      return state.map((e) => (e.id === action.payload.id ? { ...e, ...action.payload } : e));
    case "DELETE":
      return state.filter((e) => e.id !== action.id);
    default:
      return state;
  }
}

export function EmployeeProvider({ children }) {
  const [employees, dispatch] = useReducer(employeeReducer, initialEmployees);

  // Stable action functions so consumers don't re-render needlessly
  const addEmployee = useCallback((data) => dispatch({ type: "ADD", payload: data }), []);
  const updateEmployee = useCallback((data) => dispatch({ type: "UPDATE", payload: data }), []);
  const deleteEmployee = useCallback((id) => dispatch({ type: "DELETE", id }), []);

  const value = useMemo(
    () => ({ employees, addEmployee, updateEmployee, deleteEmployee }),
    [employees, addEmployee, updateEmployee, deleteEmployee]
  );
  return <EmployeeContext.Provider value={value}>{children}</EmployeeContext.Provider>;
}

export function useEmployees() {
  const ctx = useContext(EmployeeContext);
  if (ctx === null) throw new Error("useEmployees must be used inside <EmployeeProvider>.");
  return ctx;
}
