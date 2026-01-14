const db = require("../config/db");

const hotels = [
  {
    name: "The Oberoi",
    location: "Delhi",
    price: 7500,
    image: "https://picsum.photos/200/300",
  },
  {
    name: "Taj Palace",
    location: "Mumbai",
    price: 8500,
    image: "https://picsum.photos/200/301",
  },
];

hotels.forEach((hotel) => {
  db.query(
    "INSERT INTO hotels (name, location, price, image) VALUES (?, ?, ?, ?)",
    [hotel.name, hotel.location, hotel.price, hotel.image],
    (err) => {
      if (err) console.log(err);
    }
  );
});

console.log("✅ Hotels seeded successfully!");
