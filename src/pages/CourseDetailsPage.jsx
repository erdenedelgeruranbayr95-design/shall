import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'

export function CourseDetailsPage() {
  const { id } = useParams()
  const { data: courses } = useFetch('/courses')

  const course = useMemo(() => courses.find((item) => String(item.id) === id), [courses, id])

  if (!course) return <p>Course олдсонгүй</p>

  return (
    <section>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <p>Ангилал: {course.category}</p>
      <Link to={`/courses/${id}/assignments`}>Даалгавар харах</Link>
    </section>
  )
}
