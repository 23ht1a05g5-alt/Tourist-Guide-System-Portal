import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

import express from "express";
import placeRoutes from "./routes/placeRoutes.js";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(logger);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Tourist Guide System Portal Backend",
  });
});

app.use("/api/places", placeRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});