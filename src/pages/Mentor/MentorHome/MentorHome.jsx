import React from "react";
import { Search, Users } from "lucide-react";
import PageIntro from "@/components/PageIntro/PageIntro";
import CardSlider from "@/components/CardSlider/CardSlider";
const introData2 = {
  title: "Reach mentors to improve your careers",
  description:
    "Stay ahead of the game with Prepter by choosing Mentorship, Mock Interview Sessions with the leading Mentors across various fields.",
  starRating: 5,
  reviews: "1.2M+",
  imageSrc:
    "https://res.cloudinary.com/dkoigiy5u/image/upload/c_pad,w_400,h_400,ar_1:1/v1744704368/mentor_umzeb2.png", // Replace with your actual image URL
  stats: [
    { value: "500+", label: "Mentors Available" },
    { value: "50+", label: "Domains Covered" },
    { value: "1M+", label: "Sessions Delivered" },
  ],
  buttons: [
    {
      text: "Find",
      icon: <Search size={20} />,
      bgClass: "bg-yellow-400 text-white",
      path: "/mentors/search",
    },
    {
      text: "Join as Mentor",
      icon: <Users size={20} />,
      bgClass: "bg-white text-gray-700 border border-gray-300",
      path: "/mentor/signup",
    },
  ],
  tags: ["UI/UX Designer", "Frontend developer", "Full stack developer"],
};
const content = {
  title: {
    name: "Expert",
    span: "Mentors",
  },
  description:
    "Connect with industry-leading mentors to gain insights, guidance, and personalized support to accelerate your career growth.",
};

const mentorsData = [
  {
    title: "Rahul Verma",
    description:
      "Get guidance on system design, data structures, and real-world coding practices from an experienced engineer.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    title: "Aisha Khan",
    description:
      "Learn the art of user-centric design, wireframing, and design tools like Figma and Adobe XD.",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    title: "Arjun Mehta",
    description:
      "Master data analysis, machine learning, and real-world projects with hands-on mentorship.",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    title: "Nikita Sharma",
    description:
      "Understand product lifecycle, user research, and roadmap planning from a seasoned PM.",
    image: "https://randomuser.me/api/portraits/women/60.jpg",
  },
  {
    title: "Siddharth Rao",
    description:
      "Learn how to ideate, validate, and build your startup with mentorship from real founders.",
    image: "https://randomuser.me/api/portraits/men/23.jpg",
  },
  {
    title: "Meera Joshi",
    description:
      "Get personalized help with resumes, interviews, and job strategies tailored to your goals.",
    image: "https://randomuser.me/api/portraits/women/38.jpg",
  },
];

export const MentorHome = () => {
  return (
    <div>
      <PageIntro introData={introData2} />
      <div className="bg-sky-950 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-100">Why skillheed</h2>
          <p className="mt-4 text-gray-200">
            skillheed is a Marketplace curated for students, to help them with
            their career and personal growth through Mentorships and Mock
            Interviews.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-yellow-50 p-6 rounded-lg shadow-sm">
            <div className="text-yellow-400 text-4xl mb-4">⭐</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Experienced Mentors
            </h3>
            <p className="text-gray-600 text-sm">
              Two or three line item description subtext can come like this
            </p>
          </div>
          {/* Card 2 */}
          <div className="bg-blue-50 p-6 rounded-lg shadow-sm">
            <div className="text-blue-400 text-4xl mb-4">💙</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              1 on 1 sessions
            </h3>
            <p className="text-gray-600 text-sm">
              Two or three line item description subtext can come like this
            </p>
          </div>
          {/* Card 3 */}
          <div className="bg-green-50 p-6 rounded-lg shadow-sm">
            <div className="text-green-400 text-4xl mb-4">🌐</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Available in 7 Languages
            </h3>
            <p className="text-gray-600 text-sm">
              Two or three line item description subtext can come like this
            </p>
          </div>
        </div>
      </div>
      <div className="mt-30">
        <CardSlider data={mentorsData} cardType={"mentor"} content={content} />
      </div>
      <div className="mt-8 flex justify-center mb-8">
        <div className="relative bg-sky-100 rounded-2xl py-16 px-8 text-center overflow-hidden w-[80%]">
          {/* Text Content */}
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Explore <span className="font-bold text-black">4000+ mentors</span>{" "}
            from <span className="font-bold text-black">60+ countries</span>
          </h2>
          <p className="text-gray-600 mt-2">
            to help you achieve and overcome any challenges you face.
          </p>

          {/* CTA Button */}
          <button className="mt-6 bg-sky-600 hover:bg-sky-700 cursor-pointer text-white font-semibold py-2 px-6 rounded-full transition duration-300">
            BROWSE ALL MENTORS
          </button>

          {/* Background Watermark Text (optional)
          <div className="absolute text-[8rem] text-gray-900 font-bold opacity-10 bottom-0 left-1/2 transform -translate-x-1/2 select-none pointer-events-none">
            mentoree
          </div> */}
        </div>
      </div>
    </div>
  );
};
