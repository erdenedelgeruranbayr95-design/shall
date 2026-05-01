import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section>
      <h2>404</h2>
      <p>Хуудас олдсонгүй.</p>
      <Link to="/dashboard">Dashboard</Link>
    </section>
  )
}
