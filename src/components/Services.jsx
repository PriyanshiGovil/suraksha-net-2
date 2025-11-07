import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import featuresData from '../data/featuresData.js'
import FeatureCard from './Features/FeatureCard.jsx'
import bgVideo from '../assets/bgvideo.mp4'

const Services = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="services section-padding">
      <div className="services-video-background">
        <video autoPlay loop muted playsInline>
          <source src={bgVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="container">
        <div className={`section-header ${isVisible ? 'fade-in' : ''}`}>
          <h2 className="section-title">Our Security Services</h2>
          <p className="section-subtitle">
            Comprehensive cybersecurity solutions to protect your digital assets
          </p>
        </div>
        
        <div className={`services-grid ${isVisible ? 'slide-up' : ''}`}>
          {featuresData.map(feature => {
            // Check if it's an external link (like UpSkill)
            if (feature.isExternal && feature.externalLink) {
              return (
                <a
                  key={feature.id}
                  href={feature.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-link"
                >
                  <FeatureCard feature={feature} />
                </a>
              )
            }
            
            // Internal route for other features (using numeric ID)
            return (
              <Link 
                key={feature.id} 
                to={`/feature/${feature.id}`}
                className="service-link"
              >
                <FeatureCard feature={feature} />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Services;
