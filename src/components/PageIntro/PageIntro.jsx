import React from "react";
import "./PageIntro.scss";
import { useNavigate } from "react-router-dom";

const PageIntro = ({ introData }) => {
  const navigate = useNavigate();

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={index < rating ? "text-yellow-400" : "text-gray-300"}
      >
        ⭐
      </span>
    ));
  };

  const handleclick = (link) => {
    navigate(`${link}`);
  };

  return (
    <div className="py-16 px-8 md:px-20 flex flex-col md:flex-row items-center relative page-intro-23">
      {/* Left Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <div
          className="text-4xl font-bold mt-3 leading-tight"
          dangerouslySetInnerHTML={{ __html: introData.title }}
        ></div>

        <div
          className="mt-3 text-sm"
          dangerouslySetInnerHTML={{ __html: introData.description }}
        ></div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 mt-6">
          {introData?.buttons?.map((button, index) => (
            <button
              key={index}
              className={`flex items-center ${button.bgClass} px-5 py-4 cursor-pointer rounded-full space-x-2`}
              onClick={() => handleclick(button.action)}
            >
              {button.icon} <span>{button.text}</span>
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex space-x-6 mt-8">
          {introData?.stats?.map((stat, index) => (
            <div key={index}>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Image */}
      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
        <div className="custom-image-container">
          <img
            src={introData?.imageSrc}
            alt="Person"
            className="custom-image"
          />
          <div className="absolute inset-0 opacity-20 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default PageIntro;
