
import React from 'react';

interface NewsletterModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);


const NewsletterModal: React.FC<NewsletterModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            {/* Overlay */}
            <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={onClose}></div>

            <div className="relative z-10 w-full max-w-md p-4 mx-2">
                <div className="bg-teal-500 rounded-lg shadow-xl text-white overflow-hidden">
                    <button
                        onClick={onClose}
                        className="absolute top-2 right-2 p-1 text-white hover:text-gray-200"
                        aria-label="Close"
                    >
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                    <div className="p-8 text-center">
                        <h2 id="modal-title" className="text-sm font-semibold uppercase tracking-wider">Get an</h2>
                        <p className="text-6xl font-extrabold my-2">EXTRA 10% OFF</p>
                        <p className="text-lg font-medium">on your First Order!</p>
                        <p className="mt-4 text-sm">Sign up now to receive your <span className="font-semibold">Exclusive Discount Coupon.</span></p>

                        <form className="mt-6 space-y-4">
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full px-4 py-3 bg-white/30 rounded-lg placeholder-white/80 text-white focus:outline-none focus:ring-2 focus:ring-white"
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Birthday (Optional)"
                                    onFocus={(e) => (e.target.type = 'date')}
                                    onBlur={(e) => (e.target.type = 'text')}
                                    className="w-full px-4 py-3 bg-white/30 rounded-lg placeholder-white/80 text-white focus:outline-none focus:ring-2 focus:ring-white"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gray-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors"
                            >
                                Sign me up!
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsletterModal;
