require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const placeRoutes = require("./routes/placeRoutes");

const app = express();

app.use(cors());

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
  });

app.get("/", (req, res) => {
  res.json({
    message: "Tourist Guide Backend API is Running",
  });
});

app.use("/api/places", placeRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});