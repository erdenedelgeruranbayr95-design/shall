import { useCallback, useEffect, useReducer } from 'react'

const API_URL = 'http://localhost:3001'

const initialState = {
  courses: [],
  loading: false,
  error: '',
}

function coursesReducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...state, loading: true, error: '' }
    case 'success':
      return { ...state, loading: false, courses: action.payload }
    case 'error':
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export function useCourses() {
  const [state, dispatch] = useReducer(coursesReducer, initialState)

  const loadCourses = useCallback(async () => {
    dispatch({ type: 'start' })
    try {
      const res = await fetch(`${API_URL}/courses`)
      const data = await res.json()
      dispatch({ type: 'success', payload: data })
    } catch (err) {
      dispatch({ type: 'error', payload: err.message || 'Курс татахад алдаа гарлаа' })
    }
  }, [])

  useEffect(() => {
    loadCourses()
  }, [loadCourses])

  return {
    ...state,
    reload: loadCourses,
  }
}
