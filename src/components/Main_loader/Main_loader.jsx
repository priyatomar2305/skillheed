import React from "react";

export const Main_loader = () => {
  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen">
      <div className="relative flex justify-center items-center">
        <div className="absolute animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-sky-700"></div>
        <img
          src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364059/skillheed_icon_logo_xjwh2v.png"
          className="rounded-full h-22 w-22"
          alt="Loading"
        />
      </div>
      {/* Loading Text */}
      <p className="mt-[3rem] text-gray-600 font-semibold text-lg">Loading...</p>
    </div>
  );
};
