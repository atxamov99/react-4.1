// src/components/Banner.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Banner() {
  const slides = [
    {
      id: 1,
      title: "Arzon narxlar kafolati",
      product: "Genau X30 yugurish yo‘lagi",
      price: "3 579 000",
      image: "https://images.unsplash.com/photo-1517960413843-0aee8e2d471c?auto=format&fit=crop&w=600&q=80", // Yugurish yo‘lagi
    },
    {
      id: 2,
      title: "Zamonaviy texnika",
      product: "iPhone 15 Pro Max",
      price: "16 500 000",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80", // iPhone
    },
    {
      id: 3,
      title: "Onalar va bolalar uchun",
      product: "Bolalar aravachasi",
      price: "2 350 000",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80", // Bolalar aravachasi
    },
  ];

  // ...existing code...
  return (
    <div className="w-full max-w-6xl mx-auto py-6">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className="rounded-2xl overflow-hidden"
      >
        {slides.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="relative flex items-center justify-between bg-gradient-to-r from-pink-500 to-pink-300 p-0 md:p-0 rounded-2xl min-h-[350px]">
              {/* Oq, yumaloq burchakli matn bloki */}
              <div className="z-10 bg-white/90 rounded-3xl shadow-lg p-6 md:p-12 m-6 flex-1 max-w-xl">
                <h2 className="text-2xl md:text-3xl font-bold text-pink-600 drop-shadow-md mb-2 flex items-center gap-2">
                  {item.title}
                  <span className="inline-block bg-pink-500 text-white rounded-lg px-2 py-1 text-base ml-2">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M9.5 16.5l-4-4 1.41-1.41L9.5 13.67l7.09-7.09L18 7.09z"/></svg>
                  </span>
                </h2>
                <p className="text-lg text-gray-700">{item.product}</p>
                <p className="text-3xl font-extrabold text-gray-900 mt-2">
                  {item.price} <span className="text-xl font-normal">so‘m</span>
                </p>
              </div>
              {/* Rasm qismi */}
              <div className="flex-1 flex justify-end items-center pr-8">
                <img
                  src={item.image}
                  alt={item.product}
                  className="h-64 object-contain drop-shadow-2xl"
                  style={{ maxWidth: "350px" }}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
