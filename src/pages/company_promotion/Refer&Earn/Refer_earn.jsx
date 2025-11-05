import { LayoutPanelLeft, Users } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export const Refer_earn = () => {
  const dataSets = {
    1: [
      {
        title: "Share Opportunity Link",
        text: "Share any opportunity via the channels available on the social media sidebar",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Friend Signs-Up & Registers",
        text: "Get your friend to complete the sign-up & registration process",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Receive Your Reward",
        text: "Get ₹10 in your Unstop Wallet for every new user you refer",
        image: "https://via.placeholder.com/150",
      },
    ],
    2: [
      {
        title: "Share Unstop Pro",
        text: "Copy your referral link and share Unstop Pro with your friends",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Friend Enrolls",
        text: "Friend enrolls/pays for the pro membership",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Receive your Reward",
        text: "Receive ₹199 in your Unstop wallet",
        image: "https://via.placeholder.com/150",
      },
    ],
    3: [
      {
        title: "Share Mentor's Profile Link",
        text: "Share mentor's profile via the channels available on the social media sidebar",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Friend Books Session",
        text: "Friend books & attends a mentorship session",
        image: "https://via.placeholder.com/150",
      },
      {
        title: "Receive Your Reward",
        text: "10% of the Session Fee gets added to your Unstop Wallet",
        image: "https://via.placeholder.com/150",
      },
    ],
  };
  const steps = [
    {
      id: 1,
      icon: "🔧",
      title: "STEP 01",
      color: "bg-yellow-300",
      para: "Referral Dashboard ->",
      link: "/",
    },
    { id: 2, icon: "📷", title: "STEP 02", color: "bg-orange-300" , para:"Enter your account details for cash payouts "},
    { id: 3, icon: "🌍", title: "STEP 03", color: "bg-teal-400", para:"Payments will be made on monthly basis" },
    { id: 4, icon: "🎯", title: "STEP 04", color: "bg-red-400", para:"For in-kind rewards, Team Unstop will reach out to the eligible candidates" },
  ];

  const [activeSet, setActiveSet] = useState(1);

  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex justify-between flex-col md:flex-row items-center w-full h-150 xl:h-170 bg-gradient-to-r from-violet-100 via-slate-50 to-yellow-100">
        <div className="xl:px-40 p-2 md:px-20">
          <h1 className="text-[1.5rem] md:text-[3rem] font-extrabold text-gray-600 leading-10 md:leading-15">
            Your Network, Your Rewards
          </h1>
          <p className="text-gray-600 max-md:text-[12px] my-4">
            Refer your friends & earn rewards with
            <br /> Unstop's Referral Program!
          </p>
          <div className="flex items-center gap-4 mb-5">
            <Users className="p-2 bg-sky-500 w-10 h-10 text-white rounded-3xl" />
            1000+ learners redeemed lakhs worth of rewards
          </div>
          <button className="flex items-center gap-2 bg-sky-800 text-white px-2 py-2 md:px-4 md:py-3 max-md:text-[10px] text-[15px] rounded-3xl ">
            <LayoutPanelLeft /> View Dashboard
          </button>
        </div>
        <div className="w-[80%] md:w-[40%] h-100 max-md:mt-8 md:h-130 xl:h-150">
          <img
            src="https://d8it4huxumps7.cloudfront.net/uploads/images/668f9b9007c91_coding_interview_platform.png?d=750x750"
            alt=""
            className="w-full object-contain"
          />
        </div>
      </div>

      <div className="p-6">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          Referral Process
        </h1>
        <p className="text-center text-[15px] mb-8">
          Follow the process, track your progress in real-time and see your
          earnings grow with
          <br /> each referral!
        </p>
        <div className="flex justify-center space-x-4 mb-6">
          <button
            className={`px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 ${
              activeSet === 1
                ? "bg-black text-white shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:text-white hover:bg-black"
            }`}
            onClick={() => setActiveSet(1)}
          >
            Opportunities
          </button>

          <button
            className={`px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 ${
              activeSet === 2
                ? "bg-black text-white shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:text-white hover:bg-black"
            }`}
            onClick={() => setActiveSet(2)}
          >
            Skillheed Pro
          </button>

          <button
            className={`px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 ${
              activeSet === 3
                ? "bg-black text-white shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:text-white hover:bg-black"
            }`}
            onClick={() => setActiveSet(3)}
          >
            Mentorships
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {dataSets[activeSet].map((card, index) => (
            <div key={index} className="p-4 border rounded-lg shadow-lg">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <p className="text-gray-600">{card.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-100 w-full p-4">
        <h1 className="text-4xl text-gray-800 pb-10 text-center">
          Process To Redeem Redeem your rewards with these simple steps
        </h1>
        <div className="grid grid-cols-2 gap-5 px-80 w-full">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="relative flex flex-col overflow-hidden items-center h-50 w-70 p-6 bg-white rounded-xl shadow-lg text-center"
            >
              {/* Connector */}
              {index % 2 === 0 ? (
                <div
                  className={`absolute -left-5 top-12 transform text-2xl font-bold text-white pl-3 pt-4 -translate-y-1/2 w-15 h-15 ${step.color} rounded-full`}
                >
                  {step.id}
                </div>
              ) : (
                <div
                  className={`absolute -right-5 top-12 text-2xl font-bold text-white pr-3 pt-4 transform -translate-y-1/2 w-15 h-15 ${step.color} rounded-full`}
                >
                  {step.id}
                </div>
              )}

              {/* Icon */}
              <div className="text-3xl">{step.icon}</div>

              {/* Step Title */}
              <h3 className="text-lg font-semibold mt-2">{step.title}</h3>

              {/* Description */}
              <p className="text-gray-500 text-sm mt-2">
                <Link to={step.link}>
                  {step.link ? "Go to your " : ""}
                  <span className={`${step.link?"text-blue-700":"text-white-700"}`}>{step.para}</span>
                </Link>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
