"use client";

export default function HotelList({ hotels = [] }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Hotel List</h2>
      {hotels.length === 0 ? (
        <p>No hotels added yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <div
              key={hotel.id}
              className="border rounded-lg shadow p-4 bg-white"
            >
              {hotel.image && (
                <img
                  src={hotel.image}
                  alt={hotel.title}
                  className="w-full h-40 object-cover rounded"
                />
              )}
              <h3 className="font-bold text-lg mt-2">{hotel.title}</h3>
              <p className="text-gray-600">{hotel.location}</p>
              <p className="text-blue-600 font-semibold">₹{hotel.budget}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
