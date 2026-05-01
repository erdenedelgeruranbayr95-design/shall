import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'

const API_URL = 'http://localhost:3001'

export function AssignmentsPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { data: assignments, setData } = useFetch(`/assignments?courseId=${id}`)
  const [newAssignment, setNewAssignment] = useState({ title: '', description: '', dueDate: '' })
  const [submissionText, setSubmissionText] = useState('')

  const sortedAssignments = useMemo(() => {
    return [...assignments].sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  }, [assignments])

  async function createAssignment(event) {
    event.preventDefault()
    const res = await fetch(`${API_URL}/assignments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newAssignment, courseId: Number(id) }),
    })
    const created = await res.json()
    setData((prev) => [...prev, created])
    setNewAssignment({ title: '', description: '', dueDate: '' })
  }

  async function submitAssignment(assignmentId) {
    await fetch(`${API_URL}/submissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        assignmentId,
        studentId: user.id,
        content: submissionText,
        submittedAt: new Date().toISOString().slice(0, 10),
      }),
    })
    setSubmissionText('')
    alert('Илгээлт амжилттай.')
  }

  return (
    <section>
      <h2>Assignments</h2>
      {user.role === 'teacher' && (
        <form className="grid-form" onSubmit={createAssignment}>
          <input
            placeholder="Гарчиг"
            value={newAssignment.title}
            onChange={(e) => setNewAssignment((prev) => ({ ...prev, title: e.target.value }))}
            required
          />
          <input
            placeholder="Тайлбар"
            value={newAssignment.description}
            onChange={(e) => setNewAssignment((prev) => ({ ...prev, description: e.target.value }))}
            required
          />
          <input
            type="date"
            value={newAssignment.dueDate}
            onChange={(e) => setNewAssignment((prev) => ({ ...prev, dueDate: e.target.value }))}
            required
          />
          <button type="submit">Add Assignment</button>
        </form>
      )}

      <ul className="list">
        {sortedAssignments.map((assignment) => (
          <li key={assignment.id}>
            <div>
              <h3>{assignment.title}</h3>
              <p>{assignment.description}</p>
              <small>Due: {assignment.dueDate}</small>
            </div>
            {user.role === 'student' && (
              <div className="actions">
                <input
                  placeholder="GitHub link эсвэл тайлбар"
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                />
                <button onClick={() => submitAssignment(assignment.id)}>Submit</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
