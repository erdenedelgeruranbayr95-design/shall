import { Link } from 'react-router-dom'

export function UnauthorizedPage() {
  return (
    <section>
      <h2>Unauthorized</h2>
      <p>Таны эрх хүрэлцэхгүй байна.</p>
      <Link to="/dashboard">Dashboard руу буцах</Link>
    </section>
  )
}
