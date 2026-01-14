"use client";

import { useState } from "react";
import HotelForm from "@/components/hotel-list/hotel-list-form1/HotelForm";
import HotelList from "@/components/hotel-list/hotel-list-form1/HotelList";

export default function Form() {
  const [hotels, setHotels] = useState([]);

  // Add hotel
  const handleAddHotel = (hotel) => {
    setHotels((prev) => [...prev, { ...hotel, id: Date.now() }]);
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      {/* Hotel Form */}
      <HotelForm onAddHotel={handleAddHotel} />

      {/* Hotel List */}
      <HotelList hotels={hotels} />
    </div>
  );
}
