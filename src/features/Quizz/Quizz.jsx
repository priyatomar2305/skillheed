import React, { useState, useEffect } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaList,
  FaSignOutAlt,
} from "react-icons/fa";
import { useParams } from "react-router";
import { postapi } from "@/Api/PostApi";


export default function Quizz() {
  const { id, parentid, typo } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [time, setTime] = useState(600);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [data, setData] = useState({});

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime > 0 && !isSubmitted) {
          return prevTime - 1;
        } else if (prevTime === 0 && !isSubmitted) {
          setIsSubmitted(true);
          return 0;
        }
        return prevTime;
      });
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isSubmitted]);

  const fetchdata = async () => {

    const payload = { type: [typo], institute_id:parentid, quiz_id:id };
    try {
      const response = await postapi('/Institution/quize_data' , payload)
      setData(response);
      setQuizQuestions(response?.quiz_questions);
      setCurrentQuestion(0);
      setSelectedAnswer("");
      setTime(600);

      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleNextQuestion = () => {
    setSelectedAnswer("");
    setCurrentQuestion((prev) => Math.min(prev + 1, quizQuestions.length - 1));
  };

  const handlePreviousQuestion = () => {
    setCurrentQuestion((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };
  useEffect(() => {
    fetchdata();
  }, []);


  return (
    <div className="w-full p-4 flex flex-col gap-6">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-8rem)]">
          <h2 className="text-lg text-gray-600">Loading...</h2>
          <div className="flex items-center justify-center">
            <div className="loader"></div>
          </div>
          <p className="text-gray-500">Please wait while we load the {typo}.</p>
        </div>
      ) : (
        <div>
          <header className="flex items-center border-b border-gray-400 py-2">
            <div className="flex flex-col ml-4">
              <h2 className="text-lg text-gray-600">{data.quiz_name}</h2>
            </div>
            <div className="ml-auto flex items-center gap-4">
              <span className="text-gray-500">
                Time remaining: {Math.floor(time / 60)}:
                {String(time % 60).padStart(2, "0")}
              </span>
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-gray-700">
                <FaSignOutAlt className="mr-2" /> Exit Challenge
              </button>
            </div>
          </header>
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center h-full">
              <h2 className="text-xl font-semibold mt-6">Quiz submitted!</h2>
              <p className="text-gray-500">Thanks for playing!</p>
              <button className="flex items-center mt-6 px-4 py-2 border border-gray-300 rounded-md text-gray-700">
                <FaSignOutAlt className="mr-2" /> Exit Challenge
              </button>
            </div>
          ) : (
            <div className="p-4 bg-gray-100 rounded-md">
              <span className="bg-purple-200 text-purple-600 px-3 py-1 rounded-full text-sm font-medium">
                QUIZ
              </span>
              <span className="ml-4 text-gray-500">Single Choice Question</span>
              <span className="ml-4 text-gray-500">Very Easy</span>

              {quizQuestions?.length > 0 && (
                <>
                  <h3 className="text-lg font-semibold mt-4">
                    {quizQuestions?.quiz_name} {currentQuestion + 1}
                  </h3>
                  <p className="text-gray-700">
                    {quizQuestions[currentQuestion]?.question}
                  </p>
                  <div className="mt-4">
                    {quizQuestions[currentQuestion]?.options.map((option) => (
                      <label
                        key={option}
                        className={`block p-2 border rounded-md cursor-pointer mt-2 ${
                          selectedAnswer === option ? "bg-blue-200" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="answer"
                          value={option}
                          checked={selectedAnswer === option}
                          onChange={() => setSelectedAnswer(option)}
                          className="mr-2"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </>
              )}

              <div className="flex items-center justify-between mt-6">
                {currentQuestion > 0 && (
                  <button
                    className="px-4 py-2 border rounded-md bg-gray-200"
                    onClick={handlePreviousQuestion}
                  >
                    <FaChevronLeft />
                  </button>
                )}
                <div className="text-gray-600">
                  <span className="font-bold">{currentQuestion + 1}</span> /{" "}
                  {quizQuestions?.length}
                </div>
                {currentQuestion < quizQuestions.length - 1 ? (
                  <button
                    className="px-4 py-2 border rounded-md bg-gray-200"
                    onClick={handleNextQuestion}
                  >
                    <FaChevronRight />
                  </button>
                ) : (
                  <button
                    className="px-4 py-2 border rounded-md bg-blue-500 text-white"
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
