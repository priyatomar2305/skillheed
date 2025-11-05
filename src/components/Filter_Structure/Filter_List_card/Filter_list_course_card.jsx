import React from "react";
import { Star, Clock } from "lucide-react";
export default function Filter_list_course_card({ data = [], handleclick }) {

  return (
    <div className="space-y-4" >
      {data.map((item, index) => (
        <div
          key={index}
          className="border cursor-pointer border-gray-300 rounded-lg shadow-sm p-4 w-96 flex items-start gap-[.5rem] relative bg-white max-md:w-full"
          state={item}
          onClick={() => handleclick(item)}
        >
          <div className="w-[20%] max-h-[50px] bg-white border-[1px] rounded-sm">
            <img
              src={item?.courseavatar }
              alt="Course Thumbnail"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="w-[30%] flex flex-col flex-grow">
            <div className="flex items-center mb-2 space-x-2">
              <span className="flex items-center bg-green-100 text-green-700 text-[8px] md:text-xs px-2 py-1 rounded-md">
                <Star className="w-4 h-4 mr-1" /> {item?.rating || 5}
              </span>
              <span className="bg-yellow-100 text-yellow-700 text-[8px] md:text-xs px-2 py-1 rounded-md">
                ✔ {item?.courseCategory || "CPP"}
              </span>
            </div>
            <h2 className="text-blue-600 font-semibold text-[12px] md:text-lg">{item?.coursename}</h2>
            <div className="flex items-center text-gray-500 text-[10px] md:text-sm mt-1">
              <Clock className="w-4 h-4 mr-1" /> <span>{item?.duration}</span>
            </div>
            <p className="text-gray-600 text-[10px] md:text-sm mt-2">
              {`${item?.description.slice(0, 90)}...` || "Data Structures and Algorithms (DSA) in C++ is a fundamental course that explores..."}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
