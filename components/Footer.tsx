
import React, { useState, useRef, useEffect } from 'react';

// Icons
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
);
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.584.07-4.85c.148-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" /></svg>
);
const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M21.582 7.353c-.23-.84-.895-1.506-1.735-1.735C18.265 5.2 12 5.2 12 5.2s-6.265 0-7.847.418c-.84.23-1.506.895-1.735 1.735C2 9.07 2 12 2 12s0 2.93.418 4.647c.23.84.895 1.506 1.735 1.735C5.735 18.8 12 18.8 12 18.8s6.265 0 7.847-.418c.84-.23 1.506-.895 1.735-1.735C22 14.93 22 12 22 12s0-2.93-.418-4.647zM9.75 14.8V9.2l4.5 2.8-4.5 2.8z" /></svg>
);
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.86-.95-6.69-2.81-1.77-1.8-2.55-4.18-2.4-6.6s1.1-4.73 2.82-6.42 3.89-2.72 6.2-2.73c.05-.42.15-.84.28-1.25.09-.32.24-.64.39-.94.01-.02.01-.02.02-.03z" /></svg>
);
const LinkedInIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
);


const languages = [{ code: 'EN', name: 'English' }, { code: 'AR', name: 'العربية' }];
const countries = [
    { code: 'AE', name: 'UAE', currency: 'AED', flag: '🇦🇪' },
    { code: 'SA', name: 'Saudi Arabia', currency: 'SAR', flag: '🇸🇦' },
    { code: 'QA', name: 'Qatar', currency: 'QAR', flag: '🇶🇦' },
    { code: 'BH', name: 'Bahrain', currency: 'BHD', flag: '🇧🇭' },
    { code: 'OM', name: 'Oman', currency: 'OMR', flag: '🇴🇲' },
];

const Footer: React.FC = () => {
    const [langDropdownOpen, setLangDropdownOpen] = useState(false);
    const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState(languages[0]);
    const [selectedCountry, setSelectedCountry] = useState(countries[0]);

    const langRef = useRef<HTMLDivElement>(null);
    const countryRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(event.target as Node)) {
                setLangDropdownOpen(false);
            }
            if (countryRef.current && !countryRef.current.contains(event.target as Node)) {
                setCountryDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <footer className="bg-gray-900 text-white">
            <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold tracking-wider">Online Shopping 2025</h3>
                        <div className="mt-4 space-y-2 text-gray-400 text-sm">
                            <p>ProShop E-Commerce LLC</p>
                            <p>Awesome Building, Office M23</p>
                            <p>React Avenue, TSX 27008</p>
                            <p>Dubai, UAE</p>
                            <p>Phone: +971 4 4034888</p>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                         <h3 className="text-lg font-semibold tracking-wider">ProShop.com</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold tracking-wider">Let Us Help You</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Your Account</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping Rates</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Returns & Replacements</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help</a></li>
                        </ul>
                    </div>

                    {/* Newsletter & Socials */}
                    <div>
                        <h3 className="text-lg font-semibold tracking-wider">Don't miss on awesome deals!</h3>
                        <div className="mt-4">
                            <form className="flex">
                                <input type="email" placeholder="Email address" className="w-full bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-teal-500" />
                                <button type="submit" className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-r-md transition-colors">&rarr;</button>
                            </form>
                        </div>
                        <div className="mt-6 flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><span className="sr-only">Facebook</span><FacebookIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><span className="sr-only">LinkedIn</span><LinkedInIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><span className="sr-only">Instagram</span><InstagramIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><span className="sr-only">TikTok</span><TikTokIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><span className="sr-only">YouTube</span><YoutubeIcon className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-sm">
                    <div className="flex space-x-4 items-center">
                        <div className="relative" ref={langRef}>
                            <button onClick={() => setLangDropdownOpen(!langDropdownOpen)} className="bg-gray-800 px-3 py-2 rounded-md flex items-center space-x-2">
                                <span>{selectedLang.code}</span><span>&#9662;</span>
                            </button>
                            {langDropdownOpen && (
                                <ul className="absolute bottom-full mb-2 w-32 bg-gray-800 rounded-md shadow-lg overflow-hidden">
                                    {languages.map(lang => (
                                        <li key={lang.code} onClick={() => { setSelectedLang(lang); setLangDropdownOpen(false); }} className="px-4 py-2 hover:bg-gray-700 cursor-pointer">{lang.name}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                         <div className="relative" ref={countryRef}>
                            <button onClick={() => setCountryDropdownOpen(!countryDropdownOpen)} className="bg-gray-800 px-3 py-2 rounded-md flex items-center space-x-2">
                                <span>{selectedCountry.flag}</span><span>{selectedCountry.currency}</span><span>&#9662;</span>
                            </button>
                             {countryDropdownOpen && (
                                <ul className="absolute bottom-full mb-2 w-48 bg-gray-800 rounded-md shadow-lg overflow-hidden">
                                    {countries.map(country => (
                                        <li key={country.code} onClick={() => { setSelectedCountry(country); setCountryDropdownOpen(false); }} className="px-4 py-2 hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                                            <span>{country.flag}</span>
                                            <span>{country.name} ({country.currency})</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                     <div className="mt-4 sm:mt-0">
                        <p>&copy; {new Date().getFullYear()} ProShop. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;