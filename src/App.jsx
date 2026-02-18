import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [isOpen1, setIsOpen1] = useState(false)
 
  return (
    <>
      <button onClick={
        () => {setIsOpen(true),setIsOpen1(false)}}
      >Login</button>
      <button onClick={
        () => {setIsOpen1(true),setIsOpen(false)}}
      >Resistration</button>
      
      {isOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setIsOpen(false)}>Cancel</button>
              <button>Login</button>

            </div>
          </div>
        </div>
      )}
      {isOpen1 && (
        <div className="overlay">
          <div className="modal">
            <h2>Resistration</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setIsOpen1(false)}>Cancel</button>
              <button>Resistration</button>

            </div>
          </div>
        </div>
      )}
      
    </>
  )
}

export default App
