import React, { useEffect, useState } from 'react';
import { MoreVertical } from 'lucide-react';
import { data, useNavigate } from 'react-router-dom';

export const Job_Card = ({data}) => {  
  const navigate = useNavigate();
  const colors = ["#5BDF7E", "#0560FD", "#FB8500", "#FFB703"];
  const [bgColor, setBgColor] = useState("");

  useEffect(() => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  }, []);

  const HandleClick = () => {
    navigate(`/jobpreview/${data.id}`);
  }


  

  return (
    <div className="w-66 rounded-2xl border bg-white shadow-md overflow-hidden mb-2">
      {/* Green Gradient Banner */}
      <div
        className="h-20 transition-all duration-300"
        style={{ backgroundColor: bgColor }}
      >
        <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740378167/linebg_tairht.png" />
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h2 className="text-lg font-bold">{data.title}</h2>
        <p className="text-gray-500 text-sm">
          {data.description}
        </p>

        {/* Stats */}
        <div className="flex items-center text-gray-500 text-sm mt-2">
          <span className="flex items-center mr-4">
            <i className="mr-1">👁</i> 1000 View
          </span>
          <span className="flex items-center">
            <i className="mr-1">⏳</i> 2 Days
          </span>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2 mt-3">
          <button className="border border-gray-300 px-3 py-1 rounded-lg text-sm">
            {data.type}
          </button>
          {/* <button className="border border-gray-300 px-3 py-1 rounded-lg text-sm">
            {data.mode}
          </button> */}
          <button className="border border-gray-300 px-3 py-1 rounded-lg text-sm">
            {data.department}
          </button>
        </div>

        {/* View More Link */}
        <div className="mt-3 text-blue-500 text-sm font-medium text-right cursor-pointer" onClick={HandleClick}>
          View More →
        </div>
      </div>
    </div>
  );
};
