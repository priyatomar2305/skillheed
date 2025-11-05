import Contact from "@/components/Contact/Contact";
import FAQ from "@/components/FAQ/FAQ";
import {
  ArrowUpRight,
  CircleUserRound,
  FilePen,
  MonitorPlay,
  Users,
} from "lucide-react";
import React, { useState } from "react";

export default function Interview_platform  ()  {
  const [activeId, setActiveId] = useState(1);

  const list = [
    {
      id: 1,
      name: "Accelerate Recruitment",
      para: "Reduce time-to-hire by streamlining the interview and evaluation process.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364434/front_page_new_design_copy_1_nqromd.png",
    },
    {
      id: 2,
      name: "Effortless Decision-Making",
      para: "Simplify the decision-making process with comprehensive candidate insights.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png",
    },
    {
      id: 3,
      name: "Instant Accessibility",
      para: "Enjoy a ready-to-use platform without the need for downloads or an IDE.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364434/front_page_new_design_copy_1_nqromd.png",
    },
    {
      id: 4,
      name: "Live Editor",
      para: "Leverage the real-time code editor for seamless candidate assessments.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png",
    },
    {
      id: 5,
      name: "Reduce Bias",
      para: "Mitigate bias by focusing solely on candidates' technical capabilities and not their college/city tag.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364434/front_page_new_design_copy_1_nqromd.png",
    },
    {
      id: 6,
      name: "Frontend Expertise",
      para: "Supports prominent frontend frameworks like HTML5, React, and Vue, enabling collaborative project work with real-time rendering.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png",
    },
    {
      id: 7,
      name: "Seamless Data Management",
      para: "Easily handle data in one place while saving time by eliminating the use of PDFs or Excels.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364434/front_page_new_design_copy_1_nqromd.png",
    },
  ];

  //card data
  const card = [
    {
      id: 1,
      head: "Bank-grade security",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740642397/industrial-cybersecurity-abstract-concept-illustration_ttyprd.png",
      description:
        "Our industry-leading security practices keep your data encrypted at rest and in-flight. We are built on battle-tested cloud infrastructure to ensure your reports are always available only to you.",
    },
    {
      id: 2,
      head: "Privacy-first AI",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740642397/industrial-cybersecurity-abstract-concept-illustration_ttyprd.png",
      description:
        "Our Al is built with the sensitivity of your feedback in mind. We'll never sell your data, use it to train models, or share it without your explicit content.",
    },
    {
      id: 3,
      head: "SOC 2 and GDPR compliance",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740642397/industrial-cybersecurity-abstract-concept-illustration_ttyprd.png",
      description:
        "We've been SOC 2 and GDPR certified by top third party compliance auditors. Breathe easy, knowing your clients' feedback is in good hands.",
    },
  ];

  //step data
  const step = [
    {
      id: 1,
      step: "1: Invite",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png",
    },
    {
      id: 2,
      step: "2: Interview",
      head: "Select coding questions from our vast library of programming languages and evaluate skills in the code editor for a thorough interview assessment.",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png",
    },
    {
      id: 3,
      step: "3: Evaluate",
      head: "",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png",
    },
  ];

  //faq data
  const faqData = {
    head: "Frequently Asked Questions",
    description: "Have a question for us? Find the answers here!",
    faqs : [
       {
           question: "What is a talent acquisition platform?",
           answer:
               "A talent acquisition platform is a digital platform that makes it easier for organizations to hire new employees. The process of branding, sourcing, engaging, assessing and hiring from different backgrounds, skill levels, and experiences are streamlined by this potent tool. When it comes to hiring top talent, skillheed is a one-stop-shop solution that keeps recruiters a step ahead of the competition by enabling them to find equally talented individuals in fewer steps.",
       },
       {
           question: "What is a hiring strategy?",
           answer: "A hiring strategy is a comprehensive plan of action used to find, attract, and hire the best talent for an organization. It includes steps such as defining roles, creating job descriptions, specifying qualifications and skills needed for each role, designing interviewing protocols, engagement activities, managing candidate databases, tracking metrics on completed hires, and measuring results. A well-thought-out hiring strategy can also save time and money while contributing to higher levels of employee satisfaction.",
       },
       {
           question: "What are the different recruitment methods?",
           answer: "Recruitment methods include job postings, employee referrals, recruitment agencies, campus hiring, and social media hiring.",
       },
       {
           question: "How can I recruit candidates fast?",
           answer: "To recruit candidates fast, utilize job boards, social media, employee referrals, and streamline your interview process.",
       },
   ],
}

  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex justify-between flex-col md:flex-row items-center w-full h-150 xl:h-170 bg-gradient-to-r from-sky-50 to-green-50">
        <div className="xl:px-40 p-2 md:px-30">
          <h1 className="text-[1.5rem] md:text-[3.8rem] font-extrabold text-gray-600 leading-10 md:leading-18">
            <span className="text-sky-800">Coding</span> Interview <br />
            Platform
          </h1>
          <p className="text-gray-600 max-md:text-[12px] mt-2">
            Tap into the best coders remotely with in-person
            <br /> interview quality and save resources.
          </p>
          <div className="flex gap-4 mt-10 max-md:text-[10px]">
            <button className="bg-sky-800 text-white px-2 py-2 md:px-4 md:py-3 max-md:text-[10px] text-[15px] rounded-3xl ">
              Get Started
            </button>
            <button className="border-2 border-gray-700 px-4 md:px-6 py-1 rounded-4xl">
              Request a demo
            </button>
          </div>
        </div>
        <div className="w-[80%] md:w-[40%] h-100 max-md:mt-8 md:h-130 xl:h-150">
          <img
            src="https://d8it4huxumps7.cloudfront.net/uploads/images/668f9b9007c91_coding_interview_platform.png?d=750x750"
            alt=""
            className="w-full md:pr-10 object-contain"
          />
        </div>
      </div>

      <div className="w-full xl:px-35 md:px-30 px-2 rounded flex flex-col pt-14 bg-white">
        <h1 className="text-center text-[1.5rem] md:text-4xl font-bold md:mb-15">
          Why Opt for{" "}
          <span className="text-sky-800">
            Skillheed Coding Interview Platform?
          </span>
        </h1>
        <div className="flex md:flex-row flex-col md:gap-20 gap-1 mb-10 shadow-lg p-5 rounded-2xl">
          <div className="w-60 h-105 text-[15px] font-semibold cursor-pointer">
            {list.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`p-3 w-70 mb-1 rounded hover:bg-sky-800 hover:text-white ${
                  activeId === item.id ? "bg-sky-800 text-white" : ""
                }`}
              >
                {item.name}
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center">
            <div className="md:w-[80%] h-[80%] md:h-[95%]">
              {activeId && (
                <img
                  src={list.find((item) => item.id === activeId)?.img}
                  alt="Selected Option Image"
                  className="object-contain w-full md:h-90"
                />
              )}
            </div>
            <div className="text-[15px] text-gray-700 md:px-5">
              ► {list.find((item) => item.id === activeId)?.para}
            </div>
          </div>
        </div>
      </div>

      <div className="md:px-30 px-2 py-10 bg-white">
        <div className="xl:px-40 md:px-30 px-2 py-10 rounded-3xl text-center bg-[#DFE4FF]">
          <h1 className="text-[1.5rem] md:text-4xl font-bold">
            What is a Coding Interview Platform?
          </h1>
          <p className="pt-2 max-md:text-[12px]">
            A coding interview platform is a ready-to-use tool that makes the
            hiring process smoother for software engineering or programming
            roles. Usually, it's combined with an online code editor to assess
            candidates effectively during interviews.
          </p>
          <img
            src=""
            alt="codingInterviewImage"
          />
        </div>
      </div>

      <div className="xl:px-35 md:px-30 px-2 w-full">
        <h1 className="text-center text-[1.5rem] md:text-4xl font-bold pb-10">
          Your Dream Tech Team is 3-Step Away
        </h1>
        <div className="flex justify-center min-h-screen">
          <div className="grid md:grid-cols-5 grid-row-4 grid-cols-1 md:grid-rows-3 grid-rows-3 gap-4">
            <div className="md:col-span-2 col-span-1">
              <div className="text-right pt-2 md:pt-13">
                <h1 className="md:text-2xl font-bold">Step 1: Invite</h1>
                <p className="max-md:text-[12px]">
                  Send personalized invitations to candidates, inviting them to
                  demonstrate their coding prowess and interact with a panel of
                  up to three experts.
                </p>
                <img
                  src="https://d8it4huxumps7.cloudfront.net/uploads/images/coding-interview-platform/invite-image.png"
                  alt=""
                  className="w-150 h-50 md:h-80 object-contain"
                />
              </div>
            </div>
            <div className="row-span-4 col-start-3 pl-10 max-md:hidden">
              <div className="relative w-10 top-0 mx-8 flex flex-col justify-center items-center">
                {/* Vertical Line */}
                <div className="absolute top-0 w-1 h-350 bg-blue-500"></div>

                {/* Steps */}
                {[1, 2, 3].map((step, index) => (
                  <div
                    key={index}
                    className="relative flex items-center mt-15 mb-109"
                  >
                    {/* Step Indicator */}
                    <div className="w-5 h-5 bg-blue-500 rounded-full border-4 border-white z-10"></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-2 col-start-1 md:col-start-4 md:row-start-2">
              <div className="md:pt-13 pt-1">
                <h1 className="md:text-2xl font-bold">Step 2: Interview</h1>
                <p className="text-[12px]">
                  Select coding questions from our vast library of programming
                  languages and evaluate skills in the code editor for a
                  thorough interview assessment.
                </p>
                <img
                  src="https://d8it4huxumps7.cloudfront.net/uploads/images/coding-interview-platform/invite-image.png"
                  alt=""
                  className="w-150 h-50 md:h-80 object-contain"
                />
              </div>
            </div>
            <div className="col-span-2 row-start-3">
              <div className="text-right pt-1 md:pt-13">
                <h1 className="md:text-2xl font-bold">Step 3: Evaluate</h1>
                <p className="max-md:text-[12px]">
                  Perform real-time compilation and output analysis upon code
                  submission. Evaluate candidates based on various criteria and
                  finalize the hiring decision.
                </p>
                <img
                  src="https://d8it4huxumps7.cloudfront.net/uploads/images/coding-interview-platform/invite-image.png"
                  alt=""
                  className="w-150 h-50 md:h-80 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="xl:px-40 md:px-30 px-2 py-10 md:h-170 h-max bg-gradient-to-r from-yellow-50 to-sky-100 w-full">
        <div className="text-center">
          <h1 className="text-[1.5rem] md:text-4xl text-sky-800 font-bold p-2">
            Make Smarter Hires With In-depth Assessment Insights
          </h1>
          <p className="text-[12px] md:text-[15px] text-gray-500 px-5 md:px-50 pb-10">
            Use comprehensive assessment insights for informed recruitment
            choices in fewer resources.
          </p>
        </div>
        <div className="grid md:grid-cols-4 grid-cols-1 md:grid-rows-3 grid-rows-4 md:gap-1 gap-10 p-3 w-full h-180 md:h-100 relative">
          <div className="md:col-span-2 col-span-1 row-span-1 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 bg-white">
            <CircleUserRound className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] text-gray-600 font-bold mb-1">
              Comprehensive candidate profiles
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
              Access candidate profiles directly on the same platform, providing
              valuable insights.
            </p>
          </div>
          <div className="col-start-3 row-start-2 max-md:hidden">
            <img
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740653083/Authentication_Identity_qzon4j.png"
              className="w-85 xl:w-120 xl:h-98 h-70 left-96 xl:top-2 top-15 absolute"
            />
          </div>
          <div className="md:col-span-4 row-span-1 md:row-span-2 md:col-start-4 col-start-1 md:row-start-1 row-start-2 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 pt-4 bg-white">
            <MonitorPlay className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] font-bold text-gray-600 mb-1">
              Enhanced Monitoring
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
              Acquire interview recordings for improved proctoring and review.
            </p>
          </div>
          <div className="col-span-1 max-md:row-span-1 row-span-2 row-start-3 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 pt-4 bg-white">
            <FilePen className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] text-gray-600 font-bold mb-1">
              Conflict Annotations
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
              Jot down notes on areas of conflict for better evaluation clarity.
            </p>
          </div>
          <div className="col-span-1 row-span-1 md:col-start-4 col-start-1 md:row-start-3 row-start-4 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 pt-4 bg-white">
            <Users className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] text-gray-600 font-bold mb-1">
              Unified Panel Decisions
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
              Collaboratively decide to reject or hire candidates within the
              platform itself.
            </p>
          </div>
        </div>
      </div>

      <div className="py-8 xl:px-40 md:px-30 px-2">
        <h2 className="text-2xl md:text-4xl text-center font-bold">
          Automate with confidence
        </h2>
        <p className="text-[15px] text-center p-4 md:px-50">
          Using automation tools with reliability and precision, ensuring smooth
          and error-free operations. It helps streamline tasks, boost
          efficiency, and allow teams to focus on innovation.
        </p>
        <div className="flex flex-col md:flex-row justify-between gap-8 p-8 px-5 w-full">
          {card.map((detail) => (
            <div
              key={detail.id}
              className=" flex flex-col content-center border-2 rounded-2xl p-5 h-100 w-full bg-white"
            >
              <h1 className="text-[24px] font-bold">{detail.head}</h1>
              <div className="h-55">
                <img
                  src={detail.img}
                  alt=""
                  className="object-contain h-50 pl-8"
                />
              </div>
              <p className="text-[14px] text-gray-600 bottom-0">
                {detail.description.substring(0,110)}...
              </p>
            </div>
          ))}
        </div>
      </div>
      <div id="Faq">
        <FAQ faq={faqData} />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </div>
  );
};
