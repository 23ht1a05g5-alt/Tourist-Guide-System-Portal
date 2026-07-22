const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "Tourist Place",
    },
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Place",
  placeSchema
);