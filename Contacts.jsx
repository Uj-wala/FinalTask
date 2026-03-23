import "./Contacts.css";

function Contacts() {
  return (
    <div
      className="contact-bg"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b')",
      }}
    >
      <div className="contact-overlay">
        <h1>Contact Us 📩</h1>

        <div className="contact-info">
          <p>📍 Bengaluru, India</p>
          <p>📞 +91 75698386900</p>
          <p>📧 staywarm@gmail.com</p>
        </div>

        <div className="form">
          <input type="text" placeholder="Enter Your Name" />
          <input type="email" placeholder="Enter Your Email" />
          <textarea placeholder="Enter Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </div>
    </div>
  );
}

export default Contacts;