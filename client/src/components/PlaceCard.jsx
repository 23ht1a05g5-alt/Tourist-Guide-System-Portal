import { useNavigate } from "react-router-dom";

function PlaceCard({ place }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate(`/booking/${place._id}`);
  };

  return (
    <div className="place-card">
      <img src={place.image} alt={place.name} />

      <h2>{place.name}</h2>
      <h3>{place.location}</h3>
      <p>{place.description}</p>

      <button onClick={handleBookNow}>
        Book Now
      </button>
    </div>
  );
}

export default PlaceCard;