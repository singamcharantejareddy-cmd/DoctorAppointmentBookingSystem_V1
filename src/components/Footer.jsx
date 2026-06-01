import React from 'react'

/**
 * Footer Component
 */
function Footer() {
  const scrollToDoctors = () => {
    const section = document.getElementById('doctors-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="logo-icon">🩺</span>
          <span className="logo-text">Med<span className="logo-highlight">Book</span></span>
          <p className="footer-tagline">
            Connecting patients with trustworthy medical professionals easily and securely.
          </p>
        </div>
        <div className="footer-links-group">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/" onClick={(e) => { e.preventDefault(); scrollToDoctors(); }}>Doctors</a></li>
            <li><a href="/" onClick={(e) => { e.preventDefault(); scrollToDoctors(); }}>Specialties</a></li>
            <li><a href="/" onClick={(e) => { e.preventDefault(); alert("Services module coming soon!"); }}>Services</a></li>
          </ul>
        </div>
        <div className="footer-links-group">
          <h4>Support</h4>
          <ul className="footer-links">
            <li><a href="/" onClick={(e) => { e.preventDefault(); alert("Contact support at support@medbook.com"); }}>Contact Us</a></li>
            <li><a href="/" onClick={(e) => { e.preventDefault(); alert("FAQs module coming soon!"); }}>FAQs</a></li>
            <li><a href="/" onClick={(e) => { e.preventDefault(); alert("Privacy Policy details."); }}>Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MedBook System. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
