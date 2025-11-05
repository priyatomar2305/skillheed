import Contact from "@/components/Contact/Contact";
import PageIntro from "@/components/PageIntro/PageIntro";
import React from "react";

const introData = {
  title:
    "Create & Manage Engagement Platform For Quizzes, Hackathons, Events, Etc.",
  description:
    "You Can Publish And Manage Registrations For Your Opportunity - Competition, Quiz, Hackathon, Internship, Scholarship Or Workshop Within 5 Minutes.",
  starRating: 4,
  reviews: "2.5M",
  imageSrc:
    "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744967454/ChatGPT_Image_Apr_18_2025_02_40_35_PM_qrxyff.png",
};

const features = [
  {
    title: "Responsive Microsite",
    des: "In today's digital era, creating a responsive microsite is a smart strategy to deliver a seamless user experience across all devices. Choosing the right technology platform is critical to achieving your goals while meeting user needs.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968173/Hackathons_platform_mbxw3z.png",
    className: "flex-row-reverse",
  },
  {
    title: "Capture Registrations",
    des: "When building a platform to capture user registrations, it's important to choose technologies that ensure reliability, security, and a seamless user experience.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968173/Hackathons_platform_mbxw3z.png",
    className: "flex-row",
  },
  {
    title: "Comprehensive Dashboard",
    des: "Building a comprehensive dashboard requires a technology stack that combines powerful data visualization, seamless interaction, and efficient back-end processing.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968769/ChatGPT_Image_Apr_18_2025_03_02_29_PM_oyraj6.png",
    className: "flex-row-reverse",
  },
  {
    title: "Evalution Panel",
    des: "An evaluation panel platform is designed to streamline assessments, reviews, or grading processes by integrating user-friendly interfaces with robust backend support. Whether it's for academic, corporate, or project-based evaluations, the right technology stack ensures seamless functionality, security, and scalability.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968769/ChatGPT_Image_Apr_18_2025_03_02_29_PM_oyraj6.png",
    className: "flex-row",
  },
  {
    title: "Email To Registered Participates",
    des: "An email platform for communicating with registered participants is a crucial component of any event, course, or campaign. It ensures timely and professional communication while automating processes to save time and effort",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968171/general_competition_ot9nop.png",
    className: "flex-row-reverse",
  },
  {
    title: "Send Certificate",
    des: "Issuing and sending certificates to participants is a key feature for events, training sessions, or courses. An efficient technology platform can automate the process, ensure personalization, and provide secure delivery.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968170/certificate_z9y8gp.png",
    className: "flex-row",
  },
  {
    title: "Enable Payment",
    des: "Enabling payments on a platform is a critical feature for e-commerce, subscription services, or event registrations. A well-implemented payment system ensures seamless transactions, security, and a user-friendly experience.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968171/ChatGPT_Image_Apr_18_2025_02_52_27_PM_a1q673.png",
    className: "flex-row-reverse",
  },
  {
    title: "Get Real-Time Updates",
    des: "Real-time updates are essential for creating dynamic, interactive platforms that deliver instant information to users. Whether it's tracking live orders, showing notifications, or updating dashboards, a well-designed system ensures seamless communication and enhances the user experience.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968170/Opportunity_Registration_Stats_cba7zr.png",
    className: "flex-row",
  },
  {
    title: "Review Platform",
    des: "A review platform is designed to collect, manage, and display feedback from users about products, services, or experiences. Whether for e-commerce, education, or hospitality, an efficient review system can enhance trust, improve services, and guide future customers.",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968170/Review_platform_qss8qj.png",
    className: "flex-row-reverse",
  },
  {
    title: "Discussion Platform",
    des: "A discussion platform enables users to engage in conversations, share ideas, and collaborate on various topics. Whether it's for communities, educational forums, or customer support, a robust discussion system fosters engagement and knowledge sharing",
    img: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1744968170/Discussion_platform_paa4km.png",
    className: "flex-row",
  },
];
export const TechnologyPlatform = () => {
  return (
    <div>
      <PageIntro introData={introData} />

      {features.map((feature, index) => (
        <div className={`flex justify-center mt-8 items-center px-4 md:px-16 py-6 ${feature.className} max-h-[45vh]`}>
          <div className="w-full md:w-1/2 h-full">
            <img src={feature.img} alt={feature.title} className="w-full max-h-[45vh] object-contain" />
          </div>
          <div className="w-full md:w-1/2 h-full">
            <h2 className="text-2xl font-bold mb-4">{feature.title}</h2>
            <p className="text-gray-700">{feature.des}</p>
          </div>
        </div>
      ))}

      <div className="mt-8">
        <Contact/>
      </div>
    </div>
  );
};
