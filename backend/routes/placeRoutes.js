const express = require("express");

const router = express.Router();

const Place = require("../models/Place");


// GET ALL PLACES
router.get("/", async (req, res) => {
  try {
    const places = await Place.find();

    res.status(200).json(places);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch tourist places",
      error: error.message,
    });

  }
});


// SEARCH PLACES
router.get("/search", async (req, res) => {

  try {

    const { q } = req.query;

    const places = await Place.find({

      $or: [

        {
          name: {
            $regex: q,
            $options: "i",
          },
        },

        {
          location: {
            $regex: q,
            $options: "i",
          },
        },

        {
          category: {
            $regex: q,
            $options: "i",
          },
        },

      ],

    });

    res.status(200).json(places);

  } catch (error) {

    res.status(500).json({
      message: "Search failed",
      error: error.message,
    });

  }

});


// ADD PLACE
router.post("/", async (req, res) => {

  try {

    const newPlace = new Place(req.body);

    const savedPlace = await newPlace.save();

    res.status(201).json(savedPlace);

  } catch (error) {

    res.status(500).json({
      message: "Failed to add tourist place",
      error: error.message,
    });

  }

});


// UPDATE PLACE
router.put("/:id", async (req, res) => {

  try {

    const updatedPlace =
      await Place.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedPlace) {

      return res.status(404).json({
        message: "Tourist place not found",
      });

    }

    res.status(200).json(updatedPlace);

  } catch (error) {

    res.status(500).json({
      message: "Failed to update tourist place",
      error: error.message,
    });

  }

});


// DELETE PLACE
router.delete("/:id", async (req, res) => {

  try {

    const deletedPlace =
      await Place.findByIdAndDelete(
        req.params.id
      );

    if (!deletedPlace) {

      return res.status(404).json({
        message: "Tourist place not found",
      });

    }

    res.status(200).json({
      message: "Tourist place deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to delete tourist place",
      error: error.message,
    });

  }

});


module.exports = router;