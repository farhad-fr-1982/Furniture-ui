import React from 'react';
import { products } from '../data';
import ProductSlider from './ProductSlider';

const Products = () => {
  const { title, subtitle } = products
  return (
    <section className='section'>
      <div className='container mx-auto'>
        <div>
          <h2 className='title text-center'>{title}</h2>
          <p className='max-w-[693px] mx-auto mb-[50px] lg:mb-[70px] text-center'>{subtitle}</p>
        </div>
        <ProductSlider />
      </div>
    </section>
  )
};

export default Products;
