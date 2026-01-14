"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function HotelManager() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    tag: "",
    ratings: "",
    numberOfReviews: "",
    price: "",
    city: "",
    category: "",
    img: "",
    slideImg: "",
  });

  const [hotels, setHotels] = useState([]);
  const [editId, setEditId] = useState(null);

  // ✅ Fetch hotels from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/hotels").then((res) => {
      setHotels(res.data);
    });
  }, []);

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      slideImg: formData.slideImg.split(",").map((url) => url.trim()), // convert to array
    };

    if (editId) {
      // update hotel
      await axios.put(`http://localhost:5000/api/hotels/${editId}`, payload);
    } else {
      // add new hotel
      await axios.post("http://localhost:5000/api/hotels", payload);
    }

    // refresh list
    const res = await axios.get("http://localhost:5000/api/hotels");
    setHotels(res.data);

    // reset
    setFormData({
      title: "",
      location: "",
      tag: "",
      ratings: "",
      numberOfReviews: "",
      price: "",
      city: "",
      category: "",
      img: "",
      slideImg: "",
    });
    setEditId(null);
  };

  // delete hotel
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/hotels/${id}`);
    setHotels(hotels.filter((h) => h._id !== id));
  };

  // edit hotel
  const handleEdit = (hotel) => {
    setFormData({
      ...hotel,
      slideImg: hotel.slideImg.join(", "),
    });
    setEditId(hotel._id);
  };

  return (
    <div className="p-6">
      {/* Hotel Form */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border rounded-lg shadow bg-white mb-6"
      >
        <h2 className="text-xl font-bold mb-4">
          {editId ? "Edit Hotel" : "Add Hotel"}
        </h2>

        {Object.keys(formData).map((field) => (
          <div key={field} className="mb-3">
            <label className="block font-medium capitalize">{field}</label>
            <input
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full border rounded p-2"
              placeholder={`Enter ${field}`}
              required={["title", "location", "price"].includes(field)}
            />
          </div>
        ))}

        <button
          type="submit"
          className="bg-green-600 text-black px-4 py-2 rounded hover:bg-green-700"
        >
          {editId ? "Update Hotel" : "Submit Form"}
        </button>
      </form>

      {/* Hotel List Table */}
      <h2 className="text-lg font-bold mb-3">Hotels List</h2>
      {hotels.length === 0 ? (
        <p className="text-gray-500">No hotels added yet.</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Location</th>
              <th className="border px-4 py-2">Price</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {hotels.map((hotel) => (
              <tr key={hotel._id} className="text-center">
                <td className="border px-4 py-2">{hotel.title}</td>
                <td className="border px-4 py-2">{hotel.location}</td>
                <td className="border px-4 py-2">₹{hotel.price}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(hotel)}
                    className="bg-yellow-500 px-2 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(hotel._id)}
                    className="bg-red-600 px-2 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
