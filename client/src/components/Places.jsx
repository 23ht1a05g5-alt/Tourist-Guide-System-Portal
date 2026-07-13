import "./Places.css";

import Tajmahal from "../assets/Tajmahal.jpg";
import Goa from "../assets/Goa.jpg";
import Kerala from "../assets/Kerala.jpg";
import Ooty from "../assets/Ooty.jpg";
import Hampi from "../assets/Hampi.jpg";
import Araku from "../assets/Araku.jpg";
import Mysore from "../assets/Mysore.jpg";
import Andaman from "../assets/Andaman.jpg";

function Places() {
  const places = [
    {
      id: 1,
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      description: "The Taj Mahal is one of the Seven Wonders of the World.",
      image: Tajmahal,
    },
    {
      id: 2,
      name: "Goa",
      location: "Goa",
      description: "Goa is famous for beaches, nightlife and Portuguese culture.",
      image: Goa,
    },
    {
      id: 3,
      name: "Kerala",
      location: "Kerala",
      description: "Kerala is known for backwaters, houseboats and greenery.",
      image: Kerala,
    },
    {
      id: 4,
      name: "Ooty",
      location: "Tamil Nadu",
      description: "Ooty is a beautiful hill station with tea gardens.",
      image: Ooty,
    },
    {
      id: 5,
      name: "Hampi",
      location: "Karnataka",
      description: "Hampi is famous for ancient temples and historical monuments.",
      image: Hampi,
    },
    {
      id: 6,
      name: "Araku Valley",
      location: "Andhra Pradesh",
      description: "Araku Valley is famous for coffee plantations and waterfalls.",
      image: Araku,
    },
    {
      id: 7,
      name: "Mysore Palace",
      location: "Mysore, Karnataka",
      description: "Mysore Palace is one of India's most magnificent royal palaces.",
      image: Mysore,
    },
    {
      id: 8,
      name: "Andaman Islands",
      location: "Andaman & Nicobar Islands",
      description: "The Andaman Islands are known for crystal-clear blue waters and white sandy beaches.",
      image: Andaman,
    },
  ];

  return (
    <div className="places-container">
      <h1>Popular Tourist Places</h1>

      <div className="places-grid">
        {places.map((place) => (
          <div className="place-card" key={place.id}>
            <img src={place.image} alt={place.name} />

            <h2>{place.name}</h2>

            <h4>{place.location}</h4>

            <p>{place.description}</p>

            <button>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Places;