import React from 'react'
import { FaUserAlt, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { MoveRight } from 'lucide-react';

export const Govt_Card = ({ data }) => {
    return (
        <div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden w-70 mx-auto border border-gray-200 mb-2">
                <img
                    src={data.img}
                    alt="UX Design Class"
                    className="w-full h-38 object-cover"
                />
                <div className="p-4 space-y-1">
                    <h3 className="text-lg font-semibold text-gray-800 leading-snug">
                        {data.title}
                    </h3>
                    <p>{data.description}</p>

                    <div className="flex justify-between text-gray-500 text-sm pt-3 border-t border-b border-gray-100">
                        {/* <div className="flex items-center gap-1">
                            <FaUserAlt className="text-gray-400" />
                            <span>8/10</span>
                        </div> */}
                        <div className="flex items-center gap-1">
                            <FaCalendarAlt className="text-gray-400" />
                            <span>{data.lastdate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <FaMapMarkerAlt className="text-gray-400" />
                            <span>{data.location}</span>
                        </div>
                    </div>
                    <button className="flex text-blue-400 font-semibold cursor-pointer mt-4 ml-auto">
                        View more<MoveRight className='transition-all duration-300 transform hover:scale-145 ml-3' />
                    </button>
                </div>
            </div>
        </div>
    )
}
