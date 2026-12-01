import { useState } from 'react'
import { HashRouter, Routes, Route, Navigate} from 'react-router-dom'
import { Link } from 'react-router-dom'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { HomePage } from "./pages/home.jsx"
import { PracticePage } from './pages/practice.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (<>
    
    <HashRouter>
      <Routes>
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter></>
  )
}

export default App
