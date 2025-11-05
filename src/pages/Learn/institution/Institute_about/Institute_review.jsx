import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const Institute_review = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [review, setReview] = useState("");

  const ratingsData = [90, 60, 40, 30, 0];
  const averageRating = 4.5;

  const reviews = [
    {
      id: 1,
      name: "Robert Karmazov",
      rating: 5,
      feedback:
        "I recently had the opportunity to explore Pagedone's UI design system, and it left a lasting impression on my workflow. The system seamlessly blends user-friendly features with a robust set of design components, making it a go-to for creating visually stunning and consistent interfaces.",
      timeAgo: "20 days ago",
    },
    {
      id: 2,
      name: "Nilesh Shah",
      rating: 5,
      feedback:
        "I recently had the opportunity to explore Pagedone's UI design system, and it left a lasting impression on my workflow. The system seamlessly blends user-friendly features with a robust set of design components, making it a go-to for creating visually stunning and consistent interfaces.",
      timeAgo: "1 months ago",
    },
    {
      id: 3,
      name: "Nilesh Shah",
      rating: 5,
      feedback:
        "I recently had the opportunity to explore Pagedone's UI design system, and it left a lasting impression on my workflow. The system seamlessly blends user-friendly features with a robust set of design components, making it a go-to for creating visually stunning and consistent interfaces.",
      timeAgo: "1 months ago",
    },
    {
      id: 4,
      name: "Nilesh Shah",
      rating: 5,
      feedback:
        "I recently had the opportunity to explore Pagedone's UI design system, and it left a lasting impression on my workflow. The system seamlessly blends user-friendly features with a robust set of design components, making it a go-to for creating visually stunning and consistent interfaces.",
      timeAgo: "1 months ago",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl text-center font-bold">User Review</h1>
    <div className="flex flex-col md:flex-row gap-10 p-10">
      {/* Average Rating Section */}
      <div className="bg-white border-2 rounded-lg p-6 w-full md:w-[60%] h-[100%]">
        <h3 className="text-xl font-semibold mb-5">Average Rating</h3>
        <div className="flex items-center gap-4">
        <div className="text-2xl font-bold text-gray-500">{averageRating}</div>
        <div className="flex gap-1 text-2xl text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < 4 ? "text-yellow-500" : "text-gray-300"} />
          ))}
        </div>
        </div>
        <div className="mt-4">
          {[5, 4, 3, 2, 1].map((star, index) => (
            <div key={star} className="flex items-center gap-4 mb-4 text-bold">
              <span className="w-4">{star}</span>
              <div className="w-70 bg-gray-100 h-2 rounded ">
                <div
                  className="h-2 rounded bg-sky-700"
                  style={{ width: `${ratingsData[index]}%` }}
                ></div>
              </div>
              <span>{ratingsData[index]}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Submission Form */}
      <div className="bg-white border-2 rounded-lg p-6 w-full md:w-full">
        <h3 className="text-xl font-semibold">Submit Your Review</h3>
        <p className="mt-2 text-sm text-gray-500">Add Your Rating <span className="text-red-500">*</span></p>
        <div className="flex mt-1 gap-1.5 text-yellow-500 text-[18px]">
          {[...Array(5)].map((_, index) => (
            <FaStar
              key={index}
              className={
                (hover || rating) > index ? "text-yellow-500" : "text-gray-300"
              }
              onMouseEnter={() => setHover(index + 1)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setRating(index + 1)}
            />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-5">
            <div className="text-[14px]">Name<span className="text-red-500"> *</span>
          <input
            type="text"
            placeholder="eg.John Doe"
            className="border rounded-[0.7rem] p-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          </div>
          <div className="text-[14px]">Email<span className="text-red-500"> *</span>
          <input
            type="email"
            placeholder="eg.mail@pagedone.com"
            className="border p-2 rounded-[0.7rem] w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          </div>
        </div>
        <div className="mt-5 text-[14px]">Write Your Review<span className="text-red-500"> *</span>
        <textarea
          placeholder="Write review here..."
          className="border p-2 rounded-[0.7rem] w-full max-h-[180px]"
          rows="4"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          required
        ></textarea>
        </div>
        <button className="bg-sky-700 text-white w-max p-[12px] mt-4 rounded-[0.7rem] hover:bg-sky-800">
          Submit Reviews
        </button>
      </div>
    </div>
    <div className="max-w-full mx-auto p-20">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Feedbacks</h2>
      <div className="space-y-4 max-h-[320px] overflow-y-scroll">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-gray-900">{review.name}</h3>
              <span className="text-gray-500 text-sm">{review.timeAgo}</span>
            </div>
            <div className="flex items-center mb-3">
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  className={`text-yellow-400 ${index < review.rating ? "" : "text-gray-300"}`}
                />
              ))}
            </div>
            <p className="text-gray-600 text-sm">{review.feedback}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Institute_review;
