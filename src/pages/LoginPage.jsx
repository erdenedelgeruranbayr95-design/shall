import { useCallback, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const emailRef = useRef(null)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = useCallback((event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }, [])

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault()
      const result = await login(form.email, form.password)
      if (!result.success) {
        setError(result.message)
        emailRef.current?.focus()
        return
      }
      navigate('/dashboard')
    },
    [form.email, form.password, login, navigate],
  )

  return (
    <section className="auth-card">
      <h2>Нэвтрэх</h2>
      <form onSubmit={handleSubmit}>
        <input
          ref={emailRef}
          name="email"
          type="email"
          placeholder="И-мэйл"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Нууц үг"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
      <p>
        Бүртгэлгүй юу? <Link to="/register">Register</Link>
      </p>
    </section>
  )
}
