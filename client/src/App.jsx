import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <div className="top-block">
        <div className="top-block hamburger">
          <div></div>
        </div>
        <div className="top-block name-block">
          <div className="top-block name-block icon">
            <div></div>
          </div>
          <div className="top-block name-block name">
            <div></div>
          </div>
        </div>
        <div className="top-block profile">
            <div></div>
        </div>
      </div>
      <div className="main-block">
        <div className="main-block first-text">
          <div></div>
          <h1>Your personal AI tutor</h1>
        </div>
        <div className="main-block title">
          <div >
            <h1 className="main-block title-first-text">Speak English.</h1>
          </div>
          <div>
            <h1 className="main-block title-second-text">Without Limits.</h1>
          </div>
          
        </div>
        <div className="main-block describe">
          <p>Chat, translate and practice with AI. Make English a part of your life.</p>
        </div>
        <div className="main-block button">
          <h1>Start Learning</h1>
          <div></div>
        </div>
        <div className="main-block three-column-layout">
          <div className="main-block three-column-layout-first"></div>
          <div className="main-block three-column-layout-second"></div>
          <div className="main-block three-column-layout-third"></div>
        </div>
      </div>
    </>
  )
}

export default App
