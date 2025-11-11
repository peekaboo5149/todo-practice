import type { FC } from 'react'
import { useTheme } from '../../../context/ThemeContext'
import type { Todo, TodoFilter } from '../../../types/todo'
import { TODO_FILTERS } from '../../../utils'

type Props = {
  filter: TodoFilter
  setFilter: (filter: TodoFilter) => void
  filteredTodo: Todo[]
  handleDelete: (id: number) => void
  toggleTodo: (id: number) => void
}

const DisplayTodo: FC<Props> = ({
  filter,
  setFilter,
  filteredTodo,
  handleDelete,
  toggleTodo,
}) => {
  const { theme } = useTheme()

  return (
    <section
      className={`pt-10 mx-10 min-w-md flex flex-col gap-3 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-gray-50 text-gray-800'
          : 'bg-neutral-900 text-gray-100'
      }`}
    >
      <div>
        <p
          className={`border rounded-2xl pr-2 inline-block px-2 ${
            theme === 'light' ? 'border-gray-300' : 'border-gray-600'
          }`}
        >
          Filter
        </p>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as TodoFilter)}
          className={`ml-4 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
            theme === 'light'
              ? 'border border-gray-300 bg-white text-gray-700'
              : 'border border-gray-700 bg-neutral-800 text-gray-100'
          }`}
        >
          {TODO_FILTERS.map((f) => (
            <option key={f} value={f}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {filteredTodo.map((todo) => (
        <div
          key={todo.id}
          className={`flex items-center justify-between rounded-xl shadow-sm px-4 py-3 hover:shadow-md transition-all border ${
            theme === 'light'
              ? 'bg-white border-gray-200 hover:bg-gray-50'
              : 'bg-neutral-800 border-gray-700 hover:bg-neutral-700'
          }`}
        >
          {/* left side */}
          <div className='flex items-center gap-3'>
            <input
              type='checkbox'
              checked={todo.isDone}
              onChange={() => toggleTodo(todo.id)}
              className='w-5 h-5 accent-blue-600 cursor-pointer'
            />
            <p
              className={`transition ${
                todo.isDone
                  ? theme === 'light'
                    ? 'line-through text-gray-400'
                    : 'line-through text-gray-500'
                  : ''
              }`}
            >
              {todo.title}
            </p>
          </div>

          {/* right side */}
          <button
            onClick={() => handleDelete(todo.id)}
            className='border px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition'
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  )
}

export default DisplayTodo
