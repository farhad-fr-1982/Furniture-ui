import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../slider.css';
import { Navigation, Pagination } from 'swiper';
import { products } from '../data';
import { HiPlus } from 'react-icons/hi';

const ProductSlider = () => {
  const { pages } = products;

  return (
    <Swiper
      modules={[Navigation, Pagination]}
      pagination={{ clickable: true }}
      navigation={true}
      className='productSlider min-h-[400px]'
    >
      {pages.map((page, index) => (
        <SwiperSlide key={index}>
          <div className='grid grid-cols-2 gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-[30px]'>
            {page.productList.map((product, idx) => {
              const { image, name, price, oldPrice } = product;
              return (
                <div key={idx} className='w-full max-w-[290px] h-[380px] text-left'>
                  <div className='border hover:border-accent rounded-[18px] w-full h-[292px] flex items-center justify-center mb-[15px] relative transition'>
                    <img
                      src={image.type}
                      alt={name}
                      className='max-w-full max-h-full object-contain'
                    />
                    <div className='absolute bottom-4 right-[22px] bg-gray-200 w-8 h-8 rounded-full flex justify-center items-center cursor-pointer hover:bg-gray-300 transition'>
                      <HiPlus className='text-xl text-primary' />
                    </div>
                  </div>


                  <div className='mt-3 flex flex-col items-start'>
                    <div className='font-semibold lg:text-xl'>{name}</div>
                    <div className='flex items-center gap-x-2 mt-1 justify-end'>
                      <div>{price} تومان</div>
                      <div className='text-[15px] text-gray-400 line-through'>{oldPrice} تومان</div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

  );
};

export default ProductSlider;
