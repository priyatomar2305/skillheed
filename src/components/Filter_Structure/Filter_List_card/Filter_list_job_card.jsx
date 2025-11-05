import React from "react";
import { Users, Clock } from "lucide-react";

export default function Filter_list_job_card({ data = [], handleclick }) {
 
  return (
    <>
      {data.map((job, index) => (
        <div
          key={index}
          className="border cursor-pointer bg-white mt-3 rounded-lg shadow-sm p-4 w-full relative flex gap-[.5rem]"
          onClick={()=>handleclick(job)}
        >
          <div className="absolute left-0 top-0 h-full w-1 bg-sky-500"></div>

          <div className="w-[80px] h-[50px] bg-white border-[1px] rounded-sm">
            <img
              src={job.govtavtar || job.job_logo}
              alt="Job Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full">
            <div className="flex items-center mb-2">
              <span className="bg-gray-200 text-gray-700 text-[10px] capitalize md:text-xs px-2 py-1 rounded-md">
                {job.examorganization || job.job_type}
              </span>
            </div>
            <h2 className="text-sky-600 font-[500] text-[14px] md:text-[16px]">
              {job.govtjobtittle || job.title}
            </h2>
            <p className="text-gray-600 text-[12px] md:text-sm">
              {
                `${job?.govtjobDes?.slice(0, 70) || job.description.detailed.slice(0, 70)}...`
              }
            </p>
            <div className="flex items-center text-gray-500 text-[10px] md:text-sm mt-2">
              <Users className="mr-1" size={16} />
              <span className="mr-4">{job.registered || "40"} Registered</span>
              <Clock className="mr-1" size={16} />{" "}
              <span>{job.timeLeft || "1 day left"}</span>
            </div>
            <div className="flex gap-2 mt-3">
              {job.tags?.map((tag, i) => (
                <span
                  key={i}
                  className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
