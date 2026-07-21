import mongoose from "mongoose";

const placeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Place name is required"],
      unique: true,
      trim: true,
      minlength: [3, "Place name must be at least 3 characters"],
      maxlength: [50, "Place name cannot exceed 50 characters"],
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      minlength: [3, "Location must be at least 3 characters"],
      maxlength: [50, "Location cannot exceed 50 characters"],
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [100, "Price must be at least ₹100"],
      max: [100000, "Price cannot exceed ₹100000"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [10, "Description must be at least 10 characters"],
      maxlength: [500, "Description cannot exceed 500 characters"],
    },

    image: {
      type: String,
      required: [true, "Image URL is required"],
    },

    category: {
      type: String,
      enum: {
        values: ["Hill Station", "Beach", "Historical", "Adventure"],
        message: "Category must be Hill Station, Beach, Historical, or Adventure",
      },
      default: "Historical",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Place = mongoose.model("Place", placeSchema);

export default Place;