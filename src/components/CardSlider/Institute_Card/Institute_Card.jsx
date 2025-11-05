import React from "react";
import { Star } from "lucide-react";
import { useNavigate} from "react-router-dom";

export const Institute_Card = ({ data }) => {

  const navigate = useNavigate();

  const handleCourseClick = () => {
    navigate(`/institute/overview/${data.id}`);
  }

  return (
    <div className="w-70 max-w-sm mx-auto pb-2">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="relative">
          <img
            src={data.img}
            alt="Web Development Course"
            className="w-full h-38 object-cover"
          />
        </div>

        <div className="p-3">
          <h2 className="font-bold text-lg text-gray-900 line-clamp-2 hover:line-clamp-none transition-all duration-300">
            {data.title}
          </h2>

          <p className="text-sm text-gray-600 mt-1 h-[70px]   overflow-hidden">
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

          <button className="mt-2 w-full bg-sky-700 hover:bg-transparent hover:text-sky-700 hover:border border-sky-700 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          onClick={handleCourseClick}
          >
            Start Learning
          </button>
        </div>
      </div>
    </div>
  );
};
