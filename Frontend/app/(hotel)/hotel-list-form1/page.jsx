"use client";

import HotelForm from "@/components/hotel-list/hotel-list-form1/HotelForm";
import HotelList from "@/components/hotel-list/hotel-list-form1/HotelList";

export default function Form() {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      {/* Hotel Form */}
      <HotelForm />

      {/* Hotel List */}
      <HotelList />
    </div>
  );
}
