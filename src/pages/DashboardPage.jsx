import { useMemo } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'

export function DashboardPage() {
  const { user } = useAuth()
  const { data: courses } = useFetch('/courses')

  const myCourses = useMemo(() => {
    if (user?.role === 'teacher') {
      return courses.filter((course) => course.teacherId === user.id)
    }
    return courses
  }, [courses, user?.id, user?.role])

  return (
    <section>
      <h2>Dashboard</h2>
      <p>Сайн уу, {user?.name}</p>
      <p>Таны роль: {user?.role}</p>
      <p>Харагдаж буй хичээлийн тоо: {myCourses.length}</p>
    </section>
  )
}
