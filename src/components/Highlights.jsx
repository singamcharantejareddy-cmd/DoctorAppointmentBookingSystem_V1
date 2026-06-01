import React, { useState } from 'react'

// Sample Doctor Data for Version 1
const SAMPLE_DOCTORS = [
  {
    id: 1,
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiologist',
    experience: '12 Years',
    rating: '4.9',
    availability: 'Available Today',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Dr. Marcus Chen',
    specialty: 'Pediatrician',
    experience: '8 Years',
    rating: '4.8',
    availability: 'Available Tomorrow',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Dr. Elena Rostova',
    specialty: 'Neurologist',
    experience: '15 Years',
    rating: '5.0',
    availability: 'Available Today',
    avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 4,
    name: 'Dr. Robert Kim',
    specialty: 'Dermatologist',
    experience: '10 Years',
    rating: '4.7',
    availability: 'Available Thursday',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 5,
    name: 'Dr. Aisha Rahman',
    specialty: 'General Physician',
    experience: '6 Years',
    rating: '4.8',
    availability: 'Available Today',
    avatar: 'https://images.unsplash.com/photo-1651008011209-6725804907c4?auto=format&fit=crop&w=400&q=80'
  }
]

/**
 * Highlights Component (Doctor Cards Listing + Booking Modal Dialog)
 */
function Highlights() {
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(false)

  // Handle Book Appointment Click
  const handleOpenBooking = (doctor) => {
    setSelectedDoctor(doctor)
    setIsModalOpen(true)
    setBookingSuccess(false)
  }

  // Handle Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedDoctor(null)
    setBookingDate('')
    setBookingTime('')
  }

  // Mock Submit Booking Form
  const handleSubmitBooking = (e) => {
    e.preventDefault()
    if (!bookingDate || !bookingTime) {
      alert('Please fill in all booking fields.')
      return
    }
    setBookingSuccess(true)
  }

  return (
    <section id="doctors-section" className="doctors-section">
      <div className="section-header">
        <span className="section-subtitle">Meet Our Specialists</span>
        <h2 className="section-title">Certified Medical Personnel</h2>
        <p className="section-desc">Choose from our panel of trusted and experienced healthcare professionals.</p>
      </div>

      <div className="doctors-grid">
        {SAMPLE_DOCTORS.map((doc) => (
          <div key={doc.id} className="doctor-card">
            <div className="doctor-image-container">
              <img src={doc.avatar} alt={doc.name} className="doctor-image" />
              <span className="availability-badge">{doc.availability}</span>
            </div>
            <div className="doctor-info">
              <span className="doctor-specialty">{doc.specialty}</span>
              <h3 className="doctor-name">{doc.name}</h3>
              <div className="doctor-stats">
                <span className="doctor-exp">💼 {doc.experience} Exp</span>
                <span className="doctor-rating">⭐ {doc.rating}</span>
              </div>
              <button className="btn btn-card" onClick={() => handleOpenBooking(doc)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Dialog Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseModal}>&times;</button>
            
            {!bookingSuccess ? (
              <form onSubmit={handleSubmitBooking} className="booking-form">
                <div className="modal-header">
                  <h3>Book an Appointment</h3>
                  <p>with {selectedDoctor?.name}</p>
                </div>
                
                <div className="form-group">
                  <label htmlFor="modal-doc-specialty">Specialty</label>
                  <input 
                    type="text" 
                    id="modal-doc-specialty" 
                    value={selectedDoctor?.specialty} 
                    disabled 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="modal-date">Preferred Date</label>
                  <input 
                    type="date" 
                    id="modal-date" 
                    required 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]} 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="modal-time">Preferred Time</label>
                  <select 
                    id="modal-time" 
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                  >
                    <option value="">Select Time Slot</option>
                    <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                    <option value="10:30 AM">10:30 AM - 11:30 AM</option>
                    <option value="01:00 PM">01:00 PM - 02:00 PM</option>
                    <option value="03:30 PM">03:30 PM - 04:30 PM</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary btn-block">Confirm Appointment</button>
              </form>
            ) : (
              <div className="booking-success-message">
                <div className="success-icon">✓</div>
                <h3>Appointment Requested!</h3>
                <p>
                  Your booking request with <strong>{selectedDoctor?.name}</strong> has been submitted.
                </p>
                <div className="success-details">
                  <p>📅 <strong>Date:</strong> {bookingDate}</p>
                  <p>⏰ <strong>Time Slot:</strong> {bookingTime}</p>
                </div>
                <p className="success-note">
                  Note: This is a prototype system. In Version 2, this will be saved to your dashboard.
                </p>
                <button className="btn btn-outline btn-block" onClick={handleCloseModal}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default Highlights
