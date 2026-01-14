const db = require("../config/db");

// Get all bookings (admin use)
exports.getBookings = (req, res) => {
  db.query("SELECT * FROM bookings", (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json(results);
  });
};

// Get user bookings
exports.getUserBookings = (req, res) => {
  const userId = req.userId;
  db.query("SELECT * FROM bookings WHERE user_id=?", [userId], (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json(results);
  });
};

// Create booking
exports.createBooking = (req, res) => {
  const userId = req.userId;
  const { hotel_id, check_in, check_out, guests } = req.body;

  db.query(
    "INSERT INTO bookings (user_id, hotel_id, check_in, check_out, guests) VALUES (?, ?, ?, ?, ?)",
    [userId, hotel_id, check_in, check_out, guests],
    (err, result) => {
      if (err) return res.status(500).json({ message: err });
      res.status(201).json({ id: result.insertId, userId, hotel_id, check_in, check_out, guests });
    }
  );
};

// Update booking status
exports.updateBooking = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  db.query("UPDATE bookings SET status=? WHERE id=?", [status, id], (err) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: "Booking updated successfully" });
  });
};

// Delete booking
exports.deleteBooking = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM bookings WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: "Booking deleted successfully" });
  });
};
