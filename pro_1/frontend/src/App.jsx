import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/status')
      .then(res => res.json())
      .then(data => setStatus(data))
      .catch(err => console.error("Backend not reachable:", err))
  }, [])

  return (
    <>
      <h1 className="premium-text">VitePy</h1>

      <div className="logo-container">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <a href="https://flask.palletsprojects.com/" target="_blank">
          <img 
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" 
            className="logo flask" 
            alt="Flask logo" 
            style={{ height: '5em', padding: '1.5rem' }}
          />
        </a>
      </div>
      
      <div className="card">
        {status ? (
          <div className="backend-status">
            <p className="premium-text">Live Venue: {status.venue}</p>
            <p className="premium-text">Crowd Density: {status.crowd_density}</p>
            <p className="premium-text">Wait Time: {status.avg_wait_time}</p>
          </div>
        ) : (
          <p className="premium-text">Connecting to StadiumSync API...</p>
        )}
      </div>

      <div className="nav-container">
        <a href="#" className="nav-item premium-text">Get Started</a>
        <a href="#" className="nav-item premium-text">Documentation</a>
        <a href="https://github.com/abanusara99" target="_blank" rel="noopener noreferrer" className="nav-item premium-text">Connect with us</a>
      </div>

      <p className="read-the-docs premium-text" style={{marginTop: '4rem', opacity: 0.6}}>
        Improving the physical event experience for attendees at large-scale sporting venues.
      </p>
    </>
  )
}

export default App
