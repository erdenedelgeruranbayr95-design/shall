import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const API_URL = 'http://localhost:3001'
const SESSION_KEY = 'lms_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedSession = localStorage.getItem(SESSION_KEY)
    if (savedSession) {
      setUser(JSON.parse(savedSession))
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    const res = await fetch(`${API_URL}/users?email=${encodeURIComponent(email)}`)
    const users = await res.json()
    const foundUser = users.find((item) => item.password === password)

    if (!foundUser || !foundUser.active) {
      return { success: false, message: 'И-мэйл эсвэл нууц үг буруу байна.' }
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(foundUser))
    setUser(foundUser)
    return { success: true, user: foundUser }
  }, [])

  const register = useCallback(async (payload) => {
    const checkRes = await fetch(`${API_URL}/users?email=${encodeURIComponent(payload.email)}`)
    const existing = await checkRes.json()
    if (existing.length > 0) {
      return { success: false, message: 'Энэ и-мэйл бүртгэлтэй байна.' }
    }

    const res = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, active: true }),
    })
    const created = await res.json()
    localStorage.setItem(SESSION_KEY, JSON.stringify(created))
    setUser(created)
    return { success: true, user: created }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [loading, login, logout, register, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used inside AuthProvider')
  }
  return context
}
