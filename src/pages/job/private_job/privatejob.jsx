import { getapi } from "@/Api/GetApi";
import CardSlider from "@/components/CardSlider/CardSlider";
import React, { useEffect, useState } from "react";
import imag1 from "../../../assets/image_1.jpg";
import imag2 from "../../../assets/image8.webp";
import imag3 from "../../../assets/images 3.jpg";
import imag4 from "../../../assets/images 4.jpg";
import imag5 from "../../../assets/images 5.jpg";
import imag6 from "../../../assets/images 6.jpg";
import imag7 from "../../../assets/images 7.jpg";
import { Swiper } from "@/components/Swiper/Swiper";

export default function Privatejob() {
  const colors = ["#FFEFC6", "#FFD5C6", "#EBF1FF", "#DFE4FF"];
  const [formattedpvtJob, setformattedpvtJob] = useState([]);

  const content = {
    title: {
      name: "Trending",
      span: "Jobs",
    },
    description:
      "Equipping individuals with cutting-edge skills and knowledge to thrive in the rapidly evolving technological landscape.",
  };

  const swiperData = {
    head: "Upcoming Festival Soon",
    description: "Get Ready to Celebrate",
    middle: " ONLINE HACKATHON FESTIVAL & QUIZ ",
    last: "is Almost Here.",
    slideperView: 1,
    images: [
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364424/festival2_dm6qbd.jpg",
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364397/hackthon_puyscb.png",
    ],
  };

  const category = [
    { name: "IT Sector", logo: imag1 },
    { name: "Software Development", logo: imag2 },
    { name: "Healthcare", logo: imag3 },
    { name: "Marketing & Advertising", logo: imag4 },
    { name: "Finance", logo: imag5 },
    { name: "Customer Support", logo: imag6 },
    { name: "Consulting", logo: imag7 },
  ];

  const getAllPrivateJobs = async () => {
    try {
      const response = await getapi("/private/jobs");
      const formattedData = response.map((data) => ({
        id: data.id,
        type: data.job_type,
        department: data.department,
        mode: data.work_mode,
        title: data.title,
        description: data.description.detailed,
        img: data.job_logo,
      }));
      setformattedpvtJob(formattedData);
    } catch (error) {
      console.log(error);
    }
  };
  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)];
  };
  useEffect(() => {
    getAllPrivateJobs();
  }, []);

  return (
    <div>
      {/* <PageIntro introData={introData2} /> */}
      <div className="py-8 px-8 md:px-20 flex flex-col md:flex-row items-center relative">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl font-bold mt-3 leading-tight">
            Welcome to Our Platform <span className=""></span>
          </h1>
          <p className="mt-3">
            We provide innovative solutions to help you achieve your goals with
            ease and efficiency.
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
              <span>🚀</span> <span>Get Started</span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex space-x-6 mt-8">
            <div>
              <p className="text-xl font-bold">500+</p>
              <p className="text-sm">Projects Completed</p>
            </div>
            <div>
              <p className="text-xl font-bold">300+</p>
              <p className="text-sm">Happy Clients</p>
            </div>
            <div>
              <p className="text-xl font-bold">50+</p>
              <p className="text-sm">Countries Served</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/1 flex justify-between md:mt-0">
          <div className="">
            <img
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740395764/private_job_jy1yya.png"
              alt="Person"
              className=""
            />
            <div className="absolute inset-0 opacity-20 rounded-xl"></div>
          </div>
        </div>
      </div>

      <section
        className="w-full m-auto md:px-10 md:py-8 px-4 py-8"
        style={{ marginTop: "-153px" }}
      >
        <div className="bg-white rounded-2xl shadow-md flex flex-col p-2 md:flex-row justify-between items-center gap-6 border-2 mt-30">
          {/* For Employers Section */}
          <div className="flex flex-col md:flex-row items-center md:w-1/2">
            <div className="text-center lg:text-left p-4">
              <h2 className="text-2xl font-semibold text-blue-900 mb-2">
                For Employers
              </h2>
              <p className="text-gray-600 mb-4">
                Find professionals from around the world <br />
                and across a variety of skills.
              </p>
              <button className="bg-green-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-600 transition-all">
                Job Post For Free
              </button>
            </div>
            <div className="flex items-end mr-3">
              <img
                src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740462759/image_1_vhstci.png"
                alt="Employer"
                className="w-48 h-50 object-cover transform scale-x-[-1]"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-1/2">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-semibold text-blue-900 mb-2">
                For Employers
              </h2>
              <p className="text-gray-600 mb-4">
                Find professionals from around the world and across of skills.
              </p>
              <button className="bg-green-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-600 transition-all">
                Upload Your CV
              </button>
            </div>
            <img
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740462760/image_2_j4oyyc.png"
              alt="Candidate"
              className="w-48 h-50 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="p-10">
        <h2 className="text-4xl mb-2 font-bold text-center text-blue-800">
          Top hiring Category
        </h2>
        <p className="text-center text-black font-semibold">
          Get started with best companies
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-7">
          {category.map((company, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-gray-100 p-4 rounded-lg"
            >
              <div className="w-16 h-16 bg-gray-300 rounded-full mb-2">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="object-cover w-full h-full rounded-full"
                />
              </div>
              <h3 className="text-sm text-center font-semibold">
                {company.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <CardSlider content={content} cardType={"job"} data={formattedpvtJob} />

      <div className="p-10 bg-gray-50">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          Browse by category
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5  gap-4 cursor-pointer">
          {[
            {
              name: "Competition",
              icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/trophy_2_gs77i4.png",
            },
            {
              name: "Hackathon",
              icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/code_1_2_x17qof.png",
            },
            {
              name: "Scholarship",
              icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/scholarship_2_pcr1l5.png",
            },
            {
              name: "Quizzes",
              icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/cross_2_mdx5ep.png",
            },
            {
              name: "Scholarship",
              icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/scholarship_2_pcr1l5.png",
            },
          ].map((category, index) => (
            <div
              key={index}
              className="bg-white p-3 rounded-xl shadow hover:shadow-lg transition-all flex flex-row items-center gap-5"
            >
              <span
                className="text-4xl mb-2 rounded-full flex items-center justify-center h-15 w-15"
                style={{ backgroundColor: getRandomColor() }}
              >
                <img src={category.icon} alt="" />
              </span>
              <p className="text-gray-800 font-medium">{category.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Swiper data={swiperData} />
      </div>

      <div className="px-2">
      <div className="space-y-10 p-4 bg-gray-50 rounded-2xl shadow-md">
        {/* Top Courses Section */}
        <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Learn From <span className="text-blue-600">Top Courses</span>
            </h2>
            <p className="text-gray-600 mt-2">
              Upgrade Your Knowledge with Expert-Led Courses. Boost Your Career
              with Courses Taught by Experts.
            </p>
            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all">
              More Details
            </button>
          </div>
          <div className="flex items-center gap-4">
            <img
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740469617/Group_84_vuoeoi.png"
              alt=""
            />
          </div>
        </div>

        {/* Browse by Category Section */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Browse by category
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5  gap-4 cursor-pointer">
            {[
              {
                name: "Competition",
                icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/trophy_2_gs77i4.png",
              },
              {
                name: "Hackathon",
                icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/code_1_2_x17qof.png",
              },
              {
                name: "Quizzes",
                icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/cross_2_mdx5ep.png",
              },
              {
                name: "Scholarship",
                icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/scholarship_2_pcr1l5.png",
              },
              {
                name: "Scholarship",
                icon: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740482530/scholarship_2_pcr1l5.png",
              },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-white p-3 rounded-xl shadow hover:shadow-lg transition-all flex flex-row items-center gap-5"
              >
                <span
                  className="text-4xl mb-2 rounded-full flex items-center justify-center h-15 w-15"
                  style={{ backgroundColor: getRandomColor() }}
                >
                  <img src={category.icon} alt="" />
                </span>
                <p className="text-gray-800 font-medium">{category.name}</p>
              </div>
            ))}
          </div>
        </div>

        <CardSlider content={content} cardType={"job"} data={formattedpvtJob} />

        {/* Post Jobs & Internships Section */}
        <div className="bg-gradient-to-r from-blue-100 pt-2 to-purple-100 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="p-6 ml-10">
            <h2 className="text-3xl font-bold text-gray-900 text-4xl">
              Post Your{" "}
              <span className="text-blue-600">Jobs & Internships</span>
            </h2>
            <p className="text-black mt-2">
              Find the right candidate from a diverse talent pool for your role.
            </p>
            <button className="cursor-pointer mt-4 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all">
              Post Job Now
            </button>
          </div>
          <div className="flex items-end">
            <img
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740469771/boy_rtrfkf.png"
              alt="Candidate"
              className="rounded-lg h-80 mr-10"
            />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
