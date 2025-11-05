import React, { useState } from "react";
import {
  FaAngleDoubleRight,
  FaSearch,
  FaShare,
  FaQuoteLeft,
} from "react-icons/fa";
import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaYoutubeSquare,
  FaWhatsappSquare,
  FaTelegramPlane,
} from "react-icons/fa";
import { useNavigate } from "react-router";

export const BlogPage = () => {
  const blogCards = [
    {
      id: 1,
      date: "15 JAN",
      image: "https://i.postimg.cc/KcwkZQsx/dummy.png",
      title: "Blog title goes here...",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
  ];

  const categories = [
    "Bhagavad Gita",
    "Education",
    "Importance of reading",
    "Origin of vedas",
    "Srimad bhagavatam",
    "Krishna",
    "Process of acquiring knowledge",
  ];
  const recentPosts = [
    {
      image: "https://i.postimg.cc/KcwkZQsx/dummy.png",
      title: "Be brave, be strong, be bold. Man dies but once.",
    },
  ];
  const recentComments = [
    "Remember, torn clothes should not be left at home...",
    "wearing clothes, bedsheets are like inviting good luck to the home.",
    "Arrange doormats before every door and please change the doormats once in 6/8 months...",
  ];

  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen">
      <header className="bg-gray-800 text-white py-10 text-center">
        <h1 className="text-4xl font-bold">Our Blog</h1>
        <div className="mt-2 text-sm">
          <a href="/" className="text-blue-300">
            Home
          </a>{" "}
          <FaAngleDoubleRight className="inline mx-2" />{" "}
          <span className="text-gray-400">Blog</span>
        </div>
      </header>

      <div className="flex justify-between p-5 w-full">
        <div className="w-[65%]">
          {blogCards.map((card) => (
            <div
              key={card.id}
              className="bg-white p-6 shadow-md rounded-lg w-[100%]"
            >
              <img
                src={card.image}
                alt="Blog"
                className="w-full h-100 object-cover rounded-md"
              />
              <span className="block text-gray-500 text-sm mt-2">
                {card.date}
              </span>
              <h2 className="text-xl font-semibold mt-2">{card.title}</h2>
              <p className="text-gray-700 mt-2">{card.content}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6 w-100">
          <div className="bg-white p-4 shadow-md rounded-lg">
            <div className="flex items-center border-b pb-2">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-2 border rounded-l-md focus:outline-none"
              />
              <button className="bg-blue-500 text-white px-3 py-3 rounded-r-md">
                <FaSearch />
              </button>
            </div>
          </div>

          <div className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="font-semibold border-b pb-2">Categories</h3>
            <div className="mt-2 space-y-1">
              {categories.map((category, index) => (
                <a
                  key={index}
                  href="#"
                  className="block text-blue-500 hover:underline"
                >
                  {category}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="font-semibold border-b pb-2">Recent Posts</h3>
            {recentPosts.map((post, index) => (
              <div key={index} className="flex items-center space-x-2 mt-2">
                <img
                  src={post.image}
                  alt="Recent"
                  className="w-12 h-12 rounded-md"
                />
                <p className="text-sm">{post.title}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="font-semibold border-b pb-2">Recent Comments</h3>
            <div className="overflow-hidden h-20">
              <marquee id="scroll_news" direction="up" scrollamount="4" loop="infinite">
                {recentComments.map((comment, index) => (
                  <p key={index} className="text-sm mt-1 flex items-center">
                    <FaQuoteLeft className="mr-2" /> {comment}
                  </p>
                ))}
              </marquee>
            </div>
          </div>

          <div className="flex justify-center space-x-10">
            <FaFacebookSquare className="text-blue-600 text-3xl cursor-pointer hover:scale-120" />
            <FaInstagramSquare className="text-pink-600 text-3xl cursor-pointer hover:scale-120" />
            <FaYoutubeSquare className="text-red-600 text-3xl cursor-pointer hover:scale-120" />
            <FaWhatsappSquare className="text-green-600 text-3xl cursor-pointer hover:scale-120" />
            <FaTelegramPlane className="text-blue-400 text-3xl cursor-pointer hover:scale-120" />
          </div>
        </div>
      </div>
    </div>
  );
};
