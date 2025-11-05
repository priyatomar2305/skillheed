import React, { useRef, useEffect } from "react";
// import videojs from 'video.js';
// import 'video.js/dist/video-js.css';

import { CheckCircle, Heart, Search } from "lucide-react";

export const Course_video = () => {
  // const videoRef = useRef(null);
  // const playerRef = useRef(null);

  // useEffect(() => {
  //   if (videoRef.current && !playerRef.current) {
  //     playerRef.current = videojs(videoRef.current, {
  //       controls: true,
  //       fluid: true,
  //       responsive: true,
  //       preload: 'auto',
  //       sources: [{
  //         src: 'path/to/your/video.mp4',
  //         type: 'video/mp4',
  //       }],
  //     });
  //   }

  //   return () => {
  //     if (playerRef.current) {
  //       playerRef.current.dispose();
  //       playerRef.current = null;
  //     }
  //   };
  // }, []);

  const chapters = [
    { id: 1, title: "Course Overview" },
    { id: 2, title: "Introduction & Create Document" },
    { id: 3, title: "Add Text Lines & Re-positioning" },
    { id: 4, title: "Creating Text", duration: "64 Min" },
    { id: 5, title: "How To Create Different Shapes" },
    { id: 6, title: "How To Import Image" },
    { id: 7, title: "Final Touches To Finish" },
  ];

  return (
    <div className="flex flex-col overflow-hidden md:pb-0 pb-20">
      <div className="flex flex-col md:flex-row space-y-4 md:space-x-4 md:max-h-[90vh] overflow-hidden">
        {/* Video Player Section */}
        <div className="w-full md:w-2/3 p-3 overflow-auto">
          <div className="w-full bg-slate-200 h-[500px] rounded-3xl">
            {/* <video ref={videoRef} className="video-js vjs-big-play-centered w-full h-full" /> */}
          </div>
          <div className="mt-2 sm:mt-4">
            <div className="w-full bg-slate-200  rounded-3xl p-2.5 mt-2">
              <div className="flex items-center flex-wrap justify-center  md:justify-between  p-4 rounded-lg text-black">
                {/* Profile Section */}
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364008/Usericon_gwxsz8.png" // Replace with actual image
                      alt="Profile"
                      className="w-12 h-12 rounded-full"
                    />
                    <CheckCircle className="absolute bottom-0 right-0 w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-1">
                      <span className="font-semibold text-lg">
                        Andy William
                      </span>
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      1,980,893 subscribers
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-3 mt-2 sm:mt-0">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-700 rounded-md text-white">
                    <Heart className="w-4 h-4 text-white" />
                    <span>Share</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-red-500 rounded-md text-white">
                    <Heart className="w-4 h-4 text-white" />
                    <span>Liked</span>
                  </button>
                </div>
              </div>
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
              Basic how to ride your skateboard comfortably and Basic Equipment
              to play skateboard safely
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Related Videos Section */}
        <div className="w-full md:w-1/3 p-3">
          <div className="bg-slate-200 w-full h-[50%] rounded-3xl p-4 mb-6">
            {/* Search Input with Icon */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search Chapter"
                className="w-full p-2 pl-10 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            {/* Scrollable Chapter List */}
            <div className="max-h-[220px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
              <ul className="space-y-2">
                {chapters.map((chapter, index) => (
                  <li
                    key={chapter.id}
                    className={`flex flex-col p-3 rounded-lg border ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-100"
                    } hover:bg-gray-300 transition duration-200`}
                  >
                    <span className="font-semibold text-lg">
                      {chapter.id}. {chapter.title}
                    </span>
                    <span className="text-gray-600 text-sm"></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-200 w-full h-[45%] rounded-3xl p-4">
            <h3 className="text-lg sm:text-xl font-bold mb-3">Course Videos</h3>

            {/* Scrollable Container */}
            <div className="max-h-[220px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 space-y-4">
              {[1, 2, 3, 4, 5].map((item, index) => (
                <div
                  key={index}
                  className="flex space-x-4 p-2 rounded-lg hover:bg-gray-300 transition duration-200"
                >
                  <img
                    src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png"
                    alt="Thumbnail"
                    className="w-24 h-16 sm:w-28 sm:h-18 md:w-32 md:h-20 rounded-lg"
                  />
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base">
                      {index % 2 === 0
                        ? "Prepare for your first skateboard jump"
                        : "Tips to playing skateboard on the ramp"}
                    </h4>
                    <p className="text-xs text-gray-600">Jordan Wise</p>
                    <p className="text-xs text-gray-600">
                      125,808 views • 2 days ago
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
