import { useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'

const API_URL = 'http://localhost:3001'

export function GradesPage() {
  const { user } = useAuth()
  const { data: grades, setData } = useFetch('/grades')
  const [form, setForm] = useState({ studentId: '', courseId: '', assignmentId: '', score: '', feedback: '' })

  const visibleGrades = useMemo(() => {
    if (user.role === 'student') {
      return grades.filter((item) => item.studentId === user.id)
    }
    if (user.role === 'teacher') {
      return grades.filter((item) => item.teacherId === user.id)
    }
    return grades
  }, [grades, user.id, user.role])

  async function addGrade(event) {
    event.preventDefault()
    const payload = {
      ...form,
      studentId: Number(form.studentId),
      courseId: Number(form.courseId),
      assignmentId: Number(form.assignmentId),
      score: Number(form.score),
      teacherId: user.id,
    }
    const res = await fetch(`${API_URL}/grades`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const created = await res.json()
    setData((prev) => [...prev, created])
    setForm({ studentId: '', courseId: '', assignmentId: '', score: '', feedback: '' })
  }

  return (
    <section>
      <h2>Grades</h2>
      {user.role === 'teacher' && (
        <form className="grid-form" onSubmit={addGrade}>
          <input
            placeholder="Student ID"
            value={form.studentId}
            onChange={(e) => setForm((prev) => ({ ...prev, studentId: e.target.value }))}
            required
          />
          <input
            placeholder="Course ID"
            value={form.courseId}
            onChange={(e) => setForm((prev) => ({ ...prev, courseId: e.target.value }))}
            required
          />
          <input
            placeholder="Assignment ID"
            value={form.assignmentId}
            onChange={(e) => setForm((prev) => ({ ...prev, assignmentId: e.target.value }))}
            required
          />
          <input
            placeholder="Score"
            value={form.score}
            onChange={(e) => setForm((prev) => ({ ...prev, score: e.target.value }))}
            required
          />
          <input
            placeholder="Feedback"
            value={form.feedback}
            onChange={(e) => setForm((prev) => ({ ...prev, feedback: e.target.value }))}
            required
          />
          <button type="submit">Grade нэмэх</button>
        </form>
      )}

      <ul className="list">
        {visibleGrades.map((grade) => (
          <li key={grade.id}>
            <div>
              <strong>Student: {grade.studentId}</strong>
              <p>Course: {grade.courseId}</p>
              <p>Assignment: {grade.assignmentId}</p>
            </div>
            <div>
              <p>Score: {grade.score}</p>
              <small>{grade.feedback}</small>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
