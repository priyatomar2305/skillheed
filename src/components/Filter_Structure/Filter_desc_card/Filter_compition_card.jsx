import React from "react";
import {
  Calendar,
  Globe,
  MapPin,
  User,
  ExternalLink,
  Heart,
  Clock,
  Eye,
  Users,
  Sparkles,
} from "lucide-react";
import { title } from "process";
export default function Filter_compition_card({selectedData}) {

  return (
    <div className="w-full">
      <div className="bg-white mb-[1rem] rounded-xl p-4 w-full  ">
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div className="flex gap-4">
            <img
              src={selectedData?.companylogo}
              alt="Event"
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-lg font-[500] text-sky-600">
                {selectedData?.title}
              </h2>
              <p className="text-gray-600 text-sm">
                {selectedData?.opportunitySubCategory?.categoryname}
              </p>
            </div>
          </div>
          <ExternalLink className="text-gray-400 cursor-pointer hover:text-gray-600" />
        </div>

        {/* Event Details */}
        <div className="mt-4 space-y-2 text-gray-700 text-sm">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-500" />
            <span>Rooh NSOMASA</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span>
              {selectedData?.location?.location}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span>
              <strong>Updated On:</strong> {selectedData?.updatedAt?.split("T")[0]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-500" />
            <a href="#" className="text-blue-500 hover:underline">
              Official website
            </a>
          </div>
        </div>

        {/* Category Tags */}
        <div className="mt-4">
          <span className="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded-full">
            Dance
          </span>
        </div>

        {/* Footer Section */}
        <div className="mt-4 bg-gray-100 p-3 rounded-lg flex justify-between items-center">
          <span className="text-lg font-medium">Free</span>
          <div className="flex items-center gap-4">
            <Heart className="w-5 h-5 text-gray-500 cursor-pointer hover:text-red-500" />
            <Calendar className="w-5 h-5 text-gray-500 cursor-pointer" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Register
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between bg-white p-4 rounded-lg mb-[1rem]">
        {/* Registration Deadline */}
        <div className="flex  items-center gap-[1rem]">
          <div className="bg-gray-200 p-2 rounded-full">
            <Clock className="w-4 h-4 text-gray-700" />
          </div>
          <div className="w-full">
            <p className="text-gray-600 text-sm mt-2">Registration Deadline</p>
            <p className="text-lg font-semibold">14 days left</p>
          </div>
        </div>

        {/* Impressions */}
        <div className="flex  items-center gap-[1rem]">
          <div className="bg-gray-200 p-2 rounded-full">
            <Eye className="w-4 h-4 text-gray-700" />
          </div>
          <div className="w-full ">
            <p className="text-gray-600 text-sm mt-2">Impressions</p>
            <p className="text-lg font-semibold">13,082</p>
          </div>
        </div>

        {/* Team Size */}
        <div className="flex  items-center gap-[1rem]">
          <div className="bg-gray-200 p-2 rounded-full">
            <Users className="w-4 h-4 text-gray-700" />
          </div>
          <div className="w-full">
            <p className="text-gray-600 text-sm mt-2">Team Size</p>
            <p className="text-lg font-semibold">2 Members</p>
          </div>
        </div>
      </div>

      {/* Eligibility Section */}
      <div className="mb-[1rem] border-l-4 border-yellow-700 p-4 bg-white rounded-lg">
        <h2 className="text-lg font-[500]">Eligibility</h2>
        <div className="flex items-center gap-2 mt-2 text-gray-700">
          <Sparkles className="w-5 h-5 text-gray-500" />
          <p>Everyone can apply</p>
        </div>
      </div>
      <div className="mb-[1rem] border-l-4 border-sky-700 p-4 bg-white rounded-lg">
        <h2 className="text-lg font-[500]">All that you need to know about</h2>
        <div className="flex items-center gap-2 mt-2 text-gray-700">
          <Sparkles className="w-5 h-5 text-gray-500" />
          <p>Everyone can apply</p>
        </div>
      </div>
      <div className="mb-[1rem] border-l-4 border-yellow-700 p-4 bg-white rounded-lg">
        <h2 className="text-lg font-[500]">Rounds And Timelines</h2>
        <div className="flex items-center gap-2 mt-2 text-gray-700">
          <div className="flex items-start gap-4 w-full  p-4">
            {/* Timeline Date Section */}
            <div className="flex flex-col items-center w-[100px]">
              <div className="bg-gray-100 text-sky-700 px-3 py-2 rounded-lg text-center">
                <p className="text-xl font-bold">17</p>
                <p className="text-sm">Feb 25</p>
              </div>
              <div className="w-1 h-full bg-blue-500 mt-1"></div>
            </div>

            {/* Timeline Card Content */}
            <div className="bg-white shadow-md p-4 rounded-xl w-full border">
              {/* Badge Section */}
              <div className="flex items-center gap-2">
                <span className="bg-sky-50 text-gray-700 text-xs px-3 py-2 rounded-lg font-medium">
                  On <span className="text-sky-600 font-semibold">SKillheed</span>
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mt-2">
                Quiz (Elimination Round)
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Participants will face a timed quiz consisting of
                multiple-choice questions focused on financial crises, economic
                policies, and market dynamics. <br />
                The quiz will test basic economic knowledge, historical
                financial crises, and strategic decision-making. <br />
                Shortlisted teams will advance to the next round.
              </p>

              {/* Start & End Time */}
              <div className="flex items-center gap-2 mt-3 text-gray-700 text-sm">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>
                  <strong>Start:</strong> 17 Feb 25, 08:00 PM IST
                </span>
                <span>
                  <strong>End:</strong> 17 Feb 25, 08:30 PM IST
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-[1rem] border-l-4 border-red-700 p-4 bg-white rounded-lg">
        <h2 className="text-lg font-[500]">Important dates & deadlines?</h2>
        <div className="flex items-center gap-2 mt-2 text-gray-700">
          <Sparkles className="w-5 h-5 text-gray-500" />
          <p>Important dates & deadlines?</p>
        </div>
      </div>

      <div className="mb-[1rem] border-l-4 border-sky-700 p-4 bg-white rounded-lg">
        <h2 className="text-lg font-[500]">Contact the organisers</h2>
        <div className="flex items-center gap-2 mt-2 text-gray-700">
          <Sparkles className="w-5 h-5 text-gray-500" />
          <p>Everyone can apply</p>
        </div>
      </div>
    </div>
  );
}