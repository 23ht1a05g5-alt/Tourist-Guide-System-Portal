import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(data);
  }, []);

  return (
    <div className="places-container">
      <h1 style={{ textAlign: "center" }}>❤️ Favorite Places</h1>

      {favorites.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>
          No Favorite Places
        </h2>
      ) : (
        <div className="places-grid">
          {favorites.map((place) => (
            <div className="place-card" key={place.id}>
              <img
                src={place.image}
                alt={place.name}
                className="place-image"
              />

              <h2>{place.name}</h2>

              <h4>{place.location}</h4>

              <p>{place.description}</p>

              <Link to={`/details/${place.id}`}>
                <button className="details-btn">
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;