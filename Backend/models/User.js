const db = require("../config/db");
const bcrypt = require("bcryptjs");

const User = function (user) {
  this.name = user.name;
  this.email = user.email;
  this.password = user.password;
};

// Create table if not exists
db.query(
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  (err) => {
    if (err) console.log(err);
  }
);

module.exports = User;
