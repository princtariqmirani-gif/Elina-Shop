
import React from 'react';
import { useCart } from '../context/CartContext';
import type { CartItem } from '../types';

const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

const Cart: React.FC = () => {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, updateItemQuantity, cartTotal } = useCart();

  const CartItemComponent: React.FC<{ item: CartItem }> = ({ item }) => (
    <li className="flex py-6">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
        <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover object-center" />
      </div>
      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium text-gray-900">
            <h3>{item.name}</h3>
            <p className="ml-4">AED {(item.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-gray-300 rounded-md">
            <button onClick={() => updateItemQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-gray-600 hover:text-gray-900">-</button>
            <p className="px-2 text-gray-700">{item.quantity}</p>
            <button onClick={() => updateItemQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-gray-600 hover:text-gray-900">+</button>
          </div>
          <div className="flex">
            <button type="button" onClick={() => removeFromCart(item.id)} className="font-medium text-red-600 hover:text-red-800">
              Remove
            </button>
          </div>
        </div>
      </div>
    </li>
  );

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ease-in-out ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleCart}
      />

      {/* Cart Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex h-full flex-col overflow-y-scroll">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-medium text-gray-900">Shopping cart</h2>
              <div className="ml-3 flex h-7 items-center">
                <button type="button" className="-m-2 p-2 text-gray-400 hover:text-gray-500" onClick={toggleCart}>
                  <span className="sr-only">Close panel</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="mt-8">
              <div className="flow-root">
                {cartItems.length > 0 ? (
                  <ul role="list" className="-my-6 divide-y divide-gray-200">
                    {cartItems.map(item => <CartItemComponent key={item.id} item={item} />)}
                  </ul>
                ) : (
                  <p className="text-center text-gray-500">Your cart is empty.</p>
                )}
              </div>
            </div>
          </div>
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
              <div className="flex justify-between text-base font-medium text-gray-900">
                <p>Subtotal</p>
                <p>AED {cartTotal.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
              <div className="mt-6">
                <a href="#" className="flex items-center justify-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-primary-hover">
                  Checkout
                </a>
              </div>
              <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                <p>
                  or{' '}
                  <button type="button" className="font-medium text-primary hover:text-primary-hover" onClick={toggleCart}>
                    Continue Shopping<span aria-hidden="true"> &rarr;</span>
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;