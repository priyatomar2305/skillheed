import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import CountUp from "./CountUp";
import "./HomePage.scss"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick/lib/slider";
import { Swiper } from "@/components/Swiper/Swiper";

export default function HomePage() {
  const [startCount, setStartCount] = useState(false);
  const sectionRef = useRef(null);

  // Detect when GrowSkill section enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCount(true);
            observer.disconnect(); // Stop observing after triggering
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const swiperData = {
    head: "Upcoming Festival Soon",
    description: "Get Ready to Celebrate",
    middle :" ONLINE HACKATHON FESTIVAL & QUIZ ",
    last:"is Almost Here.",
    slideperView: 1,
    images: [
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364424/festival2_dm6qbd.jpg",
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364397/hackthon_puyscb.png",
    ],
  }


  const opportunities = [
    {
      title: "Learn",
      description: "Unlock Knowledge",
      links: [
        { name: "Problem-Solving", path: "/skill/course" },
        { name: "Hackathon", path: "/overall/competition/hackathons" },
        { name: "Coding/Full Stack", path: "/skill/course" },
      ],
      explorePath: "/skill/course",
    },
    {
      title: "Practice",
      description: "Unlock Perfection",
      links: [
        { name: "Project", path: "/practice" },
        { name: "MultipleChoiceQues", path: "/practice" },
        { name: "All Courses", path: "/overall/course/all" },
      ],
      explorePath: "/practice",
    },
    {
      title: "Institute",
      description: "Unlock Your Career",
      links: [
        { name: "Govt Sector Institutions", path: "/overall/institute/all" },
        { name: "Private IT Institutions", path: "/overall/institute/all" },
        { name: "All Courses", path: "/overall/course/all" },
      ],
      explorePath: "/institutions",
    },
    {
      title: "Compete",
      description: "Unlock Featured Opportunities",
      links: [
        { name: "Find Competitions", path: "/overall/competition/all" },
        { name: "Host Opportunity", path: "/Host/Event/create/opportunity" },
        { name: "All Courses", path: "/overall/course/all" },
      ],
      explorePath: "/skill/compete",
    },
    {
      title: "Job",
      description: "Unlock Your Potential with Opportunities",
      links: [
        { name: "Private Job", path: "/overall/job/private/all" },
        { name: "Internship", path: "/overall/job/govt/all" },
        { name: "All Courses", path: "/overall/course/all" },
      ],
      explorePath: "/job/home",
    },
  ];

  return (
    <>
      <section className="w-full overflow-hidden">
        <div className="flex flex-col md:flex-row items-center p-5">
          <div className="bg-transparent header-top-content md:p-15">
            <h1 className="text-4xl w-[530px] leading-[1.5] border-b-[3px] border-b-sky-400">
              Connecting
              <br />
              <strong className="text-5xl font-bold">
                Talent, Colleges,
                <br /> Institutions, Recruiters
              </strong>
            </h1>
            <p className="mt-4 text-lg">
              Explore opportunities from across the globe to learn, showcase
              skills, gain CV points, & get hired by your dream company.
            </p>
          </div>
          <div className="flex justify-center header-main-pic">
            <div className="w-full">
              <img
                src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/dashpic1_lpzpmh.png"
                alt="dashboard animation"
                className="w-500 object-contain"
              />
            </div>
          </div>
        </div>

        <Swiper data={swiperData} />

        <div className="p-10 bg-[#F8FAFF] header-levelskill">
          <div className="flex flex-col md:flex-row items-center p-10 gap-10 header-level-underlevel">
            <div>
              <img
                src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364434/front_page_new_design_copy_1_nqromd.png"
                alt="Level Up"
                loading="lazy"
                className="w-full h-120 object-contain"
              />
            </div>
            <div className="p-5">
              <h2 className="text-5xl font-semibold">Learn &</h2>
              <h3 className="text-5xl font-semibold text-sky-600">
                Level Up Your Skills
              </h3>
              <p className="mt-4 text-lg font-semibold text-gray-700">
                Select from a wide range of courses to upskill and advance your
                career!
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <span className="text-sky-800">
                  50+ Courses
                </span>
                <span className="text-sky-800">
                  Certificate
                </span>
                <span className="text-sky-800">
                  Projects & Assignments
                </span>
              </div>
              <div className="mt-6">
                <button className="px-6 py-3 bg-sky-600 text-white rounded-[50px] hover:bg-sky-700">
                  Explore Courses
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-10">
          <div className="p-4 md:p-10">
            <div className="w-full max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 text-center md:text-left p-5">
                  <h2 className="text-5xl font-semibold">Host Your Own</h2>
                  <h3 className="text-5xl font-bold text-sky-600">
                    Opportunity
                  </h3>
                  <p className="mt-4 text-lg text-gray-700">
                    Engage with a diverse talent pool or hire the best minds
                    from 11M+ users.
                  </p>
                  <div className="flex gap-4 mt-6">
                    <button
                      className="flex items-center px-6 py-3 bg-sky-600 text-white  rounded-[50px] hover:bg-sky-700"
                    >
                      Host Now
                    </button>
                    <button
                      className="px-6 py-3 bg-[#DDD6FF] text-[#7F65F8] rounded-[50px] hover:bg-purple-200"
                    >
                      Know More
                    </button>
                  </div>
                </div>
                <div className="md:w-1/2 flex justify-center">
                  <img
                    src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364397/frontpageRegistere_1.jpeg_bpamx0.jpg"
                    alt="Host"
                    loading="lazy"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-10 bg-[#F8FAFF]">
          <div className="mx-auto">
            <h1 className="text-5xl font-bold text-center mb-10 text-sky-500">Our Opportunity</h1>

            {/* Three Column Layout */}
            <div className="grid md:grid-cols-3 gap-5">
              {opportunities.slice(0, 3).map((item, index) => (
                <div key={index} className="relative overflow-hidden p-6 border-1 border-[#ccc] bg-white border-b shadow-lg rounded-lg hover:shadow-2xl">
                  <h1 className="text-3xl font-bold">{item.title}</h1>
                  <p className="text-gray-700 font-semibold mt-2">{item.description}</p>
                  <div className="mt-4 w-70 gap-2 space-y-1 flex flex-wrap">
                    {item.links.map((link, idx) => (
                      <Link
                        key={idx}
                        to={link.path}
                        className="block border text-[0.8rem] border-gray-500 p-2 text-gray-700 w-max h-max rounded-[20rem] hover:bg-gray-100"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to={item.explorePath}
                    className="mt-4 inline-block text-sky-600"
                  >
                    Explore More
                  </Link>
                  <div className="absolute top-[-10px] md:right-[-12.8rem] right-[-14rem] w-75 h-75 bg-sky-200 rounded-[20rem]"></div>
                </div>
              ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 justify-items-center gap-5 mt-5">
              {opportunities.slice(3).map((item, index) => (
                <div key={index} className="relative overflow-hidden p-6 w-[100%] bg-white border-1 border-[#ccc] shadow-lg rounded-lg hover:shadow-2xl">
                  <h2 className="text-3xl font-bold">{item.title}</h2>
                  <p className="text-gray-700 mt-2 md:w-100 w-65 font-semibold">{item.description}</p>
                  <div className="mt-4 w-60 gap-2 space-y-1 flex flex-wrap">
                    {item.links.map((link, idx) => (
                      <Link
                        key={idx}
                        to={link.path}
                        className="block border border-gray-500 text-[0.8rem] p-2 text-gray-700 w-max h-max rounded-[20rem] hover:bg-gray-100"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to={item.explorePath}
                    className="mt-4 inline-block text-sky-600"
                  >
                    Explore More
                  </Link>
                  <div className="absolute md:right-[-12.8rem] top-[-10px] right-[-14rem] w-75 h-75 bg-sky-200 rounded-[20rem]"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-10">
          <div ref={sectionRef} className="p-6 max-w-6xl mx-auto flex items-center gap-20 flex-wrap">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col gap-8">
                <div className="p-6 bg-[#F8FAFF] w-full shadow-lg rounded-lg">
                  <h3 className="text-2xl">Exam Categories</h3>
                  <p className="text-2xl font-bold">
                    <CountUp end={60} start={startCount} /><span className="text-green-500 text-3xl">+</span>
                  </p>
                  <div className="w-20 h-20 bg-red-200 rounded-full ml-30 bg-center bg-no-repeat bg-[auto_45px] bg-[url(https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364450/Examcat_fjvwmk.png)]"></div>
                </div>
                <div className="p-6 bg-[#F8FAFF] shadow-lg rounded-lg">
                  <h3 className="text-2xl">Video Lessons</h3>
                  <p className="text-2xl font-bold">
                    <CountUp end={500} start={startCount} />
                    k<span className="text-green-500 text-3xl">+</span>
                  </p>
                  <div className="w-20 h-20 bg-purple-200 rounded-full ml-30 bg-center bg-no-repeat bg-[auto_45px] bg-[url(https://res.cloudinary.com/dkoigiy5u/image/upload/v1737363993/Videolesson_nrwcxg.png)]"></div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="p-6 bg-[#F8FAFF] shadow-lg rounded-lg">
                  <h3 className="text-2xl">Live Classes</h3>
                  <p className="text-2xl font-bold">
                    <CountUp end={100} start={startCount} />
                    k<span className="text-green-500 text-3xl">+</span>
                  </p>
                  <div className="w-20 h-20 bg-pink-200 rounded-full ml-30 bg-center bg-no-repeat bg-[auto_45px] bg-[url(https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364239/liveclass_djzqb5.png)]"></div>
                </div>
                <div className="p-6 bg-[#F8FAFF] shadow-lg rounded-lg">
                  <h3 className="text-2xl">Mentors</h3>
                  <p className="text-2xl font-bold">
                    <CountUp end={100} start={startCount} /><span className="text-green-500 text-3xl">+</span>
                  </p>
                  <div className="w-20 h-20 bg-blue-300 rounded-full ml-30 bg-center bg-no-repeat bg-[auto_45px] bg-[url(https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364190/mentor_3_gfqjbl.png)]"></div>
                </div>
                <div className="p-6 bg-[#F8FAFF] shadow-lg rounded-lg">
                  <h3 className="text-2xl">Top Courses</h3>
                  <p className="text-2xl font-bold">
                    <CountUp end={40} start={startCount} /><span className="text-green-500 text-3xl">+</span>
                  </p>
                  <div className="w-20 h-20 bg-green-400 rounded-full ml-30 bg-center bg-no-repeat bg-[auto_45px] bg-[url(https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364006/Topcourse_c4dhts.png)]"></div>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h2 className="text-4xl font-bold">
                Grow Your Skill <br />
                <span className="text-sky-600">To Advance Your Career</span>
              </h2>
              <Link to="/institutions">
                <button className="mt-6 px-6 py-3 bg-sky-400 text-white rounded-md hover:bg-sky-700">
                  More Details
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="p-10 bg-[#F8FAFF]">
          <div className="flex flex-col md:flex-row justify-center items-center my-10">
            <div className="md:w-full w-100 mx-auto">
              <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364398/girlpic_evuvvb.png" alt="girl-compete" className="w-full object-cover" />
            </div>
            <div className="p-5 md:text-left text-center">
              <h2 className="text-4xl md:w-full w-92 font-bold text-sky-600">
                Unlock Opportunities
                <br />
                <span className="text-2xl text-gray-600">
                  Make the most of every opportunity to learn and level up your
                  skills.
                </span>
              </h2>
              <Link to="/skill/compete">
                <button className="mt-4 px-6 py-2 bg-sky-500 text-white rounded-md">
                  More Details
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="p-10 mb-10">
          <div className="flex flex-col md:flex-row-reverse items-center">
            <div className="md:w-[100%] w-100">
              <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364497/boypic_zuottq.png" alt="boy-job" className="w-full object-cover" />
            </div>
            <div className="p-5 md:pl-20 md:text-left text-center">
              <h2 className="text-4xl md:w-full w-100 font-bold text-sky-600">
                Unlock Ambition
                <br />
                <span className="text-2xl text-gray-600">
                  Apply to a plethora of hiring opportunities & work with your
                  dream companies!
                </span>
              </h2>
              <Link to="/job/home">
                <button className="px-6 py-2 mt-8 bg-sky-500 text-white rounded-md">
                  Find Job
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
