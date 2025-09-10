import React from 'react';
import { newInStore } from '../data';
import NewItemsSlider from './NewItemsSlider';

const NewItems = () => {
  const { title, subtitle, link, icon } = newInStore;
  return (
    <section className="section">
      <div className="container mx-auto">
        {/* دو ستون: متن + اسلایدر */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* متن سمت چپ */}
          <div>
            <h2 className="title mb-6 max-w-[300px]">{title}</h2>
            <p className="subtitle mb-8 max-w-[300px]">{subtitle}</p>
            <div className="flex items-center gap-2">
              <a
                className="hover:border-b border-primary font-medium transition-all"
                href="#"
              >
                {link}
              </a>
              <div className="text-3xl" dir="rtl">
                {icon}
              </div>
            </div>
          </div>

          {/* اسلایدر سمت راست */}
          <div className="w-full lg:max-w-[800px] xl:max-w-[990px]">
            <NewItemsSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
