import React from 'react'

export const TopCourse = ({data}) => {
  return (
    <div>
    <div className="w-full">
          <div className="p-4 ">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl">
              <div className="w-full">
                <img
                  src={data.img}
                  className="rounded-t-2xl object-cover"
                />
              </div>
              <div className="p-5 border-[1.5px] rounded-b-2xl">
                <h2 className="text-[17px] font-bold mb-2">
                  {data.title}
                </h2>
                <p className="font-semibold text-gray-500 text-[14px]">
                  {data.description}
                </p>
                <button className="bg-sky-700 text-white p-[8px] w-full mt-3 rounded-[0.5rem] hover:bg-sky-800">
                  View More
                </button>
              </div>
            </div>
          </div>
    </div>
  </div>
  )
}
