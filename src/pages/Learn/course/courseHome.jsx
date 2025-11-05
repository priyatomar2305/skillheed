import { getapi } from '@/Api/GetApi';
import CardSlider from '@/components/CardSlider/CardSlider';
import { CategoriesSection } from '@/components/CategoriesSection .jsx/CategoriesSection';
import PageIntro from '@/components/PageIntro/PageIntro'
import { Book, Landmark } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { data, useNavigate } from 'react-router-dom';


const CourseHome = () => {
  const content1 = {
    title: {
      name: "Problem",
      span: "Solving",
    },
    description:
      "Developing strategies and implementing solutions to effectively address and resolve complex challenges.",
  };

  const content2 = {
    title: {
      name: "Industry level ",
      span: "Course Fullstack",
    },
    description:
      "Creating and maintaining the complete stack of a web application, from front-end to back-end, ensuring seamless integration and functionality.",
  };

  const content3 = {
    title: {
      name: "Competition",
      span: " ",
    },
    description:
      "Providing information and resources related to employment opportunities in various government sectors.",
  };

  const content4 = {
    title: {
      name: "Next",
      span: "Gen Skill",
    },
    description:
      "Equipping individuals with cutting-edge skills and knowledge to thrive in the rapidly evolving technological landscape.",
  };

  const navigate = useNavigate();
  const [categoryCourse, setCategoryCourse] = useState({
    problemSolving: [],
    industry_level_course: [],
    next_gen_skill: [],
    competition: [],
  })


  useEffect(() => {
    try {
      const response = getapi("institution/courses/getall");
      response.then((data) => {
        const formattedData = data.map((item) => ({
          id: item.courseId,
          title: item.coursename,
          img: item.courseavatar,
          description: item.description,
          duration: item.duration,
          category: item.courseCategory,
        }));
        const categorizedData = {
          problemSolving: formattedData.filter(
            (course) => course.category === "problemsolving"
          ),
          industry_level_course: formattedData.filter(
            (course) => course.category === "industry_level_course"
          ),
          next_gen_skill: formattedData.filter(
            (course) => course.category === "next_gen_skill"
          ),
          competition: formattedData.filter(
            (course) => course.category === "competition"
          )

        };
        setCategoryCourse(categorizedData)
      })
    } catch (error) {
      throw error;
    }
  }, [])


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const introData2 = {
    title: "Unlock Knowledge With Skillheed",
    description: "Explore a diverse selection of courses, ranging from technical to non-technical subjects, to enhance your skills and propel your career forward!",
    starRating: 4,
    reviews: "2.5M",
    imageSrc: "https://res.cloudinary.com/dhmxx4493/image/upload/v1737362019/learn_wmf7k0.png", // Replace with an actual image URL
    stats: [
      { value: "100k+", label: "Happy Students" },
      { value: "18+", label: "States Served" },
      { value: "2000+", label: "Developers & Instructors" },
    ],
    buttons: [
      { text: "All Courses", icon: <Book size={20} />, bgClass: "bg-[#498AFA] text-white", path: "/learn/courses" },
      { text: "Enroll via Institution", icon: <Landmark />, bgClass: "bg-white text-[#498AFA] border border-[#498AFA] ", path: "/learn/instution" }
    ]
  };

  const categories = [

    { name: "Data Science", icon: "🔗", color: "bg-pink-100" },
    { name: "English", icon: "📖", color: "bg-green-100" },
    { name: "Finance", icon: "📦", color: "bg-pink-100" },
    { name: "Content Writing", icon: "📁", color: "bg-purple-100" },
    { name: "Development", icon: "💻", color: "bg-green-100" },
    { name: "Art & Design", icon: "🖌", color: "bg-pink-100" },
    { name: "Management", icon: "👥", color: "bg-purple-100" },
    { name: "Business", icon: "🔌", color: "bg-green-100" },
  ];

  const handleSend = (data) => {
    navigate(`/explore/courses`)
  }
  return (
    <div className="course-home-343">
      <PageIntro introData={introData2} />
      <CategoriesSection categories={categories} dataSend={handleSend} />
      <div className='mt-30'>
        <CardSlider data={categoryCourse.competition} cardType={"course"} content={content1} />
      </div>
      <div className='mt-30'>
        <CardSlider data={categoryCourse.industry_level_course} cardType={"course"} content={content2} />
      </div>
      <CategoriesSection categories={categories} />
      <div className='mt-30'>
        <CardSlider data={categoryCourse.next_gen_skill} cardType={"course"} content={content3} />
      </div>
      <div className='mt-30'>
        <CardSlider data={categoryCourse.problemSolving} cardType={"course"} content={content4} />
      </div>

    </div>

  )

}


export default CourseHome;
