import React from "react";
import { FaStar } from "react-icons/fa";

export const Tutor_card = ({ data }) => {
  return (
    <div>
      <div className="w-full">
        <div className="p-3">
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl">
            <div className="w-full h-20">
              <img
                src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740378776/tutorbg_pwdzr0.png"
                className="rounded-t-2xl object-cover h-20 w-full"
              />
            </div>
            <div className="w-full mx-auto pl-22">
              <img
                src={data.img}
                alt=""
                className="rounded-[20rem] w-26 h-26 absolute bg-sky-200 top-9 object-fill"
              />
            </div>
            <div className="p-5 rounded-b-2xl">
              <h2 className="text-[17px] font-semibold flex justify-center gap-2 mt-8">
                {data.title}
                <span className="flex items-center gap-1 font-normal text-[15px]">
                  <FaStar color="orange" />
                  5.0
                </span>
              </h2>
              <p className="mb-5 text-[14px] text-center w-55 pl-5">
                A Right Mentor can be a game changer for your carrer!
              </p>
              <div className="bg-sky-100 w-full p-2 text-center rounded text-[15px] h-max mb-2">
                {data.description}
              </div>
              <div className="flex justify-between gap-2 w-auto h-max text-center text-[15px]">
                <span className="bg-sky-100 p-2 rounded">Java</span>
                <span className="bg-sky-100 p-2 rounded">React</span>
                <span className="bg-sky-100 p-2 rounded">Spring Boot</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
