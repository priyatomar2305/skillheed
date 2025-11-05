import React, { useEffect, useState } from "react";
import Leaderboard from "../LeaderBoard/Leaderboard";
import { ChevronDown, ChevronUp } from "lucide-react";
import { postapi } from "@/Api/PostApi";
import { useNavigate } from "react-router-dom";

const days = Array.from({ length: 100 }, (_, i) => i + 1);

export default function Coding_Challangess() {
  const [activeTab, setActiveTab] = useState("code");
  const [openIndex, setOpenIndex] = useState(null);
  const [daysData, setDaysData] = useState([]);
  const [activeProblem, setActiveProblem] = useState();
  const navigate = useNavigate();

  const fetchdata = async () => {
    try {
      const data = await postapi("get/practice/challanges", {
        challange_type: "100_days_code_conquest",
      });
      setDaysData(data);
    } catch (error) {
      throw new Error(error);
    }
  };

  const handleNavigate = (quesId,dayId) =>{
    navigate(`/code_editor/100_days_code_conquest/${quesId}/${dayId}`);
  }
  
  useEffect(() => {
    fetchdata();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="flex justify-center w-full md:hidden ">
        <nav className="flex space-x-8 border-b w-full  justify-evenly border-gray-300">
          {["Progress", "code", "rank"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative p-4 text-sm font-medium capitalize transition-all duration-300 
              ${
                activeTab === tab
                  ? "text-blue-600 after:absolute after:left-0 after:bottom-0 after:h-1 after:w-full after:bg-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Layout */}
      <div className="w-full  flex flex-col md:flex-row items-start h-[calc(100vh-80px)] px-[2rem] max-md:px-[1rem] mt-2">
        <div
          className={`w-full md:w-[20%] h-full p-2 md:block ${
            activeTab === "Progress" ? "block" : "hidden md:block"
          }`}
        >
          <div className="border w-full p-2 rounded-sm h-full flex flex-col">
            <p className="text-gray-700 text-[12px]">Current Progress</p>
            <p className="text-gray-700 mt-1.5">Days 0/100 Completed</p>
            <p className="text-gray-700 mt-1.5 text-[10px]">
              Embark on a 100-day coding journey to achieve mastery in
              programming!
            </p>
            {/* Scrollable area */}
            <div className="flex-grow overflow-auto mt-[1rem] min-h-0">
              {days.map((day) => (
                <div
                  key={day}
                  className="flex items-center border-b py-3 gap-1"
                >
                  <p className="text-[12px]">Day:{day}</p>
                  <div className="bg-gray-200 overflow-hidden w-full h-2 rounded-md">
                    <div
                      className="h-full bg-sky-600 rounded-md"
                      style={{ width: `${day}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`w-full md:w-[55%] h-full p-2 md:block ${
            activeTab === "code" ? "block" : "hidden md:block"
          }`}
        >
          <div className="h-full flex flex-col">
            <div className="flex-grow overflow-auto min-h-0">
              {daysData.map((item, index) => (
                <div key={index} className="border rounded-lg shadow-sm mb-4">
                  <div
                    className="flex justify-between items-center p-4 cursor-pointer"
                    onClick={() => toggleOpen(index)}
                  >
                    <div>
                      <h3 className="text-sm font-semibold">Day {item.days}</h3>
                      <p className="text-gray-500 text-[12px]">{item.title}</p>
                    </div>
                    {openIndex === index ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                  {openIndex === index && (
                    <div className="p-4 border-t">
                      <div className="w-full overflow-x-auto">
                        <table className="min-w-full">
                          <thead className="text-gray-700 uppercase text-sm font-semibold bg-gray-100">
                            <tr>
                              <th className="px-4 py-3 text-left border-b">
                                Name
                              </th>
                              <th className="px-4 py-3 text-left border-b">
                                Difficulty
                              </th>
                              <th className="px-4 py-3 text-left border-b">
                                Points
                              </th>
                              <th className="px-4 py-3 text-left border-b">
                                Action
                              </th>
                            </tr>
                          </thead>
                          <tbody className="text-gray-700">
                            {item.question.map((challenge, idx) => (
                              <tr key={idx} className="hover:bg-gray-50">
                                <td className="px-4 py-3 border-b text-sm md:text-base">
                                  {challenge.name}
                                </td>
                                <td className="px-4 py-3 border-b text-green-600 font-medium text-sm md:text-base">
                                  {challenge.difficulty}
                                </td>
                                <td className="px-4 py-3 border-b text-gray-500 text-sm md:text-base">
                                  0/100
                                </td>
                                <td className="px-4 py-3 border-b">
                                  <button className="px-3 py-1 text-black border bg-transparent rounded-md text-xs md:text-sm font-medium hover:bg-gray-200 transition duration-200" 
                                  onClick={()=>handleNavigate(item?._id,challenge?._id)}>
                                    Solve
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`w-full md:w-[25%] h-full p-2 md:block ${
            activeTab === "rank" ? "block" : "hidden md:block"
          }`}
        >
          <Leaderboard />
        </div>
      </div>
    </>
  );
}
