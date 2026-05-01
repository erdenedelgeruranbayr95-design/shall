import { useAuth } from '../hooks/useAuth'

export function ProfilePage() {
  const { user } = useAuth()

  return (
    <section>
      <h2>Profile</h2>
      <p>Нэр: {user?.name}</p>
      <p>И-мэйл: {user?.email}</p>
      <p>Роль: {user?.role}</p>
      <p>Төлөв: {user?.active ? 'Идэвхтэй' : 'Идэвхгүй'}</p>
    </section>
  )
}
