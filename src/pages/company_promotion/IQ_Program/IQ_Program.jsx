import React from "react";
import iq1 from "../../../assets/iq1.jpg";
import iq2 from "../../../assets/iq2.jpg";
import { CircleUserRound, FilePen, MonitorPlay, Users } from "lucide-react";
import FAQ from "@/components/FAQ/FAQ";
import Contact from "@/components/Contact/Contact";
export const IQ_Program = () => {
    const faqData = {
        head: "Frequently Asked Questions",
        description: "Have a question for us? Find the answers here!",
        faqs : [
           {
               question: "What does the free plan include?",
               answer:
                   " The free plan offers an AI-powered IQ test with a digital certificate, access to essential cognitive and skill development courses, and entry into our online community for ongoing learning.",
           },
           {
               question: "How does the premium plan differ from the free plan?",
               answer: "The premium plan provides complete access to advanced courses, live mentor sessions, webinars, real-world internship opportunities, and a comprehensive digital portfolio, designed for accelerated cognitive and career growth",
           },
           {
               question: "Who can benefit from the Skillheed program?",
               answer: "Students, job seekers, professionals, and entrepreneurs—all seeking to enhance their cognitive abilities, develop industry-relevant skills, and gain a competitive edge.",
           },
           {
               question: " How is AI integrated into the learning process?",
               answer: " AI personalizes your learning journey by assessing your current performance, adapting content to your needs, and providing real-time feedback and recommendations through our adaptive learning platform.",
           },
           {
               question: "How do I get started?",
               answer: " Sign up for free, take our AI-powered IQ test, and begin your journey with our free learning modules. Upgrade to the premium plan when you’re ready for advanced features and mentorship."
           },
       ],
    }
  return (
    <div>
      <div className="py-8 px-8 md:px-20 flex flex-col md:flex-row items-center relative">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl font-bold leading-tight">
            Skillheed AI IQ &
            <span className="text-blue-600"> Career Mastery Program</span>
          </h1>
          <p className="mt-3">
            Unlock Your True Cognitive Potential &<br /> Build a Future-Ready
            Career
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-2 mt-6">
            <button
              className="flex items-center bg-blue-500 text-white px-5 py-3 cursor-pointer rounded-full space-x-2"
              onClick={() => alert("Explore Now clicked")}
            >
              <span>🔍</span> <span>Explore Now</span>
            </button>
            <button
              className="flex items-center bg-green-500 text-white px-5 py-3 cursor-pointer rounded-full space-x-2"
              onClick={() => alert("Get Started clicked")}
            >
              <span>🚀</span> <span>Test IQ</span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex space-x-6 mt-8">
            <div>
              <p className="text-xl font-bold">500+</p>
              <p className="text-sm">Sucessfully Completed</p>
            </div>
            <div>
              <p className="text-xl font-bold">300+</p>
              <p className="text-sm">Happy Students</p>
            </div>
            <div>
              <p className="text-xl font-bold">50+</p>
              <p className="text-sm">Countries Served</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-between md:mt-[-30px] mt-[30px]">
          <div className="">
            <img src={iq2} alt="Person" className="" />
            <div className="absolute inset-0 opacity-20 rounded-xl"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto gap-8 px-4 mb-16 m-10">
        <div>
          <h3 className="text-4xl font-semibold text-gray-900 mb-4 text-center">
            Skillheed AI IQ & <br /> Career Mastery Program
          </h3>
        </div>
        <div className="grid md:grid-cols-2 mt-10">
          <p className="text-gray-600 mb-4">
            Skillheed is a revolutionary platform that integrates
            state-of-the-art AI technology, cognitive training, and career
            mentoring to provide an end-to-end solution.{" "}
          </p>
          <p className="text-gray-600 md:ml-10 ">
            Our program includes personalized IQ assessments, advanced skill
            development courses, and real-world internships that empower you to
            create a robust digital portfolio and seize opportunities in
            education, business, and beyond.
          </p>
          <p className="text-gray-600 md:mt-0 mt-5">
            a comprehensive, AI-powered learning ecosystem designed to transform
            your cognitive abilities, accelerate your learning, and prepare you
            for success in the global marketplace.
          </p>
        </div>
      </div>

      <div className="bg-gray-100 py-16 mt-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-4 items-center">
          <div className="bg-gray-300 h-64 rounded-lg"></div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Career Mastery Program Overview
            </h3>
            <p className="text-gray-600 mb-4 ">
              Our program includes personalized IQ assessments, advanced skill
              development courses, and real-world internships that empower you
              to create a robust digital portfolio and seize opportunities in
              education, business, and beyond
            </p>
            <p className="text-green-600 italic border-l-4 border-yellow-600 pl-2">
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua."
            </p>
          </div>
        </div>
      </div>

      <div className="xl:px-40 md:px-10 px-2 py-10 md:h-170 h-max bg-gradient-to-r from-yellow-50 to-sky-100 w-full mt-40">
        <div className="text-center">
          <h1 className="text-[1.5rem] md:text-4xl text-sky-800 font-bold p-2">
            Make Smarter Hires With In-depth Assessment Insights
          </h1>
          <p className="text-[12px] md:text-[15px] text-gray-500 px-5 md:px-50 pb-10">
            Use comprehensive assessment insights for informed recruitment
            choices in fewer resources.
          </p>
        </div>
        <div className="grid md:grid-cols-4 grid-cols-1 md:grid-rows-3 grid-rows-4 md:gap-10 gap-10 p-3 w-full h-180 md:h-100 relative place-items-center ">
          <div className="md:col-span-1 md:row-span-1  col-span-1 row-span-1 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 bg-white">
            <CircleUserRound className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] text-gray-600 font-bold mb-1">
            AI-Powered IQ Assessment
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
            Start with a free, cutting-edge IQ test that identifies your current cognitive strengths.
            .
            </p>
          </div>
          <div className="col-start-3 row-start-2 max-md:hidden">
            <img
              src={iq1}
              className="w-75 xl:w-100 xl:h-88 h-70 left-75 xl:top-7 top-15 absolute"
            />
          </div>
          <div className="md:col-span-4 row-span-1 md:row-span-1 md:col-start-4 col-start-1 md:row-start-1 row-start-2 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 pt-4 bg-white">
            <MonitorPlay className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] font-bold text-gray-600 mb-1">
            Customized Learning Paths
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
            Receive a personalized learning blueprint, designed based on your IQ and interests.            </p>
          </div>
          <div className="col-span-1 max-md:row-span-1 row-span-2 row-start-3 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 pt-4 bg-white">
            <FilePen className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] text-gray-600 font-bold mb-1">
            Integrated Career Mentorship
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
            Gain access to expert-led mentor sessions, interactive webinars, and practical internship opportunities.            </p>
          </div>
          <div className="col-span-1 md:col-span-4 row-span-1 md:row-span-2 md:col-start-4 col-start-1 md:row-start-3 row-start-4 p-2 text-center rounded-2xl md:w-85 w-70 h-42 md:h-40 pt-4 bg-white">
            <Users className="text-sky-800 bg-sky-200 rounded-4xl w-10 h-10 p-1 mx-auto" />
            <h2 className="text-[20px] text-gray-600 font-bold mb-1">
            Flexible Plans
            </h2>
            <p className="text-[12px] text-gray-600 md:w-80 px-2">
            Begin with our free “Learning Stretch” plan and upgrade to premium for full mentorship and advanced training modules.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full mt-30">

      <FAQ faq={faqData}/>
      </div>
      <Contact/>
    </div>
  );
};
