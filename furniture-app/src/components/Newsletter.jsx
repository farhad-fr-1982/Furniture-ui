import React from 'react';
import { newsletter } from '../data';

const Newsletter = () => {
  const { title, subtitle, placeholder, buttonText } = newsletter
  return (
    <section className='section bg-newsletter min-h-[390px] flex items-center'>
      <div className='container mx-auto flex justify-center'>
        <div className='w-full max-w-[558px] text-center text-white'>
          <h2 className='text-4xl font-semibold max-w-[350px] mx-auto mb-5 leading-normal'>{title}</h2>
          <p className='text-xl font-light mb-10'>{subtitle}</p>
          <div className='flex flex-col lg:flex-row gap-[22px] justify-center'>
            <input
              type='text'
              className='h-[60px] px-6 outline-none placeholder:text-gray-400 text-gray-600 rounded-lg lg:flex-1'
              placeholder={placeholder}
            />
            <button className='h-[60px] px-7 rounded-lg bg-white text-black hover:bg-slate-900 hover:text-white font-medium transition'>{buttonText}</button>
          </div>
        </div>
      </div>
    </section>
  )
};

export default Newsletter;
