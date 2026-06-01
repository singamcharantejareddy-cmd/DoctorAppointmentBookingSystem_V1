import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Login Page Component
 * Handles basic email and password validation with state.
 */
function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  // Validation function
  const validateForm = () => {
    const tempErrors = {}
    
    // Email check
    if (!email) {
      tempErrors.email = 'Email address is required.'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Email address is invalid.'
    }
    
    // Password check
    if (!password) {
      tempErrors.password = 'Password is required.'
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long.'
    }
    
    setErrors(tempErrors)
    // Return true if no errors exist
    return Object.keys(tempErrors).length === 0
  }

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccessMessage('')
    
    if (validateForm()) {
      // Mock successful login
      setSuccessMessage('Successfully logged in! Redirecting...')
      // Clear inputs
      setEmail('')
      setPassword('')
      setErrors({})
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login to schedule and manage appointments</p>
        </div>

        {/* Success message banner */}
        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Email input field */}
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input 
              type="email" 
              id="login-email" 
              placeholder="e.g. janesmith@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Password input field */}
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input 
              type="password" 
              id="login-password" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
