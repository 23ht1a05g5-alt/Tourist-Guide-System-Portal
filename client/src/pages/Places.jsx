import { useEffect, useState } from "react";
import axios from "axios";
import PlaceCard from "../components/PlaceCard";
import "./Places.css";

function Places() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/api/places");

      setPlaces(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load places.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Places...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="loading">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="places-container">
      <h1>Tourist Places</h1>

      <div className="places-grid">
        {places.map((place) => (
          <PlaceCard key={place._id} place={place} />
        ))}
      </div>
    </div>
  );
}

export default Places;