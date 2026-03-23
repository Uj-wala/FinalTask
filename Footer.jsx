import React from 'react';
import './Footer.css';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <h3>🏨 StayWarm</h3>
          <p>Your perfect stay partner.</p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>📍 Bangalore, India</p>
          <p>📞 +91 7560875710</p>
          <p>📧 staywarm@gmail.com</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <p>Home</p>
          <p>Rooms</p>
          <p>Bookings</p>
          <p>Contact</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 StayEase. All rights reserved.</p>
      </div>
    </footer>
  )
}
