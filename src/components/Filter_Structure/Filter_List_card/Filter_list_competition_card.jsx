import React from "react";
import { Users, Clock } from "lucide-react";

export default function Filter_list_competition_card({
  data = [],
  handleclick,
}) {
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="w-full p-4 text-center text-gray-500">
        No competitions available
      </div>
    );
  }
  return (
    <div className="w-full space-y-4">
      {data.map((item, index) => (
        <div
          key={index}
          className="border bg-white rounded-lg shadow-sm p-4 w-full relative flex gap-[.5rem]"
          onClick={() => handleclick(item)}
        >
          <div className="absolute left-0 top-0 h-full w-1 bg-sky-500"></div>

          <div
            className="w-[20%] max-h-[50px] bg-white border-[1px] rounded-sm"
            
          >
            <img
              src={
                item.companylogo ||
                "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/logo2_qfrefr.png"
              }
              alt={item.title || "Competition"}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[30%] flex flex-col flex-grow">
            <div className="flex items-center mb-2">
              <span className="bg-gray-200 text-gray-700 text-[8px] md:text-xs px-2 py-1 rounded-md">
                {item.category || "Case Competition"}
              </span>
            </div>
            <h2 className="text-sky-600 font-[500] text-[12px] md:text-[16px] ">
              {item.title || "Unknown Competition"}
            </h2>
            <p className="text-gray-600 text-[10px] md:text-[12px]">
              {item?.organisation?.name || "Unknown Organizer"}
            </p>
            <div className="flex items-center text-gray-500 text-[10px] md:text-sm mt-2">
              <Users className="mr-1" size={16} />
              <span className="mr-4">{item.registered || "0"} Registered</span>
              <Clock className="mr-1" size={16} />
              <span>{item.timeLeft || "Time not specified"}</span>
            </div>
            <div className="flex gap-2 mt-3">
              {item.tags?.slice(0, 2).map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {item.tags?.length > 2 && (
                <span className="text-gray-500 text-xs">
                  +{item.tags.length - 2}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
