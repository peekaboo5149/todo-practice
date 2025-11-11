import { useCallback, useEffect, useReducer, useRef } from 'react'
import type { Todo } from '../types/todo'
import { todoReducer } from './reducers/todo.reducer'

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const isInitial = useRef(true)

  // Load from localStorage
  useEffect(() => {
    const stored = window.localStorage.getItem('todos')
    if (stored) {
      dispatch({ type: 'SET', todos: JSON.parse(stored) as Todo[] })
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    if (isInitial.current) {
      isInitial.current = false
      return
    }
    window.localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Add
  const addTodo = useCallback((title: string) => {
    dispatch({ type: 'ADD', title })
  }, [])

  // Delete
  const deleteTodo = useCallback((id: number) => {
    dispatch({ type: 'DELETE', id })
  }, [])

  // Toggle
  const toggleTodo = useCallback((id: number) => {
    dispatch({ type: 'TOGGLE', id })
  }, [])

  return { todos, addTodo, deleteTodo, toggleTodo }
}
