const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema({
  title: String,
  location: String,
  tag: String,
  ratings: Number,
  numberOfReviews: Number,
  price: Number,
  city: String,
  category: String,
  img: String,
  slideImg: String
});

module.exports = mongoose.model("Hotel", hotelSchema);
