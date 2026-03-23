import React from 'react'
import main1Img from "../assets/main1.jpg";
import "./Home.css";

export default function Home() {
  return (
    <>
      <div className="hero" style={{ backgroundImage: `url(${main1Img})` }}>
        {/* Optional overlay or content */}
        <div className="hero-content">
          <h1>Find Your Perfect Stay 🏨</h1>
          <p>Luxury rooms at best prices</p>
          <button onClick={() => window.location.href = "/rooms"}>Explore Rooms</button>
        </div>
      </div>

       <div className="home-section">
        <h2>Welcome to StayEase\\</h2>

        <div className="home-grid">
          <div>
            <h3>🏨 Luxury Rooms</h3>
            <p>
              Experience premium comfort with modern interiors and
              world-class facilities.
            </p>
          </div>

          <div>
            <h3>🍽️ Fine Dining</h3>
            <p>
              Enjoy delicious meals prepared by top chefs with fresh ingredients.
            </p>
          </div>

          <div>
            <h3>📍 Prime Location</h3>
            <p>
              Located in the heart of the city with easy access to everything.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
