import React, { useState, useEffect } from "react";
import {
  BookOpen,
  ListChecks,
  FileText,
  ClipboardCheck,
  HelpCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function getIconByType(type) {
  switch (type) {
    case "quiz":
      return <ListChecks className="w-5 h-5 text-blue-500" />;
    case "test_series":
      return <ClipboardCheck className="w-5 h-5 text-green-500" />;
    case "exam_prep":
      return <BookOpen className="w-5 h-5 text-purple-500" />;
    case "mocktest":
      return <FileText className="w-5 h-5 text-rose-500" />;
    default:
      return <HelpCircle className="w-5 h-5 text-gray-400" />;
  }
}
const colors = [
  "bg-gradient-to-r from-pink-700 to-pink-300",
  "bg-gradient-to-br from-fuchsia-700 to-rose-300",
  "bg-gradient-to-r from-blue-700 to-blue-300",
  "bg-gradient-to-tr from-sky-800 to-sky-300",
  "bg-gradient-to-r from-emerald-700 to-emerald-300",
  "bg-gradient-to-br from-green-800 to-green-400",
  "bg-gradient-to-r from-yellow-600 to-yellow-300",
  "bg-gradient-to-tl from-amber-700 to-amber-300",
  "bg-gradient-to-r from-red-700 to-red-300",
  "bg-gradient-to-br from-rose-700 to-rose-300",
  "bg-gradient-to-r from-teal-700 to-teal-300",
  "bg-gradient-to-br from-cyan-800 to-cyan-300",
  "bg-gradient-to-r from-indigo-700 to-indigo-300",
  "bg-gradient-to-tl from-violet-800 to-violet-400",
];

export const Quiz_card = ({ data }) => {
  const navigate = useNavigate();
  const [bgColor, setBgColor] = useState("");


  
  const handleclick=()=>{
    navigate(`/learn/quizz/${data.id}/${data.parentid}/${data.type}`)
  }
  useEffect(() => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  }, []);
  return (
    <div className="w-72 rounded-2xl border bg-white shadow-md overflow-hidden mb-2 " onClick={handleclick}>
      {/* Banner */}
      <div className={`h-20 transition-all duration-300 ${bgColor} relative`}>
        <img
          src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740378167/linebg_tairht.png"
          className="h-full w-full object-cover opacity-30"
          alt=""
        />
        {/* Icon */}
        <div className="absolute bg-white rounded-md p-2 shadow-md bottom-[-15%] right-4 z-10">
          {getIconByType(data.type)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-bold">{data.title}</h2>
        <p className="text-gray-500 text-sm">{data.description}</p>

        {/* <div className="flex items-center text-gray-500 text-sm mt-2">
          <span className="flex items-center mr-4">
            <i className="mr-1">👁</i> 1000 View
          </span>
          <span className="flex items-center">
            <i className="mr-1">⏳</i> 2 Days
          </span>
        </div> */}

        {/* <div className="flex space-x-2 mt-3">
          <button className="border border-gray-300 px-3 py-1 rounded-lg text-sm">
            Offline
          </button>
          <button className="border border-gray-300 px-3 py-1 rounded-lg text-sm">
            Free
          </button>
        </div> */}

        <div className="mt-3 text-blue-500 text-sm font-medium text-right cursor-pointer">
          View More →
        </div>
      </div>
    </div>
  );
};
