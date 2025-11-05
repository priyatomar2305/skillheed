import React from 'react'

export const Live_card = () => {
  return (
    <div>
        <div className="w-full">
              <div key={index} className="p-4 ">
                <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl">
                  <div className="w-full">
                    <img
                      src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png"
                      className="rounded-t-2xl object-cover"
                    />
                  </div>
                  <div className="p-5 border-[1.5px] rounded-b-2xl">
                    <h2 className="text-[17px] font-bold mb-2">
                      User Experience design for mobile apps & websites
                    </h2>
                    <p className="font-semibold text-gray-500 text-[14px]">
                      Teacher name:{" "}
                      <span className="text-gray-500 text-[13px]">
                        John Doe
                      </span>
                    </p>
                    <p className="font-semibold text-gray-500 text-[14px]">
                      Time:{" "}
                      <span className="text-gray-500 text-[13px]">
                        (3:00 pm - 4:30 pm)
                      </span>
                    </p>
                    <p className="font-semibold text-gray-500 text-[14px]">
                      Duration:{" "}
                      <span className="text-gray-500 text-[13px]">90 mins</span>
                    </p>
                    <button className="bg-sky-700 text-white p-[8px] w-full mt-3 rounded-[0.5rem] hover:bg-sky-800">
                      Live Class
                    </button>
                  </div>
                </div>
              </div>
        </div>
      </div>
  )
}
