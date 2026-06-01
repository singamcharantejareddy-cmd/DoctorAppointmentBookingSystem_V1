import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

/**
 * Header Component
 * Contains navigation links with redirection to home page for unimplemented modules.
 */
function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Helper function to handle redirection to Home for mock links
  const handleRedirectToHome = (e, moduleName) => {
    e.preventDefault()
    // Redirect to Home
    navigate('/')
    // Let the user know it is redirected
    alert(`${moduleName} module is under development for V1. Redirecting to Home Page.`)
    setIsOpen(false)
  }

  // Helper to check if a route is active
  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-icon">🩺</span>
          <span className="logo-text">Med<span className="logo-highlight">Book</span></span>
        </Link>

        {/* Mobile Menu Icon */}
        <button 
          className={`navbar-toggle ${isOpen ? 'open' : ''}`} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Links */}
        <div className={`navbar-links ${isOpen ? 'show' : ''}`}>
          <Link 
            to="/" 
            className={`navbar-link ${isActive('/')}`} 
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          
          {/* Temporary Redirect Links */}
          <a 
            href="#" 
            className="navbar-link" 
            onClick={(e) => handleRedirectToHome(e, 'Doctors')}
          >
            Doctors
          </a>
          
          <a 
            href="#" 
            className="navbar-link" 
            onClick={(e) => handleRedirectToHome(e, 'Appointments')}
          >
            Appointments
          </a>
          
          <a 
            href="#" 
            className="navbar-link" 
            onClick={(e) => handleRedirectToHome(e, 'Profile')}
          >
            Profile
          </a>

          {/* Account Actions */}
          <div className="navbar-actions">
            <Link 
              to="/login" 
              className={`btn btn-outline ${isActive('/login')}`} 
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            
            <Link 
              to="/signup" 
              className={`btn btn-primary ${isActive('/signup')}`} 
              onClick={() => setIsOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
