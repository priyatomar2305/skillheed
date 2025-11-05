import Contact from "@/components/Contact/Contact";
import React from "react";
import { useParams } from "react-router-dom";

export const UnderDevelopmentPage = () => {
  const { title } = useParams();
  return (
    <div>
      <div className="mt-0 md:mt-16 flex flex-col items-center">
        <img
          src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/logo2_qfrefr.png"
          alt="Skillheeed"
          className="w-[200px] h-[120px] object-contain"
        />
        <div className="text-center">
          {/* Heading */}
          <h1 className="text-[16px] md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="relative inline-block capitalize">{title}</span> is currently{" "}
            <span className="relative inline-block">
              <span className="z-10 relative">under</span>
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
            development
            <br />
            More exciting features are on the way!
            <br />
            <span className="text-[14px] md:text-[22px]"> For More Info, please reach out to us.</span>
          </h1>

          {/* Subtext */}
          <p className="text-gray-500 mt-4">
            We're working hard to bring you the full experience. Stay tuned for
            updates!
          </p>
          

          {/* Buttons */}
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <a
              href="#contact"
              className="bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition"
            >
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
