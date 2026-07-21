

import { useParams, Link } from "react-router-dom";

import Tajmahal from "../assets/Tajmahal.jpg";
import Goa from "../assets/Goa.jpg";
import Kerala from "../assets/Kerala.jpg";
import Ooty from "../assets/Ooty.jpg";
import Hampi from "../assets/Hampi.jpg";
import Araku from "../assets/Araku.jpg";
import Mysore from "../assets/Mysore.jpg";
import Andaman from "../assets/Andaman.jpg";

function PlaceDetails() {
  const { id } = useParams();

  const places = [
    {
      id: 1,
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      description:
        "The Taj Mahal is one of the Seven Wonders of the World and a symbol of love.",
      image: Tajmahal,
      category: "Historical",
      price: "₹5,000",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 2,
      name: "Goa",
      location: "Goa",
      description:
        "Goa is famous for beaches, nightlife, churches and Portuguese culture.",
      image: Goa,
      category: "Beach",
      price: "₹8,000",
      rating: "⭐⭐⭐⭐",
    },
    {
      id: 3,
      name: "Kerala",
      location: "Kerala",
      description:
        "Kerala is known for backwaters, houseboats, greenery and Ayurvedic tourism.",
      image: Kerala,
      category: "Nature",
      price: "₹7,500",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 4,
      name: "Ooty",
      location: "Tamil Nadu",
      description:
        "Ooty is a beautiful hill station with tea gardens and cool climate.",
      image: Ooty,
      category: "Hill Station",
      price: "₹6,000",
      rating: "⭐⭐⭐⭐",
    },
    {
      id: 5,
      name: "Hampi",
      location: "Karnataka",
      description:
        "Hampi is famous for ancient temples and UNESCO World Heritage monuments.",
      image: Hampi,
      category: "Historical",
      price: "₹4,500",
      rating: "⭐⭐⭐⭐",
    },
    {
      id: 6,
      name: "Araku Valley",
      location: "Andhra Pradesh",
      description:
        "Araku Valley is known for coffee plantations, waterfalls and tribal culture.",
      image: Araku,
      category: "Nature",
      price: "₹4,000",
      rating: "⭐⭐⭐⭐",
    },
    {
      id: 7,
      name: "Mysore Palace",
      location: "Karnataka",
      description:
        "Mysore Palace is one of India's most magnificent royal palaces.",
      image: Mysore,
      category: "Historical",
      price: "₹5,500",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 8,
      name: "Andaman Islands",
      location: "Andaman & Nicobar Islands",
      description:
        "The Andaman Islands are known for crystal-clear water, beaches and scuba diving.",
      image: Andaman,
      category: "Island",
      price: "₹15,000",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  const place = places.find((p) => p.id === Number(id));

  if (!place) {
    return <h2 style={{ textAlign: "center" }}>Place Not Found</h2>;
  }

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <img
        src={place.image}
        alt={place.name}
        style={{
          width: "100%",
          height: "450px",
          objectFit: "cover",
          borderRadius: "12px",
        }}
      />

      <h1>{place.name}</h1>

      <h3>{place.location}</h3>

      <p>{place.description}</p>

      <h3>Category : {place.category}</h3>

      <h3>Price : {place.price}</h3>

      <h3>{place.rating}</h3>

      <br />

      <Link to={`/booking/${place.id}`}>
        <button
          style={{
            padding: "12px 25px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Book Now
        </button>
      </Link>

      <Link to="/places">
        <button
          style={{
            padding: "12px 25px",
            background: "#555",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </Link>
    </div>
  );
}

export default PlaceDetails;