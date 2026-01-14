'use client'

import { useState } from "react";
import { hotelsData } from "../../../data/hotels";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import Image from "next/image";
import Link from "next/link";

const HotelProperties = () => {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <>
      {hotelsData.slice(0, 7).map((item) => (
        <div className="col-12" key={item?.id}>
          <div className="border-top-light pt-30">
            <div className="row x-gap-20 y-gap-20">
              {/* Hotel Image Slider */}
              <div className="col-md-auto">
                <div className="cardImage ratio ratio-1:1 w-250 md:w-1/1 rounded-4 relative">
                  <div className="cardImage__content">
                    <div className="cardImage-slider rounded-4 custom_inside-slider">
                      <Swiper
                        className="mySwiper"
                        modules={[Pagination, Navigation]}
                        pagination={{ clickable: true }}
                        navigation={true}
                      >
                        {item?.slideImg?.map((slide, i) => (
                          <SwiperSlide key={i}>
                            <div className="relative w-[250px] h-[250px] md:w-full">
                              <Image
                                src={slide}
                                alt={item?.title || "hotel"}
                                fill
                                className="object-cover rounded-4"
                                loading="lazy"
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </div>

                  {/* Wishlist Button */}
                  <div className="cardImage__wishlist">
                    <button
                      onClick={() => toggleWishlist(item.id)}
                      className={`button -blue-1 bg-white size-30 rounded-full shadow-2 ${
                        wishlist.includes(item.id) ? "text-red-500" : ""
                      }`}
                    >
                      <i className="icon-heart text-12"></i>
                    </button>
                  </div>
                </div>
              </div>

              {/* Hotel Details */}
              <div className="col-md">
                <h3 className="text-18 lh-16 fw-500">
                  {item?.title}
                  <br className="lg:d-none" /> {item?.location}
                  <div className="d-inline-block ml-10">
                    {[...Array(item?.stars || 5)].map((_, idx) => (
                      <i
                        key={idx}
                        className="icon-star text-10 text-yellow-2"
                      ></i>
                    ))}
                  </div>
                </h3>

                <div className="row x-gap-10 y-gap-10 items-center pt-10">
                  <div className="col-auto">
                    <p className="text-14">{item?.location}</p>
                  </div>

                  <div className="col-auto">
                    <button
                      data-x-click="mapFilter"
                      className="d-block text-14 text-blue-1 underline"
                    >
                      Show on map
                    </button>
                  </div>

                  <div className="col-auto">
                    <div className="size-3 rounded-full bg-light-1"></div>
                  </div>

                  <div className="col-auto">
                    <p className="text-14">2 km to city center</p>
                  </div>
                </div>

                <div className="text-14 lh-15 mt-20">
                  <div className="fw-500">King Room</div>
                  <div className="text-light-1">1 extra-large double bed</div>
                </div>

                <div className="text-14 text-green-2 lh-15 mt-10">
                  <div className="fw-500">Free cancellation</div>
                  <div>
                    You can cancel later, so lock in this great price today.
                  </div>
                </div>

                {/* Amenities */}
                <div className="row x-gap-10 y-gap-10 pt-20">
                  {["Breakfast", "WiFi", "Spa", "Bar"].map((amenity, idx) => (
                    <div className="col-auto" key={idx}>
                      <div className="border-light rounded-100 py-5 px-20 text-14 lh-14">
                        {amenity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Reviews */}
              <div className="col-md-auto text-right md:text-left">
                <div className="row x-gap-10 y-gap-10 justify-end items-center md:justify-start">
                  <div className="col-auto">
                    <div className="text-14 lh-14 fw-500">Exceptional</div>
                    <div className="text-14 lh-14 text-light-1">
                      {item?.reviews?.toLocaleString()} reviews
                    </div>
                  </div>
                  <div className="col-auto">
                    <div className="flex-center text-white fw-600 text-14 size-40 rounded-4 bg-blue-1">
                      {item?.ratings}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-14 text-light-1 mt-50 md:mt-20">
                    8 nights, 2 adult
                  </div>
                  <div className="text-22 lh-12 fw-600 mt-5">
                    US${item?.price}
                  </div>
                  <div className="text-14 text-light-1 mt-5">
                    +US$828 taxes and charges
                  </div>

                  <Link
                    href={`/hotel-single-v1/${item.id}`}
                    className="button -md -dark-1 bg-blue-1 text-white mt-24"
                  >
                    See Availability
                    <div className="icon-arrow-top-right ml-15"></div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default HotelProperties;
