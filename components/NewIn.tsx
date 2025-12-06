import React from 'react';
import { PRODUCTS_DATA } from '../constants';
import ProductCard from './ProductCard';

// Simulate fetching the 4 newest products
const newProducts = PRODUCTS_DATA.slice(0, 4);

const NewIn: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Just Dropped: New Arrivals</h2>
        <p className="text-md md:text-lg text-secondary mb-8">Be the first to get your hands on our latest collection.</p>
        
        <div className="relative">
          <div 
            className="flex space-x-4 md:space-x-6 overflow-x-auto pb-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8"
            // Fix: The CSS property '-ms-overflow-style' must be camelCased to 'msOverflowStyle' for React's style object.
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
              {newProducts.map(product => (
                  <div key={product.id} className="flex-shrink-0 w-72 md:w-80">
                      <ProductCard product={product} />
                  </div>
              ))}
          </div>
          <style>{`.overflow-x-auto::-webkit-scrollbar { display: none; }`}</style>
        </div>
      </div>
    </div>
  );
};

export default NewIn;