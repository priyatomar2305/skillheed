import PageIntro from "@/components/PageIntro/PageIntro";

import React, { useEffect, useState } from "react";

import {
  Trophy,
  Code2,
  ListChecks,
  GraduationCap,
  Hammer,
  Music2,
  Landmark,
  Mic2,
  Medal,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import CardSlider from "@/components/CardSlider/CardSlider";
import { getapi } from "@/Api/GetApi";
import { postapi } from "@/Api/PostApi";



const categories = [
  {
    name: "Competitions",
    icon: <Trophy className="w-5 h-5" />,
    color: "bg-blue-100",
    link: "/explore/competition",
  },
  {
    name: "Hackathons",
    icon: <Code2 className="w-5 h-5" />,
    color: "bg-yellow-100",
    link: "/explore/competition?competitionType=hackathons",
  },
  {
    name: "Quizzes",
    icon: <ListChecks className="w-5 h-5" />,
    color: "bg-green-100",
    link: "/explore/competition?competitionType=quizz",
  },
  {
    name: "Scholarships",
    icon: <GraduationCap className="w-5 h-5" />,
    color: "bg-orange-100",
    link: "/explore/competition?competitionType=scholarship",
  },
  {
    name: "Workshops",
    icon: <Hammer className="w-5 h-5" />,
    color: "bg-pink-100",
    link: "/explore/competition?competitionType=workshops",
  },
  {
    name: "Cultural Events",
    icon: <Music2 className="w-5 h-5" />,
    color: "bg-purple-100",
    link: "/explore/competition?competitionType=cultural-events",
  },
  {
    name: "College Festivals",
    icon: <Landmark className="w-5 h-5" />,
    color: "bg-indigo-100",
    link: "/explore/competition?competitionType=college-festivals",
  },
  {
    name: "Conferences",
    icon: <Mic2 className="w-5 h-5" />,
    color: "bg-red-100",
    link: "/explore/competition?competitionType=conferences",
  },
];

const introData = {
  title:
    "<h1>Unlock Knowledge With <span class='text-sky-700'>Skillheed</span></h1>",
  description:
    "Explore a diverse selection of courses, ranging from technical to non-technical subjects, to enhance your skills and propel your career forward!",
  starRating: 4,
  reviews: "2.5M",
  imageSrc:
    "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364398/girlpic_evuvvb.png", // Replace with an actual image URL

  buttons: [
    {
      text: "Explore Opportunities",
      icon: <Trophy size={20} />,
      bgClass: "bg-sky-700 text-white",
      path: "/explore/competition",
    },
    {
      text: "Host a Opportunity",
      icon: <Medal size={20} />,
      bgClass: "bg-white text-sky-700 border border-sky-700 ",
      path: "/under-development/host-opportunity",
    },
  ],
};
const content = {
  title: {
    name: "Explore",
    span: "Opportunities",
  },
  description:
    "Discover a wide range of opportunities that empower your growth — from internships to scholarships and career-changing events.",
};
const quizContent = {
  title: {
    name: "Test Your Skills with",
    span: "Exciting Quizzes",
  },
  description:
    "Challenge your knowledge across various domains. Participate in quizzes, climb the leaderboard, and earn rewards while learning something new every day.",
};
const hackathonContent = {
  title: {
    name: "Innovate with",
    span: "Thrilling Hackathons",
  },
  description:
    "Team up, build projects, and solve real-world problems in competitive hackathons. Showcase your talent, win prizes, and stand out to top recruiters.",
};




export const Competiton_home = () => {
  const [data, setdata] = useState({
    all: [],
    quizData: [],
    hackathonData: [],
  });

  const fecthData = async () => {
    try {
      const res = await getapi("get/all/hostevent")
      console.log("res", res);
      const formattedData = res.map((item) => {
        return {
          company: item.organisation?.name,
          postedTime: item.createdAt.split("T")[0],
          position: item.title,
          tags: ["Full time", "Remote"],
          rate: item.paid,
          location: item.location.city,
          applyLink: "/apply/ux-designer",
          logo: item.companylogo,
          id: item._id,
          categoryid: item.opportunityType._id,
        }
      })

      const filterdata = {
        all: formattedData,
        quizz: formattedData.filter((item) => item.categoryid === "6765282442238ba2f541bdc4"),
        hackathonData : formattedData.filter((item) => item.categoryid === "6765283242238ba2f541bdc7")
      }
      console.log("filterdata", filterdata);
      setdata(filterdata)
    } catch (error) {

      console.log(error);
    }
  }





  useEffect(() => {
    fecthData();

  }, []);
  return (
    <div className="flex gap-12 flex-col items-center w-full h-full">
      <PageIntro introData={introData} />
      <div className="px-4 py-6 flex gap-8 max-md:flex-col items-center justify-center">
        <div className="text-sm font-medium text-gray-700 mb-4">
          Browse by
          <br />
          category
        </div>
        <div className="flex flex-wrap gap-4 max-w-[80vw] justify-center">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/${cat.link}`}
              className="flex items-center space-x-2 border border-gray-200 rounded-xl px-4 py-2 min-w-max hover:shadow-md transition-shadow duration-200 bg-white"
            >
              <div className={`rounded-full p-2 ${cat.color}`}>{cat.icon}</div>
              <span className="text-sm text-gray-700 font-medium whitespace-nowrap">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
      <CardSlider data={data.all} cardType={"competition"} content={content} />
      <CardSlider data={data.all} cardType={"competition"} content={quizContent} />
      <CardSlider data={data.all} cardType={"competition"} content={hackathonContent} />
      <div className="w-[80%] mb-4 rounded-2xl bg-[#f8f8f8] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        {/* Left Side */}
        <div className="flex flex-col gap-4 max-w-md">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rotate-45 bg-yellow-400 border border-black"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
            Host Your Own <span className="text-[#0A66C2]">Opportunity</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            Find the right candidate from a diverse talent pool for your role.
          </p>
          <Link to={"/under-development/host-opportunity"} className="bg-[#0A66C2] hover:bg-blue-800 text-white text-sm px-5 py-2 rounded-full flex items-center gap-2 w-fit mt-2">
            Host Now <ArrowRight size={16} />
          </Link>
        </div>
        <img
          src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968171/general_competition_ot9nop.png"
          alt="UI Preview"
          className="w-full md:w-[380px] h-auto"
        />
      </div>
    </div>
  );
};
