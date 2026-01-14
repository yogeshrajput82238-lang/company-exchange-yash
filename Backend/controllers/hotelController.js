const db = require("../config/db");

// Get all hotels
exports.getHotels = (req, res) => {
  db.query("SELECT * FROM hotels", (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json(results);
  });
};

// Get single hotel
exports.getHotelById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM hotels WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: err });
    if (results.length === 0) return res.status(404).json({ message: "Hotel not found" });
    res.json(results[0]);
  });
};

// Add hotel
exports.createHotel = (req, res) => {
  const { name, location, price, image } = req.body;
  db.query(
    "INSERT INTO hotels (name, location, price, image) VALUES (?, ?, ?, ?)",
    [name, location, price, image],
    (err, result) => {
      if (err) return res.status(500).json({ message: err });
      res.status(201).json({ id: result.insertId, name, location, price, image });
    }
  );
};

// Update hotel
exports.updateHotel = (req, res) => {
  const { id } = req.params;
  const { name, location, price, image } = req.body;
  db.query(
    "UPDATE hotels SET name=?, location=?, price=?, image=? WHERE id=?",
    [name, location, price, image, id],
    (err) => {
      if (err) return res.status(500).json({ message: err });
      res.json({ message: "Hotel updated successfully" });
    }
  );
};

// Delete hotel
exports.deleteHotel = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM hotels WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: "Hotel deleted successfully" });
  });
};
