import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { newInStore } from '../data';

const NewItemsSlider = () => {
  return (
    <Swiper
      grabCursor={true}
      dir="ltr"
      breakpoints={{
        320: { slidesPerView: 1, spaceBetween: 12 },   // موبایل: 1 عکس
        640: { slidesPerView: 2, spaceBetween: 16 },   // تبلت: 2 عکس
        1024: { slidesPerView: 2, spaceBetween: 24 },  // دسکتاپ: 2 عکس
      }}
    >
      {newInStore.products.map((product, index) => (
        <SwiperSlide key={index} className="max-w-[400px]">
          <div className="relative flex justify-center">
            <img
              src={product.image.type}
              alt={product.name}
              className="w-[160px] sm:w-[200px] md:w-[240px] lg:w-[300px] h-[200px] sm:h-[250px] md:h-[300px] lg:h-[380px] object-cover rounded-xl"
            />
            <div className="absolute text-white bottom-[20px] w-full text-center text-lg lg:text-2xl font-medium">
              {product.name}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default NewItemsSlider;
