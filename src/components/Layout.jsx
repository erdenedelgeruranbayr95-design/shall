import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function Layout() {
  const { user, logout } = useAuth()

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>LMS System</h1>
        <div className="user-box">
          <span>
            {user?.name} ({user?.role})
          </span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <nav className="menu">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/grades">Grades</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        {user?.role === 'admin' && <NavLink to="/admin/users">Admin Users</NavLink>}
      </nav>

      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
