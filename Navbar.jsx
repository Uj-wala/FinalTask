// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       {/* <h2>React Menu</h2> */}

//       <ul>
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/About">About</Link></li>
//         <li><Link to="/Services">Services</Link></li>
//         <li><Link to="/Contacts">Contacts</Link></li>
//         <li><Link to="/Profile">Profiles</Link></li>
//         <li><Link to="/Settings">Settings</Link></li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;


// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Navbar() {
//   return (
//      <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#8B0000" }}>
//       <Link to="/" style={{ color: "#fff" }}>Home</Link>
//       <Link to="/about" style={{ color: "#fff" }}>About</Link>
//       <Link to="/menu" style={{ color: "#fff" }}>Menu</Link>
//       <Link to="/contact" style={{ color: "#fff" }}>Contact</Link>
//       <Link to="/orders" style={{ color: "#fff" }}>Orders</Link>
//     </nav>
//   )
// }



import React from 'react'
import { Link } from 'react-router-dom';
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🏨 Stay Warm</h2>

      <div className="menu">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Rooms">Rooms</Link>
        <Link to="/Bookings">Bookings</Link>
        <Link to="/Contacts">Contacts</Link>
      </div>
    </nav>
  )
}
