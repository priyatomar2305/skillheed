import { getapi } from "@/Api/GetApi";
import CardSlider from "@/components/CardSlider/CardSlider";
import PageIntro from "@/components/PageIntro/PageIntro";
import { useEffect, useState } from "react";
import { FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import { FiBookOpen, FiCode } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Practice() {

  const navigate = useNavigate();
  const [assignment, setAssignment] = useState([]);
  const [practiceCategory, setPracticeCategory] = useState({
    project: [],
    company_Preparation: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getapi("practice/content/get");
        const assignmentRes = await getapi("practice/content/get/assignment");

        const formattedData = response.map((item) => ({
          id: item?.courseId || "",
          title: item?.coursename || "No Title",
          img: item?.courseavatar || "default-image.jpg",
          description: item?.description || "No description available",
          category: item?.courseCategory || "uncategorized",
          dataKey: "practice",
        }));

        const assignmentData = assignmentRes.map((item) => ({
          id: item?.id || "",
          title: item?.basicDetail?.title || "No Title",
          img: item?.basicDetail?.banner || "default-image.jpg",
          description:
            item?.basicDetail?.description || "No description available",
          category: item?.courseCategory || "uncategorized",
          dataKey: "practice",
        }));

        setAssignment(formattedData);

        const categorizedData = {
          project: formattedData.filter(
            (course) => course.category === "project"
          ),
          company_Preparation: formattedData.filter(
            (course) => course.category === "company_Preparation"
          ),
        };

        setPracticeCategory(categorizedData);
        setAssignment(assignmentData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []); // Added dependency array to prevent infinite re-renders

  const content = {
    title: {
      name: "Discover New ",
      span: "Project",
    },
    description:
      "Explore innovative and exciting new projects that push the boundaries of technology and creativity.",
  };

  const content2 = {
    title: {
      name: "Company",
      span: "Preparation",
    },
    description:
      "Prepare your company for success with strategic planning, market analysis, and effective management techniques.",
  };

  const content3 = {
    title: {
      name: "Skill ",
      span: "Assignment",
    },
    description:
      "Enhance your team's abilities by assigning skill development tasks and tracking progress.",
  };

  const practiceIntroData = {
    title: "Enhance Your Skills with Hands-on Practice 💻",
    description:
      "Sharpen your coding skills, prepare for technical interviews, and excel in tests with our expert-designed practice platform.",
    starRating: 4.9,
    reviews: "800K",
    imageSrc:
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364148/practice_tyyfce.png", 
    stats: [
      { value: "100K+", label: "Active Learners" },
      { value: "500+", label: "Practice Challenges" },
      { value: "300+", label: "Expert Mentors" },
    ],
    buttons: [
      {
        text: "Start Practicing",
        icon: <FaLaptopCode size={20} />,
        bgClass: "bg-purple-700 hover:bg-purple-800 text-white",
        action:"/practice/code-conquest"
      },
      {
        text: "Explore Challenges",
        icon: <FiCode size={20} />,
        bgClass: "bg-[#3a86ff] hover:bg-[#0077b6] text-white",
        action:"/"
      },
    ],
  };

  return (
    <>
      <PageIntro introData={practiceIntroData} />
      <div className="course-home-343">
        <div className="mt-[2rem] mb-[2rem] flex items-center px-[4.5rem] max-md:px-1.5 gap-[1rem] max-md:flex-col">
          <div className="card cursor-pointer relative max-md:w-full w-[50%] h-[300px] max-md:h-[250px] bg-white p-8 rounded-lg border flex flex-col justify-between" onClick={()=>navigate('/practice/100-days-of-code')}>
            <div className="w-[50%] ">
              <h2 className="text-4xl font-bold max-md:text-2xl max-sm:text-lg">100 Days Coding Sprint</h2>
              <p className="text-gray-600 mt-2 text-sm max-md:text-[12px]">
                Level up your skills daily with our 100-Day Coding Sprint
              </p>
            </div>
            <button className="bg-sky-700 hover:bg-sky-500 cursor-pointer text-white px-4 py-2 rounded-full max-md:max-w-[120px] max-md:text-[12px] max-w-[150px] flex items-center justify-center gap-2">
              Start Now →
            </button>

            <div className="absolute h-[80%] w-full right-0 bottom-0 max-md:h-[50%]">
              <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364514/100daysofcoding_zxfeqx.webp" alt="" className="w-full h-full object-contain object-right"/>
            </div>
          </div>
          <div className="card relative cursor-pointer w-[50%] max-md:w-full h-[300px] max-md:h-[250px] bg-white p-8 rounded-lg border flex flex-col justify-between" onClick={()=>navigate('/practice/code-conquest')}>
            <div className="w-[50%] ">
              <h2 className="text-4xl font-bold max-md:text-2xl max-sm:text-lg">Code Conquest</h2>
              <p className="text-gray-600 mt-2 text-sm max-md:text-[12px]">
              Pick your topics, set your difficulty, and master key concepts with ease!
              </p>
            </div>
            <button className="bg-sky-700 hover:bg-sky-500 cursor-pointer text-white px-4 py-2 rounded-full max-w-[150px] max-md:max-w-[120px] max-md:text-[12px] flex items-center justify-center gap-2">
              Start Now →
            </button>
            <div className="absolute h-[80%] w-full right-0 bottom-0 max-md:h-[50%]">
              <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364496/codingwindow_tckm4m.webp" alt="" className="w-full h-full object-contain object-right"/>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <CardSlider
            data={practiceCategory.project}
            cardType={"course"}
            content={content}
          />
        </div>
        <div className="mt-4">
          <CardSlider
            data={practiceCategory.company_Preparation}
            cardType={"course"}
            content={content2}
          />
        </div>
        <div className="mt-4">
          <CardSlider
            data={assignment}
            cardType={"course"}
            content={content3}
          />
        </div>
      </div>
    </>
  );
}
