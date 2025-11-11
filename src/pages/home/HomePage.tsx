import clsx from 'clsx'
import { useRef, useState, type FormEvent } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { useRenderCounter } from '../../hooks/useRenderCounter'
import { useTodoFilter } from '../../hooks/useTodoFilter'
import { useTodos } from '../../hooks/useTodos'
import type { TodoFilter } from '../../types/todo'
import DisplayTodo from './components/DisplayTodo'
import { FormSection } from './components/FormSection'
import { Header } from './components/Header'

const HomePage = () => {
  const { theme } = useTheme()

  const inputRef = useRef<HTMLInputElement | null>(null)
  const [filter, setFilter] = useState<TodoFilter>('all')

  const { todos, toggleTodo, addTodo, deleteTodo } = useTodos()
  const filteredTodo = useTodoFilter(todos, filter)

  useRenderCounter()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const input = event.currentTarget.elements.namedItem(
      'add_todo'
    ) as HTMLInputElement // FIXME: this is not good as using some hardcoded id inside a component

    const title = input.value.trim()
    if (!title) return
    addTodo(title)

    event.currentTarget.reset()
  }

  return (
    <main
      className={clsx('min-h-screen font-sans transition-colors duration-300', {
        'bg-gray-50 text-gray-800': theme === 'light',
        'bg-gray-900 text-gray-100': theme === 'dark',
      })}
    >
      <Header />
      <FormSection inputRef={inputRef} handleSubmit={handleSubmit} />
      <DisplayTodo
        filter={filter}
        setFilter={setFilter}
        filteredTodo={filteredTodo}
        toggleTodo={toggleTodo}
        handleDelete={deleteTodo}
      />
    </main>
  )
}

export default HomePage
