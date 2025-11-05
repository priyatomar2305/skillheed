import React, { useState } from "react";

export default function CommonTopNotch({NotchData, tabs}) {
    const [activeTab, setActiveTab] = useState("Microsite");


  

    const activeTabData = tabs.find((tab) => tab.name === activeTab);

    return (
        <section className="px-4 py-12 md:px-6 lg:px-20">
            {/* Heading */}
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-left">
                {NotchData.head} <span className="text-blue-600">{NotchData.span}</span>
            </h2>

            {/* Tabs */}
            <div className="flex flex-wrap justify-start mt-6 text-left font-medium text-gray-800 transition-all duration-100">
                {tabs.map((tab) => (
                    <button
                        key={tab.name}
                        className={`pb-2 md:pb-3 cursor-pointer py-5 px-3 md:px-4 text-sm md:text-base transition-all duration-300 ${activeTab === tab.name
                            ? "text-blue-600 border-b-2 border-blue-600"
                            : "hover:text-gray-700"
                            }`}
                        onClick={() => setActiveTab(tab.name)}
                    >
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* Content Section */}
            <div className="md:mt-10   flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-10 transition-all duration-300">
                {/* Left Text Content */}
                <div className="w-full lg:w-1/2 min-h-[250px] flex flex-col justify-center text-center lg:text-left px-4 md:px-6">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">{activeTabData.name}</h3>
                    <p className="text-gray-800 mt-3 text-sm md:text-base max-w-lg">{activeTabData.description}</p>
                </div>

                {/* Right Image Section */}
                <div className="w-full flex justify-center lg:w-1/2">
                    <img
                        src={activeTabData.image}
                        alt={activeTabData.name}
                        className="w-[90%] sm:w-[400px] h-auto max-h-[250px] object-cover rounded-lg shadow-lg flex-shrink-0 transition-all duration-300 ease-in-out"
                    />
                </div>
            </div>
        </section>
    );
}
