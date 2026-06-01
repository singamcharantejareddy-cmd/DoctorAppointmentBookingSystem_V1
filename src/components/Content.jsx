import React from 'react'

/**
 * Content Component (Hero Section)
 */
function Content() {
  const scrollToDoctors = () => {
    const section = document.getElementById('doctors-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="hero-section">
      <div className="hero-content">
        <span className="hero-tagline">✨ Smarter Healthcare Booking</span>
        <h1 className="hero-title">
          Your Health, Our Priority <br />
          <span className="text-highlight">Book Appointments Online</span>
        </h1>
        <p className="hero-desc">
          Connect with certified medical specialists instantly. Secure, reliable, and convenient healthcare booking at your fingertips.
        </p>
        <button className="btn btn-hero" onClick={scrollToDoctors}>
          Book Appointment
        </button>
      </div>
      <div className="hero-image-wrapper">
        <div className="hero-blob"></div>
        <img 
          src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" 
          alt="Healthcare professionals smiling" 
          className="hero-image"
        />
      </div>
    </header>
  )
}

export default Content
