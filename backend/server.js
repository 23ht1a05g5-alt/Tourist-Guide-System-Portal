import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import placeRoutes from "./routes/placeRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

app.use("/api/places", placeRoutes);

app.get("/", (req, res) => {
  res.send("Tourist Guide Backend is Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});