import React from 'react'
import Content from './Content.jsx'
import Highlights from './Highlights.jsx'
import Footer from './Footer.jsx'

/**
 * Home Page Component assembling the sub-sections.
 */
function Home() {
  return (
    <div className="home-container">
      <Content />
      <Highlights />
      <Footer />
    </div>
  )
}

export default Home
