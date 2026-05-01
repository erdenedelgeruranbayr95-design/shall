import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCourses } from '../hooks/useCourses'

const API_URL = 'http://localhost:3001'

export function CoursesPage() {
  const { user } = useAuth()
  const { courses, loading, error, reload } = useCourses()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [form, setForm] = useState({ title: '', description: '', category: '' })

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const byRole = user.role === 'teacher' ? course.teacherId === user.id : true
      const byQuery = course.title.toLowerCase().includes(query.toLowerCase())
      const byCategory = category ? course.category === category : true
      return byRole && byQuery && byCategory
    })
  }, [category, courses, query, user.id, user.role])

  async function createCourse(event) {
    event.preventDefault()
    await fetch(`${API_URL}/courses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        teacherId: user.id,
        createdAt: new Date().toISOString().slice(0, 10),
      }),
    })
    setForm({ title: '', description: '', category: '' })
    reload()
  }

  async function deleteCourse(id) {
    await fetch(`${API_URL}/courses/${id}`, { method: 'DELETE' })
    reload()
  }

  async function enroll(courseId) {
    await fetch(`${API_URL}/enrollments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId: user.id, courseId }),
    })
    alert('Амжилттай бүртгэгдлээ')
  }

  const categories = [...new Set(courses.map((course) => course.category))]

  return (
    <section>
      <h2>Courses</h2>
      <div className="toolbar">
        <input placeholder="Хичээл хайх" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Бүх ангилал</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {user.role === 'teacher' && (
        <form className="grid-form" onSubmit={createCourse}>
          <input
            placeholder="Нэр"
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            required
          />
          <input
            placeholder="Тайлбар"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            required
          />
          <input
            placeholder="Ангилал"
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            required
          />
          <button type="submit">Course нэмэх</button>
        </form>
      )}

      {loading && <p>Уншиж байна...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="list">
        {filteredCourses.map((course) => (
          <li key={course.id}>
            <div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <small>{course.category}</small>
            </div>
            <div className="actions">
              <Link to={`/courses/${course.id}`}>Дэлгэрэнгүй</Link>
              <Link to={`/courses/${course.id}/assignments`}>Assignments</Link>
              {user.role === 'teacher' && <button onClick={() => deleteCourse(course.id)}>Delete</button>}
              {user.role === 'student' && <button onClick={() => enroll(course.id)}>Enroll</button>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
