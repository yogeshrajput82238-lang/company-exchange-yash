const express = require("express");
const router = express.Router();
const Hotel = require("../models/Hotel");

// POST - Add hotel
router.post("/", async (req, res) => {
  try {
    const newHotel = new Hotel(req.body);
    const savedHotel = await newHotel.save();
    res.status(201).json(savedHotel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Fetch all hotels
router.get("/", async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
