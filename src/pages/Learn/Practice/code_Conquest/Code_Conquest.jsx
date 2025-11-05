import React, { useEffect, useState } from "react";
import Leaderboard from "../Leaderboard/Leaderboard";
import { Search, Shuffle } from "lucide-react";
import { postapi } from "@/Api/PostApi";
import { useNavigate } from "react-router-dom";

const filterData = {
  status: ["All", "Unsolved", "Attempted", "Solved"],
  problemCategory: [
    "Algorithm",
    "Data Structure",
    "Database",
    "Mathematics",
    "Greedy",
    "Dynamic Programming",
    "Graph Theory",
    "String",
    "Bit Manipulation",
  ],
  topic: [
    "Arrays",
    "Linked List",
    "Stack",
    "Queue",
    "Binary Tree",
    "Binary Search Tree",
    "Graph",
    "Sorting",
    "Searching",
    "Recursion",
    "Bitwise Operations",
    "Heap",
    "Trie",
    "Hashing",
    "Sliding Window",
    "Two Pointers",
    "Backtracking",
    "Divide and Conquer",
    "Greedy Algorithms",
    "Dynamic Programming",
    "Number Theory",
  ],
  difficulty: ["Easy", "Medium", "Hard", "Expert"],
};

const getDifficultyClass = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case "easy":
      return "text-green-500";
    case "medium":
      return "text-sky-700";
    case "hard":
      return "text-red-500";
    default:
      return "text-gray-500";
  }
};

export default function Code_Conquest() {
  const [code_conquest, setcode_conquest] = useState([]);
  const [activeTab, setActiveTab] = useState("code");
  const tabs = ["filter", "code", "rank"];
  const navigate = useNavigate();

  const fetchdata = async () => {
    try {
      const data = await postapi("get/practice/challanges", {
        challange_type: "code_conquest",
      });
      setcode_conquest(data);
    } catch (error) {
      throw error;
    }
  };

  const handleNavigate = (id) =>{
    const title = "code_conquest";
    const type = "coding";
    navigate(`/code_editor/${type}/${title}/${id}`);
  }


  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <>
      {/* Mobile Tab Navigation */}
      <div className="flex justify-center w-full md:hidden">
        <nav className="flex space-x-8 border-b w-full  justify-evenly border-gray-300">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative p-4 text-sm font-medium capitalize transition-all duration-300 
              ${activeTab === tab
                  ? "text-blue-600 after:absolute after:left-0 after:bottom-0 after:h-1 after:w-full after:bg-blue-600"
                  : "text-gray-500 hover:text-gray-700"
                }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="w-full flex flex-col md:flex-row items-start h-[calc(100vh-80px)] px-[2rem] pt-[1rem] max-md:px-[1rem]">
        <div
          className={`w-full md:w-[20%] h-full p-2 ${activeTab === "filter" ? "block" : "hidden md:block"
            }`}
        >
          <div className="border w-full p-2 rounded-sm h-full flex flex-col">
            <div className="flex-shrink-0">
              <p className="text-gray-700 text-[12px]">Coding Challenges</p>
              <p className="text-gray-700 mt-1.5">Challenges Filter</p>
              <p className="text-gray-700 mt-1.5 text-[10px]">
                Embark on a coding journey to achieve mastery in programming!
              </p>
            </div>

            {/* Scrollable Filter Section */}
            <div className="flex-grow overflow-auto min-h-0 mt-4">
              <div className="p-4 border rounded-sm">
                {Object.entries(filterData).map(([category, values]) => (
                  <div key={category} className="mb-4">
                    <h4 className="text-sm text-gray-800 border-b pb-2 capitalize">
                      {category.replace(/([A-Z])/g, " $1").trim()}
                    </h4>
                    <div className="mt-3 space-y-2">
                      {values.map((value, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`${category}-${value}`}
                            className="w-3 h-3 accent-blue-600 cursor-pointer"
                          />
                          <label
                            htmlFor={`${category}-${value}`}
                            className="text-gray-700 text-[14px] cursor-pointer"
                          >
                            {value}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Code Section */}
        <div
          className={`w-full md:w-[55%] h-full p-2 ${activeTab === "code" ? "block" : "hidden md:block"
            }`}
        >
          <div className="w-full p-2 rounded-sm h-full flex flex-col">
            {/* Header Section (Static) */}
            <div className="flex-shrink-0">
              <div className="flex max-sm:flex-col items-center justify-between mb-3 gap-3">
                <button className="border py-2 px-4 flex max-sm:w-full items-center text-center justify-center gap-2 rounded-full shadow text-[14px] text-gray-500">
                  <Shuffle className="w-4 h-4" /> Pick Random
                </button>
                <div className="flex items-center border gap-2 p-2 max-sm:w-full rounded-full text-[14px] max-md:w-[50%] shadow w-full sm:w-auto">
                  <Search className="text-gray-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search code question"
                    className="outline-0 w-full sm:w-auto"
                  />
                </div>
              </div>
            </div>

            {/* Scrollable Content Section */}
            <div className="flex-grow overflow-auto min-h-0 p-4 border-t max-sm:p-1">
              {/* Scrollable Table for Larger Screens */}
              <table className="w-full min-w-[600px] hidden sm:table">
                <thead className="text-gray-700 bg-sky-50 uppercase text-sm font-semibold">
                  <tr>
                    <th className="px-6 py-3 text-left border-b">Problem</th>
                    <th className="px-6 py-3 text-left border-b">Difficulty</th>
                    <th className="px-6 py-3 text-left border-b">Points</th>
                    <th className="px-6 py-3 text-left border-b">Action</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {code_conquest.map((item, index) => (
                    <tr
                      className="hover:bg-gray-50 hidden sm:table-row"
                      key={index}
                    >
                      <td className="px-6 py-3 border-b text-[14px]">
                        {item.name}
                      </td>
                      <td
                        className={`px-6 py-3 border-b font-medium capitalize text-[12px] ${getDifficultyClass(
                          item.difficulty
                        )}`}
                      >
                        {item.difficulty}
                      </td>
                      <td className="px-6 py-3 border-b text-gray-500 text-[12px]">
                        0/100
                      </td>
                      <td className="px-6 py-3 border-b">
                        <button className="px-4 py-1 text-black border bg-transparent rounded-lg text-sm font-medium hover:bg-gray-200 cursor-pointer transition duration-200" onClick={()=>handleNavigate(item?._id)}>
                          Solve
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile View: Card Layout */}
              <div className="sm:hidden flex flex-col gap-3">
                {code_conquest.map((item, index) => (
                  <div
                    key={index}
                    className="border p-3 flex  flex-col items-start justify-between rounded-md shadow-sm"
                  >
                    <h4 className="text-[16px] font-semibold">{item.name}</h4>
                    <div className=" flex justify-between text-[1rem] items-center w-full">
                      <div className="mb-2">
                        <p
                          className={`text-[14px] capitalize font-medium ${getDifficultyClass(
                            item.difficulty
                          )}`}
                        >
                          {item.difficulty}
                        </p>
                        <p className="text-gray-500 text-[12px]">
                          Points: 0/100
                        </p>
                      </div>
                      <button className="mt-2 px-4 py-1 text-black border bg-transparent rounded-lg text-sm font-medium hover:bg-gray-200 cursor-pointer transition duration-200">
                        Solve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Leaderboard Section */}
        <div
          className={`w-full md:w-[25%] h-full p-2 ${activeTab === "rank" ? "block" : "hidden md:block"
            }`}
        >
          <Leaderboard />
        </div>
      </div>
    </>
  );
}
