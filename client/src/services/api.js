const API_URL = "http://localhost:5000";

export const fetchPlaces = async () => {
  const response = await fetch(`${API_URL}/places`);

  if (!response.ok) {
    throw new Error("Failed to fetch places");
  }

  return response.json();
};