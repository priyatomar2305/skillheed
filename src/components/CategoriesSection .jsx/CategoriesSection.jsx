import React, { useState } from 'react'

export const CategoriesSection = ({categories, dataSend }) => {   

    const handleSend = (name) =>{
        dataSend(name);
    }
    return (
            <div className="bg-gray-100 py-12 px-6 md:px-20">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
                    {/* Left Section */}
                    <div className="md:w-1/3">
                        <h2 className="text-4xl font-bold text-gray-900 max-sm:text-2xl max-md:text-3xl max-lg:text-3xl">Explore Our Categories</h2>
                        <p className="text-gray-600 mt-4 max-sm:text-md">
                            Look into yourself, get something in return as your Achievement.
                        </p>
                        <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg">
                            Explore Categories
                        </button>
                    </div>

                    {/* Right Section - Categories Grid */}
                    <button className="md:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-6">
                        {categories?.map((category, index) => (
                            <div key={index} className={`flex flex-col items-center ${category.color} p-6 rounded-lg`} onClick={()=>handleSend(category.name)}>
                                <span className="text-3xl">{category.icon}</span>
                                <p className="text-gray-800 mt-2">{category.name}</p>
                            </div>
                        ))}
                    </button>
                </div>
            </div>
    )
}
