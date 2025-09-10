import React from 'react';
import Logo from '../assets/img/logo.svg'
import { footer } from '../data';

const Footer = () => {
  return (
    <footer className='section bg-primary text-white'>
      <div className='container mx-auto'>
        <div className='flex flex-col border-b lg:flex-row border-opacity-75 border-green-700 pb-7 lg:pb-14 mb-14 justify-between items-center'>
          <a href='#' className='mb-6 lg:mb-0'>
            <img src={Logo} />
          </a>
          <div className='flex gap-x-4 mb-6 lg:mb-0'>
            {footer.social.map((item, index) => {
              return (
                <div key={index} className='h-12 w-12 text-2xl bg-gray-700 hover:bg-accent rounded-full flex justify-center items-center transition'>
                  <a href='#'>{item.icon}</a>
                </div>
              );
            })}
          </div>
        </div>
        <p className='text-center mt-4 text-white text-sm lg:text-base'>
          <span className='font-bold text-yellow-400'>
            &copy; فروشگاه مبل سزار - دورود خیابان شریعتی
          </span>
          {' '} - برنامه نویس و توسعه‌دهنده: <span className='text-accent'>فرهاد رضازاده</span> | پشتیبانی: <span className='text-accent'>09167194055</span>
        </p>


      </div>
    </footer>

  )
};

export default Footer;
