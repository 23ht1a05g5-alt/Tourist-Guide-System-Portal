import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [touristName, setTouristName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("Goa");
  const [date, setDate] = useState("");
  const [persons, setPersons] = useState(1);
  const [budget, setBudget] = useState("Budget");
  const [transport, setTransport] = useState("Bus");

  const prices = {
    Goa: 5000,
    Kerala: 7000,
    Hampi: 4500,
    Ooty: 6000,
    Mysore: 5500,
    "Araku Valley": 5000,
    "Andaman Islands": 15000,
    "Taj Mahal": 8000,
  };

  const totalPrice = prices[destination] * persons;

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Booking Successful!");

    setTouristName("");
    setEmail("");
    setPhone("");
    setDestination("Goa");
    setDate("");
    setPersons(1);
    setBudget("Budget");
    setTransport("Bus");
  };

  return (
    <div className="booking-container">
      <div className="booking-card">

        <h1>🌍 Tourist Guide Portal</h1>

        <h2>Book Your Dream Trip</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Tourist Name"
            value={touristName}
            onChange={(e) => setTouristName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option>Goa</option>
            <option>Kerala</option>
            <option>Hampi</option>
            <option>Ooty</option>
            <option>Mysore</option>
            <option>Araku Valley</option>
            <option>Andaman Islands</option>
            <option>Taj Mahal</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <input
            type="number"
            min="1"
            value={persons}
            onChange={(e) => setPersons(Number(e.target.value))}
          />

          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option>Budget</option>
            <option>Standard</option>
            <option>Luxury</option>
          </select>

          <select
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
          >
            <option>Bus</option>
            <option>Train</option>
            <option>Flight</option>
          </select>

          <div className="price-box">
            <h3>Total Price</h3>
            <h2>₹ {totalPrice}</h2>
          </div>

          <button type="submit">
            Confirm Booking
          </button>

        </form>

      </div>
    </div>
  );
}

export default Booking;