import { Star } from "lucide-react";
import React from "react";

export const InstituteCard = ({ data }) => {
  return (
    <div className="w-70 max-w-sm  bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow">
      <div className="relative">
        <img
          src={data.img}
          alt={data.title}
          className="w-full h-40 object-cover"
        />
        <div className="absolute top-3 right-3 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          New
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {data.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {data.description}
        </p>

        <div className="flex items-center mt-1 gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-yellow-400 text-yellow-400"
              />
            ))}
            <span className="ml-2 text-sm font-medium text-gray-700">4.9</span>
          </div>
        
        <div className="flex items-center justify-between mt-auto">
          <a
            href="#"
            className="inline-flex items-center text-blue-600 font-medium text-sm group"
          >
            <span className="group-hover:underline">Learn more</span>
            <svg
              className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              ></path>
            </svg>
          </a>
          
          <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md">
            Featured
          </span>
        </div>
      </div>
    </div>
  );
};