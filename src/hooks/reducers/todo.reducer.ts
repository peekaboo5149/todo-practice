import type { Todo } from '../../types/todo'

type TodoAction =
  | { type: 'ADD'; title: string }
  | { type: 'DELETE'; id: number }
  | { type: 'TOGGLE'; id: number }
  | { type: 'SET'; todos: Todo[] }

export function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'SET':
      return action.todos

    case 'ADD': {
      const id = state.length ? state[state.length - 1].id + 1 : 0
      return [...state, { id, title: action.title, isDone: false }]
    }

    case 'DELETE':
      return state.filter((t) => t.id !== action.id)

    case 'TOGGLE':
      return state.map((t) =>
        t.id === action.id ? { ...t, isDone: !t.isDone } : t
      )

    default:
      return state
  }
}
