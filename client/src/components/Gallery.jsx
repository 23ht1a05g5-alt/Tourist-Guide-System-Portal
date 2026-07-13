import "./Gallery.css";

import Tajmahal from "../assets/Tajmahal.jpg";
import Goa from "../assets/Goa.jpg";
import Kerala from "../assets/Kerala.jpg";
import Ooty from "../assets/Ooty.jpg";
import Hampi from "../assets/Hampi.jpg";
import Araku from "../assets/Araku.jpg";
import Mysore from "../assets/Mysore.jpg";
import Andaman from "../assets/Andaman.jpg";

function Gallery() {
  const gallery = [
    {
      id: 1,
      name: "Taj Mahal",
      image: Tajmahal,
    },
    {
      id: 2,
      name: "Goa",
      image: Goa,
    },
    {
      id: 3,
      name: "Kerala",
      image: Kerala,
    },
    {
      id: 4,
      name: "Ooty",
      image: Ooty,
    },
    {
      id: 5,
      name: "Hampi",
      image: Hampi,
    },
    {
      id: 6,
      name: "Araku Valley",
      image: Araku,
    },
    {
      id: 7,
      name: "Mysore Palace",
      image: Mysore,
    },
    {
      id: 8,
      name: "Andaman Islands",
      image: Andaman,
    },
  ];

  return (
    <div className="gallery-container">

      <h1>Tourist Places Gallery</h1>

      <div className="gallery-grid">

        {gallery.map((place) => (
          <div className="gallery-card" key={place.id}>

            <img src={place.image} alt={place.name} />

            <h3>{place.name}</h3>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Gallery;