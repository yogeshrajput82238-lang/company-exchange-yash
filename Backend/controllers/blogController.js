const db = require("../config/db");

// Get all blogs
exports.getBlogs = (req, res) => {
  db.query("SELECT * FROM blogs", (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json(results);
  });
};

// Get single blog
exports.getBlogById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM blogs WHERE id=?", [id], (err, results) => {
    if (err) return res.status(500).json({ message: err });
    if (results.length === 0) return res.status(404).json({ message: "Blog not found" });
    res.json(results[0]);
  });
};

// Create blog
exports.createBlog = (req, res) => {
  const { title, content, author } = req.body;
  db.query(
    "INSERT INTO blogs (title, content, author) VALUES (?, ?, ?)",
    [title, content, author],
    (err, result) => {
      if (err) return res.status(500).json({ message: err });
      res.status(201).json({ id: result.insertId, title, content, author });
    }
  );
};

// Update blog
exports.updateBlog = (req, res) => {
  const { id } = req.params;
  const { title, content, author } = req.body;
  db.query(
    "UPDATE blogs SET title=?, content=?, author=? WHERE id=?",
    [title, content, author, id],
    (err) => {
      if (err) return res.status(500).json({ message: err });
      res.json({ message: "Blog updated successfully" });
    }
  );
};

// Delete blog
exports.deleteBlog = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM blogs WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: "Blog deleted successfully" });
  });
};
