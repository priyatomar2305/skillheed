import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa"; // Dropdown icon

export default function ImgViewDropdown({viewData}) {
   
    const [openDropdown, setOpenDropdown] = useState(0);

    const toggleDropdown = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };

    

    

    return (
        <section className="bg-white py-12 px-6 lg:px-20">
            {/* Heading and Description Centered */}
            <div className="">
                <h2 className="text-3xl lg:text-4xl font-bold leading-normal">
                    <span className="text-blue-600">{viewData.head}</span> {viewData.subhead}
                </h2>
                <p className="text-gray-600 mt-3">
                   {viewData.discription}
                </p>
            </div>

            {/* Main Content: Dropdown + Image */}
            <div className="flex flex-col lg:flex-row items-start justify-between mt-8">
                {/* Left Section - Dropdowns */}
                <div className="lg:w-1/2">
                    {viewData?.dropdownItems?.map((item, index) => (
                        <div key={index} className="border-t py-4">
                            <button
                                className="flex items-center justify-between w-full text-left font-semibold cursor-pointer focus:outline-none"
                                onClick={() => toggleDropdown(index)}
                            >
                                {item.title}
                                <FaChevronDown
                                    className={`transition-transform duration-300 ${openDropdown === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openDropdown === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="text-gray-600 mt-2 text-left">{item.content}</p>
                            </div>
                        </div>
                    ))}

                    <button className="mt-6 bg-yellow-500 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:bg-yellow-600">
                        {viewData.button}
                    </button>
                </div>

                {/* Right Section - Dynamic Image */}
                <div className="lg:w-1/2 mt-6 lg:mt-0 flex justify-center">
                    {openDropdown !== null ? (
                        <img
                            src={viewData?.dropdownItems[openDropdown].image}
                            alt="Dropdown Preview"
                            className="rounded-lg shadow-lg transition-all duration-500 ease-in-out"
                        />
                    ) : (
                        <p className="text-gray-500">Click on a dropdown to see the image</p>
                    )}
                </div>
            </div>
        </section>
    );
}
