import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Places.css";

function Places() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [visible, setVisible] = useState(4);

  // Fetch data from API (public/places.json)
  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setLoading(true);

        const response = await fetch("/places.json");

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        setPlaces(data);
      } catch (err) {
        setError("Failed to load tourist places.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  // Loading
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h1>Loading Tourist Places...</h1>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h1>{error}</h1>
      </div>
    );
  }

  // Search + Filter
  let filteredPlaces = places.filter((place) => {
    return (
      place.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || place.category === category)
    );
  });

  // Sort
  if (sort === "priceLow") {
    filteredPlaces.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceHigh") {
    filteredPlaces.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    filteredPlaces.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  // Favorite Function
  const addFavorite = (place) => {
    let favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(
      (item) => item.id === place.id
    );

    if (!exists) {
      favorites.push(place);

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      alert("Added to Favorites ❤️");
    } else {
      alert("Already Added");
    }
  };

  return (
    <div className="places-container">

      <h1 className="places-title">
        Popular Tourist Places
      </h1>

      <div className="controls">

        <input
          type="text"
          placeholder="Search Place..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option>All</option>
          <option>Historical</option>
          <option>Beach</option>
          <option>Nature</option>
          <option>Hill Station</option>
          <option>Island</option>
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">Sort By</option>
          <option value="priceLow">
            Price Low → High
          </option>
          <option value="priceHigh">
            Price High → Low
          </option>
          <option value="name">
            Name A-Z
          </option>
        </select>

        <button
          onClick={() => window.location.reload()}
        >
          Refresh
        </button>

      </div>

      <div className="places-grid">
                {filteredPlaces.slice(0, visible).map((place) => (
          <div className="place-card" key={place.id}>
            <img
              src={place.image}
              alt={place.name}
              className="place-image"
            />

            <h2>{place.name}</h2>

            <h4>{place.location}</h4>

            <p>{place.description}</p>

            <h3>Category: {place.category}</h3>

            <h3>Price: ₹ {place.price}</h3>

            <h3>{place.rating}</h3>

            <p>{place.days}</p>

            <div className="button-group">

              <button
                className="details-btn"
                onClick={() => addFavorite(place)}
              >
                ❤️ Favorite
              </button>

              <Link to={`/details/${place.id}`}>
                <button className="details-btn">
                  View Details
                </button>
              </Link>

              <Link to={`/booking/${place.id}`}>
                <button className="book-btn">
                  Book Now
                </button>
              </Link>

            </div>
          </div>
        ))}
      </div>

      {filteredPlaces.length === 0 && (
        <h2
          style={{
            textAlign: "center",
            marginTop: "40px",
            color: "red",
          }}
        >
          No Tourist Places Found
        </h2>
      )}

      {visible < filteredPlaces.length && (
        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            marginBottom: "30px",
          }}
        >
          <button
            className="load-btn"
            onClick={() => setVisible(visible + 4)}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}

export default Places;