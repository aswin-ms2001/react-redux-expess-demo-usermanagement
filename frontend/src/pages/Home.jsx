import React from 'react'
import { useSelector } from 'react-redux'
import Navbar from '../components/Navbar'
import '../styles/Home.css'

const Home = () => {
  const { user } = useSelector((state) => state.auth)

  return (
    <div className="home-container">
      <Navbar />
      
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Home</h1>
          
          {user ? (
            <div className="welcome-message">
              <h2>Hello, User</h2>
              <p>We're glad to see you back. Explore our platform and enjoy your experience.</p>
            </div>
          ) : (
            <div className="cta-section">
              <p className="hero-subtitle">Your complete user management solution</p>
              <div className="cta-buttons">
                <a href="/login" className="cta-button login">Login</a>
                <a href="/register" className="cta-button register">Register</a>
              </div>
            </div>
          )}
        </div>
      </div>
      
      
    </div>
  )
}

export default Home
