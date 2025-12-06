
import React, { useState, useEffect, useCallback } from 'react';
import { HERO_SLIDES } from '../constants';

const ChevronLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
);


const Hero: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = useCallback(() => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? HERO_SLIDES.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    }, [currentIndex]);

    const nextSlide = useCallback(() => {
        const isLastSlide = currentIndex === HERO_SLIDES.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    }, [currentIndex]);

    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    };

    useEffect(() => {
        const sliderInterval = setInterval(() => {
            nextSlide();
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(sliderInterval);
    }, [nextSlide]);

    return (
        <div className="w-full h-[60vh] md:h-[80vh] m-auto relative group">
            <div
                style={{ backgroundImage: `url(${HERO_SLIDES[currentIndex].imageUrl})` }}
                className="w-full h-full bg-center bg-cover duration-500"
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight drop-shadow-md">{HERO_SLIDES[currentIndex].title}</h1>
                    <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-sm">{HERO_SLIDES[currentIndex].subtitle}</p>
                    <a
                        href="#"
                        className="mt-8 px-8 py-3 bg-white text-primary font-semibold rounded-md shadow-md transition-transform duration-300 hover:scale-105"
                    >
                        {HERO_SLIDES[currentIndex].ctaText}
                    </a>
                </div>
            </div>

            {/* Left Arrow */}
            <div className="hidden group-hover:block absolute top-[50%] -translate-y-1/2 left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
                <ChevronLeftIcon onClick={prevSlide} className="w-8 h-8" />
            </div>
            {/* Right Arrow */}
            <div className="hidden group-hover:block absolute top-[50%] -translate-y-1/2 right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
                <ChevronRightIcon onClick={nextSlide} className="w-8 h-8" />
            </div>

            <div className="absolute bottom-5 left-0 right-0 flex justify-center space-x-2">
                {HERO_SLIDES.map((_, slideIndex) => (
                    <div
                        key={slideIndex}
                        onClick={() => goToSlide(slideIndex)}
                        className={`cursor-pointer h-3 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'w-6 bg-white' : 'w-3 bg-white/50'}`}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default Hero;
