
import React from 'react';
import type { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

const ArrowRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
    </svg>
);

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <div className="group relative rounded-full aspect-square overflow-hidden bg-gray-200 flex items-center justify-center transition-all duration-300 hover:shadow-2xl hover:scale-105">
      <img 
        src={category.imageUrl} 
        alt={category.name} 
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
        <h3 className="text-xl md:text-2xl font-bold text-shadow">{category.name}</h3>
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300 group-hover:bg-white/40">
            <ArrowRightIcon className="w-6 h-6 text-white" />
        </div>
      </div>
      <a href="#" className="absolute inset-0" aria-label={`Shop ${category.name}`}></a>
    </div>
  );
};

export default CategoryCard;