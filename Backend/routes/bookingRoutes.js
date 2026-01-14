const express = require("express");
const router = express.Router();
const {
  getBookings,
  getUserBookings,
  createBooking,
  updateBooking,
  deleteBooking,
} = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");

// User
router.get("/my", protect, getUserBookings);
router.post("/", protect, createBooking);

// Admin
router.get("/", getBookings);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

module.exports = router;
