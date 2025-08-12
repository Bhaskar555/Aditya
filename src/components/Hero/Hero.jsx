import React from 'react'
import dark_arrow from '../../assets/dark-arrow.png' 
import './Hero.css'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className='hero-text'>
            <h1>We Ensure better education for better world</h1>
            <p>Our cutting edge circulum is designed to empower students with knowledge,skills and experiences to excel in the dynamic world of education</p>
             <button className='btn'>Explore more<img src={dark_arrow} /></button>
        </div>

    </div>
  )
}

export default Hero
