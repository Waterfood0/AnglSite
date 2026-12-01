import '../App.css' // или оставь общий App.css
import image1 from '../assets/main.svg'
import { HashRouter, useNavigate } from 'react-router-dom'

export function HomePage() {
  const navigate = useNavigate();
  return (<>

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
        <div>
        <div className="first-text">
          <div></div>
          <h1>Your personal AI tutor</h1>
        </div>
        <div className="title">
          <div >
            <h1 className="title-first-text">Speak English.</h1>
          </div>
          <div>
            <h1 className="title-second-text">Without Limits.</h1>
          </div>
          
        </div>
        <div className="describe">
          <p>Chat, translate and practice with AI. Make English a part of your life.</p>
        </div>
        
        <div className="button" onClick={() => navigate('/practice')}>
          <h1>Start Learning</h1>
          <div></div>
        </div>
        
        </div>
        <div className="block-gr"></div>
      </div>
      
      <div className="three-column-layout">
          <div className="three-column-layout-first"></div>
          <div className="three-column-layout-second"></div>
          <div className="three-column-layout-third"></div>
      </div>
      <div className="Line">
        <hr className="line-first"></hr>
        <h1>LEARN</h1>
        <h1 className="point">·</h1>
        <h1>PRACTICE</h1>
        <h1 className="point">·</h1>
        <h1>GROW</h1>
        <hr className="line-second" ></hr>
      </div>
      
      <div className="last-block"></div>
      
      
    
  </>)
}