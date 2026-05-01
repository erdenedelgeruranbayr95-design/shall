import { useFetch } from '../hooks/useFetch'

const API_URL = 'http://localhost:3001'

export function AdminUsersPage() {
  const { data: users, setData } = useFetch('/users')

  async function updateRole(userId, role) {
    await fetch(`${API_URL}/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    })
    setData((prev) => prev.map((item) => (item.id === userId ? { ...item, role } : item)))
  }

  async function toggleActive(userId, active) {
    await fetch(`${API_URL}/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !active }),
    })
    setData((prev) => prev.map((item) => (item.id === userId ? { ...item, active: !active } : item)))
  }

  async function deleteUser(userId) {
    await fetch(`${API_URL}/users/${userId}`, { method: 'DELETE' })
    setData((prev) => prev.filter((item) => item.id !== userId))
  }

  return (
    <section>
      <h2>Admin - Users</h2>
      <ul className="list">
        {users.map((item) => (
          <li key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <p>{item.email}</p>
              <small>{item.active ? 'Идэвхтэй' : 'Идэвхгүй'}</small>
            </div>
            <div className="actions">
              <select value={item.role} onChange={(e) => updateRole(item.id, e.target.value)}>
                <option value="admin">admin</option>
                <option value="teacher">teacher</option>
                <option value="student">student</option>
              </select>
              <button onClick={() => toggleActive(item.id, item.active)}>
                {item.active ? 'Disable' : 'Enable'}
              </button>
              <button onClick={() => deleteUser(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
