import "./PlaceDetails.css";
import { useNavigate } from "react-router-dom";

function PlaceDetails() {
  const navigate = useNavigate();

  return (
    <div className="details-container">

      {/* Back Button */}
      <button
        className="back-btn"
        onClick={() => navigate("/places")}
      >
        ← Back
      </button>

      {/* Heading */}
      <h1>Taj Mahal</h1>

      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200"
        alt="Taj Mahal"
        className="details-image"
      />

      {/* Details */}
      <div className="details-box">

        <h2>About Taj Mahal</h2>

        <p>
          The Taj Mahal is one of the Seven Wonders of the World.
          It was built by Emperor Shah Jahan in memory of his wife
          Mumtaz Mahal. It is one of the most visited tourist places
          in India.
        </p>

        <h3>📍 Location</h3>
        <p>Agra, Uttar Pradesh</p>

        <h3>⭐ Rating</h3>
        <p>4.9 / 5</p>

        <h3>📅 Best Time to Visit</h3>
        <p>October to March</p>

        <h3>⏰ Timings</h3>
        <p>6:00 AM – 6:30 PM</p>

        <h3>🎫 Entry Fee</h3>
        <p>₹50 (Indian Citizens)</p>

        <h3>🏨 Nearby Hotels</h3>

        <ul>
          <li>ITC Mughal</li>
          <li>Hotel Taj View</li>
          <li>Radisson Agra</li>
        </ul>

        <h3>🍽 Famous Food</h3>

        <ul>
          <li>Petha</li>
          <li>Mughlai Cuisine</li>
        </ul>

        {/* Book Now Button */}
        <button
          className="book-btn"
          onClick={() => navigate("/booking")}
        >
          Book Now
        </button>

      </div>

    </div>
  );
}

export default PlaceDetails;