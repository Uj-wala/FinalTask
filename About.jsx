
import React from 'react';
import AboutImg from "../assets/About.jpg";
import './About.css';

export default function About() {
  return (
    <div
      className="about-bg"
      style={{ backgroundImage: `url(${AboutImg})` }}
    >
      <div className="about-overlay">
        <h1>About StayWarm</h1>
        <p>
          We provide luxury rooms with comfort, elegance, and the best services. Make your stay peaceful and warm with us.We Prioritize your safety as well as your comfort in you stay with us. 
        </p>
      </div>
    </div>
  );
}
