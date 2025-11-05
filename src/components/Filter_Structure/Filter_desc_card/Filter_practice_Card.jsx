import React from "react";
import { Star, Clock, Heart, Crown,Briefcase, FileText,CheckCircle, HelpCircle, ListChecks, Newspaper, Handshake, LaptopMinimalCheck, SquareChartGantt } from "lucide-react";
export default function Filter_practice_Card({selectedData}) {

  if(!selectedData) return null
  const takeaways = [
    { icon: <Briefcase className="w-6 h-6 text-gray-600" />, text: "Learn from Industry Leaders" },
    { icon: <FileText className="w-6 h-6 text-gray-600" />, text: "Featured listing of Resume" },
    { icon: <Clock className="w-6 h-6 text-gray-600" />, text: "Duration of the Course - 15 hours | 3 weeks" },
    { icon: <HelpCircle className="w-6 h-6 text-gray-600" />, text: "Doubt-Clearing Support" },
    { icon: <Newspaper className="w-6 h-6 text-gray-600" />, text: "Industry Recognised Certificate" },
    { icon: <ListChecks className="w-6 h-6 text-gray-600" />, text: "Industry aligned Projects" },
    { icon: <Handshake className="w-6 h-6 text-gray-600" />, text: "Personalised Career Coaching" },
    { icon: <LaptopMinimalCheck className="w-6 h-6 text-gray-600" />, text: "Case Study-Based Learning" },
    { icon: <ListChecks className="w-6 h-6 text-gray-600" />, text: "Unique Industry-Led Content" },
    { icon: <SquareChartGantt className="w-6 h-6 text-gray-600" />, text: "100+ Practical Hands-On Exercises and Assignments" },
  ];


  const items = [
    {
      text: "Master Data Structures and Algorithms (DSA) in C++ to excel in job interviews and preliminary assessments.",
      color: "text-pink-500 bg-pink-100",
    },
    {
      text: "Learn essential problem-solving techniques and algorithmic thinking to tackle coding challenges effectively.",
      color: "text-yellow-500 bg-yellow-100",
    },
    {
      text: "Gain hands-on experience with C++ programming and boost your confidence to crack technical interviews and assessments.",
      color: "text-purple-500 bg-purple-100",
    },
  ];
  return (
    <div className="w-full">
      <div className=" rounded-lg  p-6 w-full bg-white mb-[1rem]">
        <div className="flex justify-between items-start">
          <div className="flex flex-col flex-grow">
            <div className="flex items-center mb-2 space-x-2">
              <span className="flex items-center bg-green-100 text-green-700 text-xs px-2 py-1 rounded-md">
                <Star className="w-4 h-4 mr-1" /> 5
              </span>
              <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-md">
                ✔ CPP
              </span>
            </div>
            <h2 className="text-black font-semibold text-xl">{selectedData?.coursename}</h2>
            <div className="flex items-center text-gray-500 text-sm mt-1">
              <Clock className="w-4 h-4 mr-1" /> <span>12 Sessions</span>
            </div>
          </div>

          <div className="w-50 h-28 rounded-lg bg-amber-300">
            <img
              src={selectedData?.courseavatar}
              alt="DSA in Cpp"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex justify-between items-center mt-4 border-t pt-4">
          <Heart className="w-6 h-6 text-gray-500 cursor-pointer" />
          <button className="flex items-center bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-semibold">
            <Crown className="w-4 h-4 mr-2" /> Enroll Now
          </button>
        </div>
      </div>

      <div className="rounded-lg  p-6 w-full bg-white mb-[1rem]">
        <p className="text-gray-700 font-semibold text-lg">About This Course</p>
        <p>{selectedData.description}</p>
      </div>
      <div className="rounded-lg  p-6 w-full bg-white mb-[1rem]">
        <p className="text-gray-700 font-semibold text-lg">
          About This Course Instution
        </p>
        <p>{selectedData.description}</p>
      </div>
      <div className="rounded-lg  p-6 w-full bg-white mb-[1rem]">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {takeaways.map((item, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg"
            >
              <div className="bg-white p-2 rounded-lg shadow-sm">
                {item.icon}
              </div>
              <span className="text-gray-700 text-sm font-medium">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-lg p-6   mb-[1rem]">
        <h2 className="text-xl font-semibold text-black mb-1">
          Career Growth Prospects After The Completion of This Course
        </h2>
        <p className="text-gray-500 text-sm mb-4">
          Cracking Job Interviews and Preliminary assessments
        </p>
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-start p-4 border rounded-full"
            >
              <div
                className={`w-10 h-8 mr-3 rounded-full ${item.color} flex justify-center items-center`}
              >
                <CheckCircle
                  className={`w-4 h-4  rounded-full ${item.color}`}
                />
              </div>
              <p className="text-gray-700 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
