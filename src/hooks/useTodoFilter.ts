import { useMemo } from 'react'
import type { Todo, TodoFilter } from '../types/todo'

export const useTodoFilter = (todos: Todo[], filter: TodoFilter) => {
  return useMemo(() => {
    const filterMap: Record<TodoFilter, Todo[]> = {
      all: todos,
      pending: todos.filter((t) => !t.isDone),
      done: todos.filter((t) => t.isDone),
    }
    return filterMap[filter]
  }, [todos, filter])
}
