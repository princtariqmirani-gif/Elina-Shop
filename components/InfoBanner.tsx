
import React from 'react';

// Icons inspired by the user's video, optimized for clean line-art style.
const CustomerServiceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-1.414 1.414a2 2 0 0 1-2.828 0l-1.414-1.414M12 18.75v-5.25m0 0a3.75 3.75 0 0 0-7.5 0M12 13.5m-3.75 0h7.5M12 13.5m0-9.75a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.375 21.75a2.625 2.625 0 1 1 5.25 0 2.625 2.625 0 0 1-5.25 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.875 18.375l1.5 1.5 3-3" />
    </svg>
);
const SecurePaymentIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3.375" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a9 9 0 0 0 9-9V7.5a2.25 2.25 0 0 0-2.25-2.25h-13.5A2.25 2.25 0 0 0 3 7.5v2.25a9 9 0 0 0 9 9Z" />
    </svg>
);
const NextDayDeliveryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 0 1 3.375-3.375h9.75a3.375 3.375 0 0 1 3.375 3.375v1.875" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5ZM12 8.25v3.75h3.75" />
    </svg>
);
const MadeInUaeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.28 3.55 7.42 5.07l-1.8 3.32-1.9 4.31.25 2.15 2.05.15 1.55 1.95 2.65 1.7 4.55-1.9 1.6-2.95 2.5-3.6-2.2-4.2-3.6-2.5-2.55-.4Z" />
    </svg>
);
const ExpressDeliveryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);

const bannerItems = [
    { icon: <CustomerServiceIcon />, text: 'CUSTOMER<br/>SERVICE' },
    { icon: <SecurePaymentIcon />, text: 'SECURE<br/>PAYMENT' },
    { icon: <NextDayDeliveryIcon />, text: 'NEXT DAY DELIVERY<br/>IN UAE' },
    { icon: <MadeInUaeIcon />, text: 'MADE IN<br/>UAE' },
    { icon: <ExpressDeliveryIcon />, text: 'EXPRESS DELIVERY<br/>ALL OVER THE WORLD' },
];


const InfoBanner: React.FC = () => {
    const renderItems = (keyPrefix: string) => bannerItems.map((item, index) => (
        <div key={`${keyPrefix}-${index}`} className="flex items-center mx-8 flex-shrink-0">
            <div className="w-10 h-10 text-gray-800">{item.icon}</div>
            <div
                className="ml-4 text-xs font-semibold uppercase tracking-wider text-gray-800 text-left"
                dangerouslySetInnerHTML={{ __html: item.text }}
            />
        </div>
    ));

    return (
        <div className="bg-gray-100 border-y border-gray-200">
            <div className="container mx-auto py-5 overflow-hidden group">
                <div className="flex flex-nowrap">
                    <div className="flex items-center flex-shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
                        {renderItems('set1')}
                    </div>
                    <div aria-hidden="true" className="flex items-center flex-shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
                        {renderItems('set2')}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfoBanner;