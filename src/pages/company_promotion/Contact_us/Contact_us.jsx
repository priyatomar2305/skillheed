import Contact from "@/components/Contact/Contact";
import React from "react";

export const Contact_us = () => {
  return (
    <div>
      <div className="mt-16 flex flex-col items-center">
        <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/logo2_qfrefr.png" alt="Skillheeed" className="w-[200px] h-[200px] object-contain" />
        <div className="text-center">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            We’ve got an{" "}
            <span className="relative inline-block">
              <span className="z-10 relative">entire</span>
              <svg
                className="absolute -bottom-1 left-0 w-full h-3 z-0"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,10 C30,0 70,0 100,10"
                  stroke="#FBB6CE"
                  strokeWidth="5"
                  fill="none"
                />
              </svg>
            </span>{" "}
            team dedicated
            <br />
            to supporting you and your business
          </h1>

          {/* Subtext */}
          <p className="text-gray-500 mt-4">
            Get help 24/7, with our award-winning support network of payments
            experts.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            {/* <button className="border border-gray-400 text-gray-800 px-5 py-2 rounded-full hover:bg-gray-100 transition">
              📞 Book a call
            </button> */}
            <a href="#contact" className="bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
              Get in touch
            </a>
          </div>
        </div>
      </div>
      <div id="contact">
      <Contact />
      </div>
    </div>
  );
};
