import React, { useEffect, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { postapi } from "@/Api/PostApi";
import { useParams } from "react-router-dom";
import { Save } from "lucide-react";
import {
  File,
  Briefcase,
  AtSign,
  Heart,
  Building2,
  HandCoins,
} from "lucide-react";

export default function Job_preview() {
  const [privateJobs, setPrivateJobs] = useState({});
  const { id } = useParams();
  const getPrivateJob = async () => {
    try {
      const response = await postapi("private/jobs/byid", { id: id });
      setPrivateJobs(response);
      return response;
    } catch (error) {
      throw new Error(error);
    }
  };

  useEffect(() => {
    getPrivateJob();
  }, []);

  return (
    <div>
      <div className="mt-7 max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Top Section with Gradient */}
        <div className="h-32 bg-gradient-to-r from-green-300 via-yellow-400 to-orange-500"></div>
        <div className="rounded-lg  shadow-lg bg-white p-4 -mt-16  mx-4 w-[90px] h-[90px] flex items-center justify-center">
          <img
            src={privateJobs?.organization?.logo_url}
            alt="Microsoft Logo"
            className="w-full h-full  object-contain"
          />
        </div>
        {/* Job Details */}
        <div className="p-4  flex items-center justify-between">
          {/* Left Side - Logo & Text */}
          <div className="flex  items-center space-x-4">
            {/* Company Logo */}

            {/* Job Info */}
            <div className="ml-4">
              <h2 className="text-lg font-semibold">
                {privateJobs?.title}
              </h2>
              <p className="text-gray-500">{privateJobs?.organization?.name}</p>
              <p className="text-gray-400 text-sm">
                {privateJobs?.location?.map((item, index) => (
                  <span key={index}>
                    {item.city}, {item.state}, {item.country}
                    {index !== privateJobs.location.length - 1 && ", "}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Right Side - Buttons */}
          <div className="flex   m-8 space-x-3">
            <button className="text-gray-500 mr-6 m-2  text-sm">
              <Heart />
            </button>
            <button className="bg-sky-700 text-white w-32 px-4 py-1 rounded-full text-sm">
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Container Section (Unchanged) */}
      <div className="w-[67%] mx-auto mt-8 mb-8 grid grid-cols-1 md:grid-cols-[68%_30%] gap-6">
        {/* Box 1 - Job Description */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold">
            <div dangerouslySetInnerHTML={{ __html: privateJobs?.description?.brief }} />
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            {privateJobs?.description?.detailed}
          </p>

          {/* Responsibilities Section */}
          <h3 className="text-lg font-semibold mb-2.5 mt-4">
            Responsibilities:
          </h3>
          <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
            <li>{privateJobs?.description?.responsibilities}</li>
          </ul>

          {/* Skills Section */}
          <h3 className="text-lg font-semibold mt-4">Skills:</h3>
          <div className="flex space-x-2 mt-2">
            {privateJobs?.requirements?.skills?.map((skills) => (
              <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                {skills.name}
              </span>
            ))}
          </div>
        </div>

        {/* Box 2 - Salary & Job Info */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl flex items-center gap-1 font-bold">
            <HandCoins />
            {privateJobs?.salary?.min_salary}
            {" ~ "}
            {privateJobs?.salary?.max_salary}{" "}
          </h2>
          <p className="text-gray-500 text-sm">Avg. salary</p>

          {/* Job Information */}
          <div className="mt-4 space-y-4">
            <div className="flex items-center space-x-3">
              <File className="w-5 h-5 text-gray-500" />
              <div className="flex-col items-center">
                <span className="font-semibold">{privateJobs?.title}</span>
                <p className="text-gray-500 text-sm">Industry</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Briefcase className="w-5 h-5 text-gray-500" />
              <div className="flex-col items-center">
                <span className="font-semibold">{privateJobs?.job_type}</span>
                <p className="text-gray-500 text-sm">Employment Type</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <File className="w-5 h-5 text-gray-500" />
              <div className="flex-col items-center">
                <span className="font-semibold">
                  {privateJobs?.organization?.industry}
                </span>
                <p className="text-gray-500 text-sm">Job Functions</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <AtSign className="w-5 h-5 text-gray-500" />
              <div className="flex-col items-center">
                <span className="font-semibold">
                  {privateJobs?.organization?.contact?.email}
                </span>
                <p className="text-gray-500 text-sm">Contact Email</p>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <p className="text-gray-400 text-sm mt-6">
            My new car is sexy. Melbourne Red color, interior is nice.
          </p>
        </div>
        {/* Box 3 - About Company */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold">About Company</h2>
          <div className="flex items-center mt-4">
            <img
              src={privateJobs?.organization?.logo_url}
              alt="Microsoft"
              className="w-10 h-10 rounded-full"
            />
            <div className="ml-3">
              <h3 className="font-semibold">Microsoft</h3>
              <p className="text-gray-420 gap-1 flex items-center text-xs">
                <Building2 />
                {privateJobs?.organization?.company_size}
                {", "}
                {privateJobs?.organization?.industry}
              </p>
            </div>
          </div>
          <p className="text-gray-600 text-sm mt-4">
            {privateJobs?.organization?.description}
          </p>

          {/* Latest Activity */}
          <h3 className="text-lg font-semibold mt-4">Latest activity</h3>
          <div className="bg-gray-100 p-4 rounded-lg flex items-center mt-2">
            <img
              src={privateJobs?.organization?.logo_url}
              alt="Activity"
              className="w-14 h-14 rounded-md"
            />
            <div className="ml-3">
              <h4 className="text-sm font-semibold">
                How do I cancel my reservation for a stay?
              </h4>
              <p className="text-gray-500 text-xs">
                You can cancel a reservation any time before or during your
                trip.
              </p>
            </div>
          </div>
        </div>

        {/* Box 4 - Latest Jobs */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold">Latest Jobs</h2>
          <p className="text-gray-500 text-sm">96 jobs</p>

          {/* Job Listings */}
          <div className="mt-4 space-y-3">
            <div>
              <h3 className="font-semibold text-sm">
                Crisis Intervention Specialist
              </h3>
              <p className="text-gray-500 text-xs">Microsoft Inc. • London</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm">Virtual Scheduler</h3>
              <p className="text-gray-500 text-xs">Microsoft Inc. • New York</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm">Patient Care Advocate</h3>
              <p className="text-gray-500 text-xs">
                Microsoft Inc. • Washington
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-sm">
                Medical Assistant Instructor
              </h3>
              <p className="text-gray-500 text-xs">Microsoft Inc. • Atlanta</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm">
                Crisis Intervention Specialist
              </h3>
              <p className="text-gray-500 text-xs">Microsoft Inc. • London</p>
            </div>
          </div>

          {/* View More Jobs Button */}
          <button className="bg-black text-white px-4 py-2 rounded-lg text-sm w-full mt-4">
            See all jobs from Microsoft
          </button>
        </div>
      </div>
    </div>
  );
}
