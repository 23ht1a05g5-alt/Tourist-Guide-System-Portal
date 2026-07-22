import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getPlaces = () => {
  return API.get("/places");
};

export const addPlace = (placeData) => {
  return API.post("/places", placeData);
};

export const deletePlace = (id) => {
  return API.delete(`/places/${id}`);
};

export default API;