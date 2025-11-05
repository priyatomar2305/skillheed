import { Heart, Send } from "lucide-react";
import React, { useState } from "react";

export default function Institution_LiveStream() {
  const [showChat, setShowChat] = useState(false);
  return (
    <>
      <div className="h-[calc(100dvh-73px)] flex w-full max-md:flex-col">
        <div
          className={`w-[70%] h-[100%] overflow-auto p-4 max-md:w-full ${
            showChat ? "hidden overflow-hidden max-md:block" : ""
          }`}
        >
          {/* Video preview */}
          <div className="h-[70dvh] bg-sky-50 mb-4 rounded-md w-full py-4 max-md:h-[30dvh]">
            Video section
          </div>

          <button
            className="max-md:block hidden mb-4 bg-sky-700 text-white px-4 py-2 w-full rounded-3xl"
            onClick={() => setShowChat(!showChat)}
          >
            {showChat ? "Hide Chat" : "Show Chat"}
          </button>

          {/* Description section */}
          {[1, 2, 3].map((_, index) => (
            <div
              key={index}
              className="bg-sky-50 rounded-md w-full mb-2 p-2 flex justify-between"
            >
              <div className="flex gap-4 items-center">
                <img
                  src="https://th.bing.com/th?id=OIP.EVCGXvrjsvMrhfOX3su_FgHaHa&w=250&h=250&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
                  alt=""
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex flex-col w-full">
                  <p className="text-gray-600">Rajeev Bihari</p>
                  <p className="text-gray-600 text-[12px]">
                    All Rounder sub Kuch Kar leta h
                  </p>
                </div>
              </div>
              <button className="bg-sky-800 text-white px-4 py-2 rounded-md">
                <Heart />
              </button>
            </div>
          ))}
        </div>

        {/* Chat content */}
        <div
          className={`w-[30%] h-[100%] p-4 border-t-[1px] max-md:w-full max-md:${
            showChat ? "block" : "hidden"
          }`}
        >
          <h2 className="text-xl font-bold">Live Chat</h2>
          <div className="rounded-lg overflow-auto mt-4 bg-gray-50 w-full">
            <div className="h-[calc(100vh-200px)] w-full py-4 overflow-auto max-md:h-[28dvh]">
              {[1, 2, 3].map((_, index) => (
                <div
                  key={index}
                  className="border-b border-b-gray-200 w-full p-3 flex gap-2 items-center border-l-[5px] border-r-[0px] bg-gray-100 border-sky-700"
                >
                  <img
                    src="https://th.bing.com/th?id=OIP.EVCGXvrjsvMrhfOX3su_FgHaHa&w=250&h=250&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
                    alt=""
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex flex-col w-full">
                    <p className="text-gray-600 text-[12px]">Nikhil Singh</p>
                    <p className="text-gray-600">
                      Hii How Are You{" "}
                      <span className="text-gray-400 text-[12px] float-right">
                        12:00 am
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center bg-gray-100 p-2">
              <input
                type="text"
                placeholder="Type something..."
                className="w-full bg-transparent text-gray-800 outline-none p-2"
              />
              <button className="p-2 bg-sky-700 text-white rounded-sm">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
