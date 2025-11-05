import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  Clock,
  Users,
  DollarSign,
  MapPin,
  Phone,
  Mail,
  Globe,
  Heart,
  Share2,
  ArrowRight,
  Wallet,
  Clock4,
  AudioLines,
  Languages,
  LandPlot,
  Briefcase,
  FileText,
  HelpCircle,
  Newspaper,
  ListChecks,
  Handshake,
  LaptopMinimalCheck,
  SquareChartGantt,
  CheckCircle,
  Check,
} from "lucide-react";
import { postapi } from "@/Api/PostApi";
import { FaGlobe, FaStar } from "react-icons/fa";

export default function Course_overview() {
    const { id } = useParams();
    const [buttonvalue, setButtonValue] = useState("Enroll Now");
    const [isEnrolled, setisEnrolled] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const [coursedata, setCoursedata] = useState({
      chapters: [],
      courseId: "",
      courseavatar: "",
      coursename: "",
      coursesubtitle: "",
      createdAt: "",
      description: "",
      duration: "",
      enrolledstudent: [],
      fee: "",
      institution: [
        {
          location: { landmark: "", zipcode: "" },
          instituiondes: "",
          instituionlogo: "",
          instituionname: "",
          institutionId: "",
          institutionowner: "",
          contact: { mobnum: "", emailid: "" },
          instructor: "",
        },
      ],
      Student: [],
      teacher: [],
      rating: [],
      _id: "",
    });
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
  
    const fetchdata = async () => {
      try {
        const response = await postapi("course/get/info", { courseId: id });
        setCoursedata(response);
        // Set initial like count from API response if available
        if (response.likes) {
          setLikeCount(response.likes.length);
        }
      } catch (error) {
        throw error;
      }
    };
  
    useEffect(() => {
      fetchdata();
    }, [id]);
  
    const handleLike = async () => {
      try {
        // Toggle like state immediately for UI responsiveness
        setIsLiked(!isLiked);
        setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
      } catch (error) {
        setIsLiked(!isLiked);
        setLikeCount(isLiked ? likeCount + 1 : likeCount - 1);
        console.error("Error liking course:", error);
      }
    };
  
    const handleShare = () => {
      // Check if Web Share API is supported
      if (navigator.share) {
        navigator
          .share({
            title: coursedata.coursename,
            text: coursedata.coursesubtitle,
            url: window.location.href,
          })
          .catch((error) => console.error("Error sharing:", error));
      } else {
        // Fallback - copy link to clipboard
        navigator.clipboard
          .writeText(window.location.href)
          .then(() => {
            alert("Course link copied to clipboard!");
          })
          .catch((err) => {
            console.error("Could not copy text: ", err);
          });
      }
    };
  
    const handleVideoSelect = (video) => {
      setSelectedVideo(video);
      setIsPlaying(true);
    };
  
    const list = [
      { id: 1, name: "About Course" },
      { id: 2, name: "What will you learn" },
      { id: 3, name: "Key Takeaways" },
      { id: 4, name: "Course content" },
      { id: 5, name: "Chapters" },
    ];
    const [activeIndex, setActiveIndex] = useState(null);
    const sectionRefs = useRef([]);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const index = sectionRefs.current.findIndex(
                (ref) => ref === entry.target
              );
              if (index !== -1) setActiveIndex(index);
            }
          });
        },
        { threshold: 0.6 } // Trigger when 60% of the section is in view
      );
  
      sectionRefs.current.forEach((section) => {
        if (section) observer.observe(section);
      });
  
      return () => observer.disconnect();
    }, []);
  
    const handleClick = (index) => {
      sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
    };
  
    const takeaways = [
      {
        icon: <Briefcase className="w-6 h-6 text-gray-600" />,
        text: "Learn from Industry Leaders",
      },
      {
        icon: <FileText className="w-6 h-6 text-gray-600" />,
        text: "Featured listing of Resume",
      },
      {
        icon: <Clock className="w-6 h-6 text-gray-600" />,
        text: "Duration of the Course - 15 hours | 3 weeks",
      },
      {
        icon: <HelpCircle className="w-6 h-6 text-gray-600" />,
        text: "Doubt-Clearing Support",
      },
      {
        icon: <Newspaper className="w-6 h-6 text-gray-600" />,
        text: "Industry Recognised Certificate",
      },
      {
        icon: <ListChecks className="w-6 h-6 text-gray-600" />,
        text: "Industry aligned Projects",
      },
      {
        icon: <Handshake className="w-6 h-6 text-gray-600" />,
        text: "Personalised Career Coaching",
      },
      {
        icon: <LaptopMinimalCheck className="w-6 h-6 text-gray-600" />,
        text: "Case Study-Based Learning",
      },
      {
        icon: <ListChecks className="w-6 h-6 text-gray-600" />,
        text: "Unique Industry-Led Content",
      },
      {
        icon: <SquareChartGantt className="w-6 h-6 text-gray-600" />,
        text: "100+ Practical Hands-On Exercises and Assignments",
      },
    ];
  
    const items = [
      {
        text: "Master Data Structures and Algorithms (DSA) in C++ to excel in job interviews and preliminary assessments.",
        color: "text-pink-500 bg-pink-100",
      },
      {
        text: "Learn essential problem-solving techniques and algorithmic thinking to tackle coding challenges effectively.",
        color: "text-yellow-500 bg-yellow-100",
      },
      {
        text: "Gain hands-on experience with C++ programming and boost your confidence to crack technical interviews and assessments.",
        color: "text-purple-500 bg-purple-100",
      },
    ];
  
    const [enrolled, setEnrolled] = useState(false);
  
    const handleClic = () => {
      setEnrolled(true);
    };
  
  return (
    <div>
      <div className="bg-gray-50 min-h-screen">
        <div className="mx-auto bg-gradient-to-r from-sky-50 to-sky-300 md:py-30 md:px-30 p-5">
          <nav className="text-gray-600 text-sm mb-4">
            Courses &gt;{" "}
            <span className="text-black">{coursedata.coursename}</span>
          </nav>
          <div className="flex justify-between md:flex-row flex-col-reverse items-start mt-8">
            <div>
              <h1 className="text-4xl font-bold w-[90%] leading-snug">
                {coursedata.coursename}
              </h1>
              <div className="flex items-center mt-2">
                <p className="underline pr-2">Course on Coursera</p> |{" "}
                <span className="pl-2 underline">By Google</span>
              </div>
              <div className="mt-4 flex md:items-center space-x-4">
                <button
                  onClick={handleClic}
                  className="p-2 py-1 text-center text-[15px] bg-white border rounded flex items-center gap-9 md:w-[40%] w-[77%] shadow-md cursor-pointer transition-all duration-500"
                >
                  <span
                    className={`p-2 rounded bg-sky-200 text-sky-500 transition-transform duration-500 ${
                      enrolled ? "translate-x-52" : "translate-x-0"
                    }`}
                  >
                    {enrolled ? <Check size={18} /> : <ArrowRight size={18} />}
                  </span>
                  {enrolled ? "Enrolled" : "Enroll for Course"}
                </button>
                <button
                  onClick={handleLike}
                  className="flex items-center space-x-1 p-3 bg-white border rounded shadow-md cursor-pointer"
                >
                  <Heart
                    size={19}
                    className={`hover:text-red-500 transition${
                      isLiked ? "text-red-500 fill-red-500" : "text-gray-500"
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="bg-white p-2 md:w-100 md:h-50 rounded-lg shadow-md">
              <img
                src={coursedata.courseavatar}
                alt={coursedata.coursename}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
        <div className="md:flex md:justify-between grid grid-cols-2 gap-2 md:py-10 md:px-30 p-4 text-gray-700 border-1 shadow-2xs w-full bg-white">
          <div className="flex gap-3 justify-start">
            <Wallet color="gray" size={20} className="mt-1" />
            <div>
              <p className="font-semibold">Price</p>
              <p className="mt-2 text-[15px]">
                ${coursedata.fee} <span className="text-gray-400">Course</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3 justify-start">
            <Clock4 color="gray" size={20} className="mt-1" />
            <div>
              <p className="font-semibold">Time and date</p>
              <p className="mt-2 text-[15px]">
                5 <span className="text-gray-400">hours</span> /{" "}
                {coursedata.duration.substring(0, 3)}{" "}
                <span className="text-gray-400">Weeks</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3 justify-start">
            <AudioLines color="gray" size={20} className="mt-1" />
            <div>
              <p className="font-semibold">Course level</p>
              <p className="mt-2 text-[15px]">Beginner</p>
            </div>
          </div>
          <div className="flex gap-3 justify-start">
            <Languages color="gray" size={20} className="mt-1" />
            <div>
              <p className="font-semibold">Languages</p>
              <p className="mt-2 text-[15px]">English, Hindi</p>
            </div>
          </div>
          <div className="flex gap-3 justify-start">
            <LandPlot color="gray" size={20} className="mt-1" />
            <div>
              <p className="font-semibold">Place</p>
              <p className="mt-2 text-[15px]">Onsite</p>
            </div>
          </div>
          <div className="flex gap-3 justify-start">
            <FaStar color="orange" className="mt-1" />
            <div>
              <p className="font-semibold">Rating</p>
              <p className="mt-2 text-[15px]">
                4.3 <span className="text-gray-400">(18 Reviewers)</span>
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 md:grid grid-cols-2 md:grid-cols-3 gap-6 md:px-30 md:py-15 p-4 flex flex-col-reverse">
          <div className="col-span-2 overflow-y-scroll h-100">
            <div ref={(el) => (sectionRefs.current[0] = el)} id="sec1">
              <h2 className="text-2xl font-semibold">About Course</h2>
              <p className="p-4 text-[14px] text-gray-500">
                • {coursedata.coursesubtitle.substring(0, 28)}
                <span className="text-sky-500">
                  {coursedata.coursesubtitle.substring(28, 100)}
                </span>
              </p>
              <p className="text-gray-600 mt-4">
                {coursedata.description} Design a User Experience for Social
                Good and Prepare for Jobs is the seventh and final course in a
                program that will equip you with the skills you need to become
                an entry-level UX designer. Design a User Experience for Social
                Good and Prepare for Jobs is the seventh and final course in a
                program that will equip you with the skills you need to become
                an entry-level UX designer. Design a User Experience for Social
                Good and Prepare for Jobs is the seventh and final course in a
                program that will equip you with the skills you need to become
                an entry-level UX designer.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[1] = el)} id="sec2">
              <h2 className="text-2xl font-semibold mt-10">
                What will you learn
              </h2>
              <p className="p-4 text-[14px] text-gray-500">
                Design a User Experience for Social Good and Prepare for Jobs is
                the seventh and final course in a program that will equip you
                with the skills you need to become an entry-level UX designer.
                Design a User Experience for Social Good and Prepare for Jobs is
                the seventh and final course in a program that will equip you
                with the skills you need to become an entry-level UX designer.
                Design a User Experience for Social Good and Prepare for Jobs is
                the seventh and final course in a program that will equip you
                with the skills you need to become an entry-level UX designer.
                Design a User Experience for Social Good and Prepare for Jobs is
                the seventh and final course in a program that will equip you
                with the skills you need to become an entry-level UX designer.
              </p>
            </div>

            <div ref={(el) => (sectionRefs.current[2] = el)} id="sec4">
              <div className="rounded-lg  p-6 w-full bg-white mb-[1rem]">
                <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {takeaways.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg"
                    >
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        {item.icon}
                      </div>
                      <span className="text-gray-700 text-sm font-medium">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[3] = el)} id="sec3">
              <div className="bg-white rounded-lg p-6   mb-[1rem]">
                <h2 className="text-xl font-semibold text-black mb-1">
                  Career Growth Prospects After The Completion of This Course
                </h2>
                <p className="text-gray-500 text-sm mb-4">
                  Cracking Job Interviews and Preliminary assessments
                </p>
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start p-4 border rounded-full"
                    >
                      <div
                        className={`w-10 h-8 mr-3 rounded-full ${item.color} flex justify-center items-center`}
                      >
                        <CheckCircle
                          className={`w-4 h-4  rounded-full ${item.color}`}
                        />
                      </div>
                      <p className="text-gray-700 text-sm">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div ref={(el) => (sectionRefs.current[4] = el)} id="sec4">
              <div className="bg-white rounded-lg shadow p-6 mb-5">
                <h2 className="text-2xl font-semibold mb-4">Course Chapters</h2>
                {coursedata?.chapters && coursedata?.chapters?.length > 0 ? (
                  <div className="space-y-4">
                    {coursedata?.chapters?.map((chapter, index) => (
                      <div
                        key={chapter._id || index}
                        className="border border-gray-200 rounded-md p-4"
                      >
                        <h3 className="font-medium text-lg mb-3">
                          {chapter.title || `Chapter ${index + 1}`}
                        </h3>

                        <div className="space-y-2 ml-4">
                          {chapter.videos && chapter.videos.length > 0 ? (
                            chapter.videos.map((video) => (
                              <button
                                key={video._id}
                                onClick={() => handleVideoSelect(video)}
                                className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded hover:bg-gray-100"
                              >
                                <svg
                                  className="w-5 h-5 text-gray-500"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                                <span className="text-sm">
                                  {video.title || "Untitled Video"}
                                </span>
                              </button>
                            ))
                          ) : (
                            <p className="text-sm text-gray-500">
                              No videos available for this chapter.
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center">
                    No chapters available.
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="bg-white h-100 rounded-lg shadow-md">
            <div className="p-5">
              <h3 className="text-[16px] font-semibold">
                Design a User Experience for Social Good & Prepare for Jobs
              </h3>
            </div>
            <div className="mt-4 space-y-5 p-0 text-[15px] font-semibold cursor-pointer">
              {list.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex items-center ${
                    activeIndex === index ? "text-sky-500" : "text-gray-700"
                  }`}
                  onClick={() => handleClick(index)}
                >
                  <div
                    className={`w-2 h-10 rounded-r-[1rem] ${
                      activeIndex === index ? "bg-sky-500" : "bg-white"
                    }`}
                  ></div>
                  <div className="pl-4 w-full">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
