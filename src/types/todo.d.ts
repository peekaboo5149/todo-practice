import { TODO_FILTERS } from '../utils'

type Todo = {
  id: number
  title: string
  isDone: boolean
}

type TodoFilter = (typeof TODO_FILTERS)[number]
