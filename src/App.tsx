import { ThemeProvider } from './context/ThemeContext'
import HomePage from './pages/home/HomePage'

const App = () => {
  return (
    <ThemeProvider>
      <HomePage />
    </ThemeProvider>
  )
}

export default App
