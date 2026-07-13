import { useState } from "react";
import "./Contact.css";

function Contact() {

  const [contact, setContact] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setContact({
      ...contact,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("✅ Message Sent Successfully!");

    setContact({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-container">

      <div className="contact-left">

        <h1>Contact Us</h1>

        <p>
          We are here to help you plan your perfect trip.
        </p>

        <h3>📍 Address</h3>

        <p>Tourist Guide Portal</p>

        <p>Hyderabad, Telangana</p>

        <h3>📞 Phone</h3>

        <p>+91 9876543210</p>

        <h3>📧 Email</h3>

        <p>touristguide@gmail.com</p>

      </div>

      <div className="contact-right">

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={contact.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={contact.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={contact.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Enter your message..."
            value={contact.message}
            onChange={handleChange}
            rows="6"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;