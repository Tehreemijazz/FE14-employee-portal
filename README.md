# Employee Portal

A React employee portal that shares data with the Context API instead of prop drilling.

## Features

- Login and logout with protected routes
- Logged-in user info shown across pages
- Employee create, update and delete through a reducer
- Light and dark themes, saved between visits
- Admin and Employee roles
- Clear errors or safe fallbacks when a provider is missing

## Tech Stack

React 18, React Router, Vite, Context API (`useReducer`)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── context/      AuthContext, EmployeeContext, ThemeContext, AppProviders
├── components/   Navbar, UserBadge, EmployeeForm, ProtectedRoute
└── pages/        Login, Dashboard, Employees, Profile
```