import { getapi } from '@/Api/GetApi';
import CardSlider from '@/components/CardSlider/CardSlider';

import PageIntro from '@/components/PageIntro/PageIntro';
import React, { useEffect, useState } from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import { FiBookOpen } from 'react-icons/fi';

export default function Institution () {
  const [data, setData] = useState({
    all: [],
    skill_academy: [],
    competitive_academy: []
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getapi('Institution/data');

        const formattedData = response.map((item) => ({
          id: item.institutionId,
          title: item.instituionname,
          description: item.instituiondes,
          img: item.instituionlogo,
          category: item.instituionCategory
        }));

        const filteredData = {
          all: formattedData,
          skill_academy: formattedData.filter(item => item.category === 'skill_academy'),
          competitive_academy: formattedData.filter(item => item.category === 'competitive_academy')
        };

        setData(filteredData);
        console.log("sd",filteredData);
      } catch (error) {
        console.error("Error fetching institution data:", error);
      }
    };

    fetchData();
  }, []); // Dependency array added

  const content = {
    title: {
      name: 'Top ',
      span: 'Institutions'
    },
    description: 'Equip yourself with optimal preparation strategies to successfully navigate pre-assessment rounds and competitive exams.'
  }
  const content2 = {
    title: {
      name: 'Skill',
      span: 'Academy'
    },
    description: 'Equip yourself with optimal preparation strategies to successfully navigate pre-assessment rounds and competitive exams.'
  }
  const content3 = {
    title: {
      name: 'Competitive ',
      span: 'Academy'
    },
    description: 'Equip yourself with optimal preparation strategies to successfully navigate pre-assessment rounds and competitive exams.'
  }

  

  const introData2 = {
    title: "Join the Leading Institute for Learning 📚",
    description: "Enhance your skills with expert-led courses and comprehensive learning resources at our institute.",
    starRating: 4.8,
    reviews: "1.2M",
    imageSrc: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364284/institutions_o07qn9.png", // Replace with an actual image URL
    stats: [
      { value: "50K+", label: "Successful Graduates" },
      { value: "200+", label: "Courses Offered" },
      { value: "500+", label: "Expert Instructors" },
    ],
    buttons: [
      { text: "Enroll Now", icon: <FaGraduationCap size={20} />, bgClass: "bg-indigo-600 hover:bg-indigo-700 text-white" },
      { text: "View Courses", icon: <FiBookOpen size={20} />, bgClass: "bg-slate-400 hover:bg-slate-500 text-white" },
    ],
  };

  

  return (
    <div className="course-home-343">
      <PageIntro introData={introData2} />
     
      <div className='mt-30'>
        <CardSlider data={data.all} cardType={"institute"} content={content} />
      </div>
      <div className='mt-30'>
        <CardSlider data={data.competitive_academy} cardType={"institute"} content={content2} />
      </div>
     
      <div className='mt-30'>
          <CardSlider data={data.skill_academy} cardType={"institute"} content={content3} />
      </div>
    </div>
  )
 
};
