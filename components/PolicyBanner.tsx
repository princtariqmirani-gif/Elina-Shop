
import React from 'react';

// Define SVG icons for each policy
const ReturnIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-4.991-2.691v4.992h-4.992m0 0l-3.181-3.183a8.25 8.25 0 0111.667 0l3.181 3.183" />
    </svg>
);

const CodIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3.375m12.75-2.25-3.375 2.25m3.375-2.25a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v3.75a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-3.75Z" />
    </svg>
);

const PaymentIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3.375" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a2.25 2.25 0 01-2.25-2.25v-6.75a2.25 2.25 0 012.25-2.25h9A2.25 2.25 0 0118.75 9.75v6.75a2.25 2.25 0 01-2.25 2.25z" />
    </svg>
);

const policyData = [
    {
        icon: <ReturnIcon className="w-8 h-8 md:w-10 md:h-10 text-gray-700" />,
        title: "7-Day Easy Return",
        description: "Hassle-free return policy"
    },
    {
        icon: <CodIcon className="w-8 h-8 md:w-10 md:h-10 text-gray-700" />,
        title: "Cash on Delivery",
        description: "Pay upon receiving your order"
    },
    {
        icon: <PaymentIcon className="w-8 h-8 md:w-10 md:h-10 text-gray-700" />,
        title: "Secure Payments",
        description: "Visa, Mastercard, Apple Pay"
    }
];

const PolicyBanner: React.FC = () => {
    return (
        <div className="bg-gray-100 border border-gray-200 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                {policyData.map((policy, index) => (
                    <div key={index} className="flex items-center p-4 md:p-6">
                        <div className="flex-shrink-0">
                            {policy.icon}
                        </div>
                        <div className="ml-4">
                            <h4 className="text-sm md:text-base font-semibold text-gray-900">{policy.title}</h4>
                            <p className="text-xs md:text-sm text-gray-600 mt-1">{policy.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PolicyBanner;