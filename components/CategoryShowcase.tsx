import React from 'react';
import { CATEGORIES } from '../constants';
import CategoryCard from './CategoryCard';

const CategoryShowcase: React.FC = () => {
  return (
    <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Shop by Category</h2>
        <p className="text-md md:text-lg text-secondary mb-8">Explore our curated collections.</p>
        <div className="relative">
            <div 
              className="flex space-x-4 md:space-x-6 overflow-x-auto pb-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8"
              // Fix: The CSS property '-ms-overflow-style' must be camelCased to 'msOverflowStyle' for React's style object.
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {CATEGORIES.map(category => (
                    <div key={category.id} className="flex-shrink-0 w-36 h-36 md:w-44 md:h-44">
                        <CategoryCard category={category} />
                    </div>
                ))}
            </div>
            <style>{`.overflow-x-auto::-webkit-scrollbar { display: none; }`}</style>
        </div>
    </div>
  );
};

export default CategoryShowcase;