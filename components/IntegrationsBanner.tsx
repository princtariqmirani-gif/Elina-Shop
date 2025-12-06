
import React from 'react';

const integrations = [
    { name: "Oberlo / DSers", description: "Dropshipping" },
    { name: "Klaviyo / Omnisend", description: "Email Marketing" },
    { name: "PageFly / Shogun", description: "Advanced Landing Pages" },
    { name: "SEO Manager", description: "Search Engine Optimization" },
    { name: "Tidio / WhatsApp Chat", description: "Customer Support" },
];

const IntegrationsBanner: React.FC = () => {
    return (
        <div className="bg-white py-12 sm:py-16 rounded-lg border border-gray-200">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Power-Up Your Store</h2>
                    <p className="mt-4 text-lg leading-8 text-gray-600">
                        Integrates seamlessly with the tools you love.
                    </p>
                </div>
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {integrations.map((integration) => (
                        <div key={integration.name} className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="font-semibold text-gray-900">{integration.name}</p>
                            <p className="mt-1 text-sm text-gray-500">{integration.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IntegrationsBanner;