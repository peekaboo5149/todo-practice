import type { FC, FormEvent, Ref } from 'react'
import { useTheme } from '../../../context/ThemeContext'

type Props = {
  inputRef?: Ref<HTMLInputElement>
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export const FormSection: FC<Props> = ({ inputRef, handleSubmit }) => {
  const { theme } = useTheme()

  return (
    <section
      className={`max-w-md mx-auto shadow-md rounded-2xl p-6 border transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-white border-gray-100 text-gray-800'
          : 'bg-neutral-900 border-gray-700 text-gray-100'
      }`}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className='flex flex-col items-center gap-4'
      >
        <label
          htmlFor='add_todo'
          className={`text-lg font-medium ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}
        >
          Add Todo
        </label>

        <input
          ref={inputRef}
          className={`w-full rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
            theme === 'light'
              ? 'border border-gray-300 bg-white text-gray-700 placeholder-gray-400'
              : 'border border-gray-700 bg-neutral-800 text-gray-100 placeholder-gray-500'
          }`}
          id='add_todo'
          type='text'
          placeholder='Enter a new task...'
        />

        <button
          type='submit'
          className='mt-2 w-full bg-blue-600 text-white font-semibold py-2 rounded-xl hover:bg-blue-700 active:scale-95 transition-all'
        >
          Add
        </button>
      </form>
    </section>
  )
}
