
import React from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onAddProductClick: () => void;
}

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);


const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddProductClick }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
       {/* Add Product Card */}
      <button 
        onClick={onAddProductClick}
        className="group relative flex flex-col items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden transition-all duration-300 hover:border-primary hover:bg-gray-200 aspect-w-1 aspect-h-1"
        style={{ aspectRatio: '0.8' }}
        aria-label="Add new product"
      >
        <div className="text-center p-4">
          <PlusIcon className="h-12 w-12 text-gray-400 mx-auto transition-transform group-hover:scale-110" />
          <p className="mt-4 text-lg font-medium text-gray-700">Add New Product</p>
          <p className="mt-1 text-sm text-gray-500">Click here to add a new item to the store</p>
        </div>
      </button>

      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;