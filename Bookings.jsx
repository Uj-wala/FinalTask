import React, { useState } from "react";
import "./Booking.css";

const Booking = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    guests: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="booking-container">
      <h1>Book Your Stay 🏨</h1>

      <form className="booking-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="guests"
          placeholder="Guests"
          onChange={handleChange}
          required
        />

        <button type="submit">Confirm Booking</button>
      </form>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>✅ Booking Confirmed!</h2>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Guests:</strong> {formData.guests}</p>

            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;