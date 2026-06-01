import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Signup Page Component
 * Handles user registration with detailed client-side validations.
 */
function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  // Validation function
  const validateForm = () => {
    const tempErrors = {}
    
    // Name check
    if (!name.trim()) {
      tempErrors.name = 'Full name is required.'
    }
    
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
      tempErrors.password = 'Password must be at least 6 characters.'
    }
    
    // Confirm Password check
    if (!confirmPassword) {
      tempErrors.confirmPassword = 'Confirm password is required.'
    } else if (confirmPassword !== password) {
      tempErrors.confirmPassword = 'Passwords do not match.'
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
      // Mock successful registration
      setSuccessMessage('Registration successful! You can now log in.')
      // Clear inputs
      setName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setErrors({})
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Register as a patient to book medical care</p>
        </div>

        {/* Success message banner */}
        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Name input field */}
          <div className="form-group">
            <label htmlFor="signup-name">Full Name</label>
            <input 
              type="text" 
              id="signup-name" 
              placeholder="e.g. Jane Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          {/* Email input field */}
          <div className="form-group">
            <label htmlFor="signup-email">Email Address</label>
            <input 
              type="email" 
              id="signup-email" 
              placeholder="e.g. janesmith@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Password input field */}
          <div className="form-group">
            <label htmlFor="signup-password">Password</label>
            <input 
              type="password" 
              id="signup-password" 
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          {/* Confirm Password input field */}
          <div className="form-group">
            <label htmlFor="signup-confirm-password">Confirm Password</label>
            <input 
              type="password" 
              id="signup-confirm-password" 
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={errors.confirmPassword ? 'input-error' : ''}
            />
            {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Register
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
