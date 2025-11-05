import React, { useState, useEffect, useRef } from "react";
import CountUp from "../../../Home_page/CountUp";

const About_us = ({ stats, description, mapImage }) => {
  const [start, setStart] = useState(false);
  const sectionRef = useRef(null);
  

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStart(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="py-5 mt-10 bg-gradient-to-l from-violet-50 to-sky-300" ref={sectionRef}>
      <div className="px-10">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-700">When we come together, <br /> we are unstoppable</h1>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-sky-600 text-white text-center p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-2"><CountUp end={stat.value} start={start} />{stat.sign}</h2>
              <p className="text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Description and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Paragraphs */}
          <div>
            {description.map((para, index) => (
              <p key={index} className="text-gray-600 mb-4">{para}</p>
            ))}
          </div>

          {/* Right Side - Map */}
          <div className="text-center">
            <img
              src={mapImage}
              alt="Map with Project Numbers"
              className="rounded max-w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About_us;