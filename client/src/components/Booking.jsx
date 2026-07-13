import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    place: "Goa",
    date: "",
    travelers: 1,
    hotel: "Budget",
    transport: "Bus",
  });

  const prices = {
    Goa: 5000,
    Kerala: 6000,
    "Taj Mahal": 4000,
    Ooty: 5500,
    Hampi: 4500,
    "Araku Valley": 3500,
  };

  const totalPrice =
    prices[booking.place] * Number(booking.travelers);

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `🎉 Booking Confirmed!\n\nDestination: ${booking.place}\nTotal Amount: ₹${totalPrice}`
    );

    setBooking({
      name: "",
      email: "",
      phone: "",
      place: "Goa",
      date: "",
      travelers: 1,
      hotel: "Budget",
      transport: "Bus",
    });
  };

  return (
    <div className="booking-container">

      <div className="booking-card">

        <h1>🌍 Tourist Guide Portal</h1>

        <h2>Book Your Dream Trip</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Tourist Name"
            value={booking.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={booking.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={booking.phone}
            onChange={handleChange}
            required
          />

          <select
            name="place"
            value={booking.place}
            onChange={handleChange}
          >
            <option>Goa</option>
            <option>Kerala</option>
            <option>Taj Mahal</option>
            <option>Ooty</option>
            <option>Hampi</option>
            <option>Araku Valley</option>
          </select>

          <input
            type="date"
            name="date"
            value={booking.date}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="travelers"
            min="1"
            value={booking.travelers}
            onChange={handleChange}
          />

          <select
            name="hotel"
            value={booking.hotel}
            onChange={handleChange}
          >
            <option>Budget</option>
            <option>Standard</option>
            <option>Luxury</option>
          </select>

          <select
            name="transport"
            value={booking.transport}
            onChange={handleChange}
          >
            <option>Bus</option>
            <option>Train</option>
            <option>Flight</option>
          </select>

          <div className="price-box">
            <h3>Total Price</h3>
            <h2>₹ {totalPrice}</h2>
          </div>

          <div className="buttons">

            <button type="submit">
              Confirm Booking
            </button>

            <button
              type="reset"
              className="reset-btn"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Booking;