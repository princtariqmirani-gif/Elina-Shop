
import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Footer from './components/Footer';
import PromoBanner from './components/PromoBanner';
import InfoBanner from './components/InfoBanner';
import NewsletterModal from './components/NewsletterModal';
import CategoryShowcase from './components/CategoryShowcase';
import AddProductModal from './components/AddProductModal';
import { PRODUCTS_DATA } from './constants';
import type { Product } from './types';
import PolicyBanner from './components/PolicyBanner';
import IntegrationsBanner from './components/IntegrationsBanner';
import NewIn from './components/NewIn';

const App: React.FC = () => {
  const [isNewsletterModalOpen, setIsNewsletterModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);

  useEffect(() => {
    // Open the modal after a short delay for new visitors
    const timer = setTimeout(() => {
      setIsNewsletterModalOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleAddProduct = (newProduct: Omit<Product, 'id' | 'rating' | 'reviewCount'>) => {
    setProducts(prevProducts => [
      {
        ...newProduct,
        id: prevProducts.length + 1,
        rating: Math.floor(Math.random() * 2) + 4, // 4 or 5
        reviewCount: Math.floor(Math.random() * 100),
      },
      ...prevProducts,
    ]);
    setIsAddProductModalOpen(false);
  };


  return (
    <CartProvider>
      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <PromoBanner />
        <Header />
        <Hero />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <CategoryShowcase />
          <div className="mt-12 md:mt-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Trending Products</h2>
            <p className="text-md md:text-lg text-secondary mb-8">Handpicked for quality and style. Find your next favorite item.</p>
            <ProductGrid products={products} onAddProductClick={() => setIsAddProductModalOpen(true)} />
          </div>
        </main>

        <div className="py-8 md:py-12">
            <NewIn />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 md:space-y-16">
          <IntegrationsBanner />
          <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Our Promise To You</h2>
              <PolicyBanner />
          </div>
        </div>

        <Cart />
        <InfoBanner />
        <Footer />
        <NewsletterModal isOpen={isNewsletterModalOpen} onClose={() => setIsNewsletterModalOpen(false)} />
        <AddProductModal 
          isOpen={isAddProductModalOpen} 
          onClose={() => setIsAddProductModalOpen(false)}
          onAddProduct={handleAddProduct}
        />
      </div>
    </CartProvider>
  );
};

export default App;