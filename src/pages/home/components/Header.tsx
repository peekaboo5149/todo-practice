import clsx from 'clsx'
import { useTheme } from '../../../context/ThemeContext'

export const Header = () => {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <header className='flex justify-between items-center pt-12 mb-10 px-10'>
      {/* Title */}
      <h1
        className={clsx(
          'text-5xl font-extrabold tracking-tight transition-colors duration-300',
          theme === 'light' ? 'text-gray-900' : 'text-gray-100'
        )}
      >
        Todo List
      </h1>

      {/* Theme Switch */}
      <div className='flex items-center gap-2'>
        <span className='text-sm text-gray-600'>🌞</span>
        <button
          onClick={toggleTheme}
          type='button'
          aria-label='Toggle theme'
          className={clsx(
            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300',
            theme === 'light' ? 'bg-gray-300' : 'bg-blue-600'
          )}
        >
          <span
            className={clsx(
              'inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300',
              theme === 'light' ? 'translate-x-1' : 'translate-x-6'
            )}
          />
        </button>
        <span className='text-sm text-gray-600'>🌙</span>
      </div>
    </header>
  )
}
