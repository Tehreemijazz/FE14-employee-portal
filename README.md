# Employee Portal - React Context API

Run: `npm install && npm run dev`   (demo logins: admin@company.com / admin123, user@company.com / user123)

## Structure
src/context/   ThemeContext, AuthContext, EmployeeContext, AppProviders (composes all), index.js (barrel)
src/components/ Navbar, UserBadge, EmployeeForm, ProtectedRoute
src/pages/     Login, Dashboard, Employees, Profile

## Requirement map
1-3  Auth/Employee/Theme contexts ........ src/context/*.jsx
4    Login/logout ........................ AuthContext (login, logout), Navbar, Login page
5    Logged-in user across pages ......... UserBadge (Navbar, Profile), Dashboard welcome
6    Light/dark themes ................... ThemeContext + CSS variables in index.css
7    Shared employee data ................ Dashboard, Employees both use useEmployees()
8    Create/update via context ........... EmployeeContext reducer (ADD/UPDATE/DELETE), EmployeeForm
9    No prop drilling .................... no component passes user/employees/theme as props
10   Custom provider components .......... ThemeProvider, AuthProvider, EmployeeProvider, AppProviders
11   Organized files ..................... context/ folder + barrel export
12   Fallback values ..................... ThemeContext default, localStorage try/catch, empty-state message
13   Multiple consumers .................. useAuth: Navbar, UserBadge, Dashboard, Employees, Profile, Login
14   Missing provider .................... useAuth/useEmployees throw a clear error; useTheme falls back to light
