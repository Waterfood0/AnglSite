import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { HomePage } from "./pages/home.jsx"
import { PracticePage } from './pages/practice.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <HomePage />
  )
}

export default App
