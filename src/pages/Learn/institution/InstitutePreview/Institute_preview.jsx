import React, { useState, useEffect, useRef } from "react";
import About_us from "../Institute_about/About_us";
import Institute_faq from "../Institute_about/Institute_faq";
import Institute_review from "../Institute_about/Institute_review";
import Contact_us from "../Institute_about/Contact_us";
import Blog from "../Blogs/Blog";
import CardSlider from "@/components/CardSlider/CardSlider";
import { useParams } from "react-router-dom";
import { postapi } from "@/Api/PostApi";
import { getapi } from "@/Api/GetApi";
import { getMethod } from "@/Api/GetMethod";

export default function Institute_preview() {
  const { id } = useParams();

  const [question,setQuestion] = useState({
    quizz: [],
    testseries: [],
    examprep: [],
    mocktestdata: [],
  });
  const [teacher, setTeacher] = useState([]);
  const [course, setCourses] = useState([]);
  const [faq,  setFaq] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [liveclass, setliveclass] = useState([]);
  const [selectedinstitution, setSelectedInstitution] = useState({
    institutionid: "",
    instituionname: "",
    instituiondes: "",
    department: "",
    instituionlogo: "",
    course: [],
    Student: [],
    teacher: [],
    _id: "",
  });

  const fetchData = async () => {
    const data = {
      institutionId: id,
      requiredat: "all"
    };
    try {
      const response = await postapi("Institution/find", data);
      setSelectedInstitution(response);
      const {faq} = response;
      setFaq(faq);
      const {blogs} = response;
      setBlogs(blogs);
      
      //teacher card
      const formatedataForTeacher = response?.teacher?.map((item) => ({
        title: `${item.personalInfo.firstName} ${item.personalInfo.lastName}`,
        description: item?.role_Data?.department,
        dataKey:"teacher",
        img: item?.personalInfo?.avtar
          ? item.personalInfo.avtar
          : "https://cdn3d.iconscout.com/3d/premium/thumb/teacher-4048698-3369780.png",
      }));
      setTeacher(formatedataForTeacher);

      //course card
      const fordataforCourse = response?.course?.map((item) => ({
        id: item.courseId,
        title: item.coursename,
        img: item.courseavatar,
        description: item.description,
        duration: item.duration,
        category: item.courseCategory,
      }));
      setCourses(fordataforCourse);
      
    } catch (error) {
      throw error;
    }
  };

  const fetchres = async (institutionId) => {
    try {
      const response = await postapi("Institution/quize_data", {
        type: ["quiz", "practice", "test series", "mocktest", "exam_prep"],
        institute_id: institutionId,
      });

      const { quize_data } = response;
      const formattedData = quize_data.map((item) => ({
        id: item._id,
        title: item.quiz_name,
        parentid: selectedinstitution._id,
        type: item.type,
        description:item?.quiz_des ||"Ready to challenge your mind and prove your skills to be the ultimate champion!",
      }))
      const filteredData = {
        quizz: formattedData.filter((item) => item.type === "quiz"),
        testseries: formattedData.filter((item) => item.type === "test series"),
        examprep: formattedData.filter((item) => item.type === "exam_prep"),
        mocktestdata: formattedData.filter((item) => item.type === "mocktest"),
      };
      setQuestion(filteredData);
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    const fetchInstitutionAndData = async () => {
      await fetchData();
    };
    fetchInstitutionAndData();
  }, [id]);

  useEffect(() => {
    if (selectedinstitution._id) {
      fetchres(selectedinstitution._id);
    }
  }, [selectedinstitution._id]);


  //some utility function for this code
  const handleScroll = (event, id) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });
    }
  };
  const whychoosedata = {
    stats: [
      { value: "80", sign: "%", label: "Repeat clients" },
      { value: "9000", sign: "+", label: "Students" },
      { value: "900", sign: "+", label: "Projects" },
      { value: "20", sign: "", label: "Mentors" },
      { value: "50", sign: "+", label: "Branches" },
    ],
    description: [
      "We see ourselves as the catalyst that can galvanise people and businesses into action. When we partner, the unimaginable becomes less daunting, and new ventures and possibilities emerge to create impactful growth.",
      "We work across a wide range of sectors such as Food & Drink, Beauty & Personal Care, Pharma & Wellness, Hospitality, Retail, Finance, Automotive, Luxury, and more. We've worked across the world, from Argentina to Zambia. We're proud of the clients we get to call partners, many of which we've been working with for years.",
    ],
    mapImage:
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364484/demographics_data_ek8brx.webp",
  };

  const bookdata = [
    {
      title: "Python Full Stack Roadmap and Notes",
      description:
        "Enhance your learning with comprehensive Python full stack notes and a clear roadmap.",
      dataKey: "institute_book",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png",
    },
    {
      title: "JavaScript Fundamentals Guide",
      description:
        "Master the essentials of JavaScript with detailed notes and a step-by-step learning path.",
      dataKey: "institute_book",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png",
    },
    {
      title: "Web Development Complete Guide",
      description:
        "Deepen your understanding of web development with full notes and structured guidance.",
      dataKey: "institute_book",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png",
    },
    {
      title: "Data Structures and Algorithms Essentials",
      description:
        "Build a solid foundation in data structures and algorithms with in-depth notes and examples.",
      dataKey: "institute_book",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png",
    },
    {
      title: "React & Node.js Advanced Learning Path",
      description:
        "Advance your skills in React and Node.js with comprehensive notes and an effective roadmap.",
      dataKey: "institute_book",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png",
    },
    {
      title: "Machine Learning Basics to Pro",
      description:
        "Explore machine learning concepts with detailed notes and a clear pathway to expertise.",
      dataKey: "institute_book",
      img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1739358545/ccewixm1ayo7l0tzpc7j.png",
    },
  ];

  const content1 = {
    title: {
      name: "Live",
      span: "Classes",
    },
    description: "Start a new Journey in Learning with India's Top Nature.",
  };
  const content2 = {
    title: {
      name: "Learn From",
      span: "Experienced Tutors",
    },
    description:
      "Get guidence from tutors with years of experience and expertise in their field.",
  };
  const content3 = {
    title: {
      name: "Top",
      span: "Courses",
    },
    description:
      "Explore our top-rated courses designed to help you master new skills.",
  };
  const content4 = {
    title: {
      name: "Test",
      span: "Series",
    },
    description:
      "Participate in comprehensive test series to evaluate your progress and preparation.",
  };
  const content5 = {
    title: {
      name: "Exam ",
      span: "Preparation",
    },
    description:
      "Prepare for your exams with our extensive resources and practice materials.",
  };
  const content6 = {
    title: {
      name: "Mock ",
      span: "Test",
    },
    description:
      "Prepare for your exams with our extensive resources and practice materials.",
  };
  
  const content7 = {
    title: {
      name: "Quiz",
      span: "Series",
    },
    description:
      "Challenge yourself with quizzes designed to reinforce your learning.",
  };
  const content8 = {
    title: {
      name: "Study",
      span: "Material",
    },
    description:
      "Elevate your learning with detailed notes and resource provided by institution issued textbook enhancing khnowledge.",
  };

  return (
    <div className="overflow-hidden">
      <div className="w-full h-100 rounded relative outline-1">
        <img
          src={selectedinstitution.instituionlogo}
          alt="institute-banner"
          className="object-cover w-full h-full blur-[3px]"
        />
        <div className="flex items-center justify-center absolute top-1/2 left-1/2 text-center transform -translate-x-1/2 -translate-y-1/2 text-4xl font-bold backdrop-blur-[8px] w-[60%] h-80 text-white rounded-2xl overflow-hidden  border-1 border-gray-400">
          {selectedinstitution.instituionname}
        </div>
      </div>
      <div className="pl-4 pr-4">
        <div className="h-20 p-4 md:w-[100%] overflow-x-auto overflow-y-hidden" id="no-scrollbar">
          <div className="flex justify-center items-center gap-5 text-white text-[15px] cursor-pointer">
            <a
              href="#"
              onClick={(e) => handleScroll(e, "Liveclasses")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              Live Classes
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "Tutorcard")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              Experts
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "Topcourse")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              Courses
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "Studymaterial")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              Books
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "aboutus")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              About Us
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "faqs")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              FAQ
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "reviews")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              User Review
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "contactus")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              Contact Us
            </a>
            <a
              href="#"
              onClick={(e) => handleScroll(e, "blogs")}
              className="rounded-[20rem] bg-[#498AFA] border-2 border-[#498AFA] hover:bg-white hover:text-[#498AFA] p-2 w-35 text-center"
            >
              Blogs
            </a>
          </div>
        </div>
      </div>
      <div id="Liveclasses">
        <CardSlider content={content1} cardType={"Live"} data={liveclass} link={"  "}/>
      </div>
      <div id="Tutorcard">
        <CardSlider content={content2} cardType={"Tutor"} data={teacher} link={"instutions/overview"}/>
      </div>
      <div id="Topcourse">
        <CardSlider content={content3} cardType={"course"} data={course} link={"course/overview"}/>
      </div>
      <div id="Testseries">
        <CardSlider content={content4} cardType={"Quizseries"} data={question.testseries} link={"institute/quiz"}/>
      </div>
      <div id="Exampreparation">
        <CardSlider content={content5} cardType={"Quizseries"} data={question.examprep} link={"institute/quiz"}/>
      </div>
      <div id="Mocktest">
        <CardSlider content={content6} cardType={"Quizseries"} data={question.mocktestdata} link={"institute/quiz"}/>
      </div>
      <div id="Quizseries">
        <CardSlider content={content7} cardType={"Quizseries"} data={question.quizz} link={"institute/quiz"}/>
      </div>
      <div id="Studymaterial">
        <CardSlider content={content8} cardType={"Study"} data={bookdata} link={""}/>
      </div>
      <div id="aboutus">
        <About_us {...whychoosedata} />
      </div>
      <div id="faqs">
        <Institute_faq />
      </div>
      <div id="reviews">
        <Institute_review />
      </div>
      <div id="contactus">
        <Contact_us />
      </div>
      <div id="blogs">
        <Blog />
      </div>
    </div>
  );
}
