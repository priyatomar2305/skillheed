import React, { Component, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { ChevronRight } from 'lucide-react';
import ImgViewDropdown from "@/components/ImgViewDropdown/ImgViewDropdown";
import CommonTopNotch from "@/components/CommonTopNotch/CommonTopNotch";
import FAQ from "@/components/FAQ/FAQ";
import Contact from "@/components/Contact/Contact";


export default function Hiring_platform() {
    useEffect(() => {
        window.scrollTo(0, 0); 
    }, []); 

    const faqData = {
        head: "Frequently Asked Questions",
        description: "Have a question for us? Find the answers here!",
        faqs : [
           {
               question: "What is a talent acquisition platform?",
               answer:
                   "A talent acquisition platform is a digital platform that makes it easier for organizations to hire new employees. The process of branding, sourcing, engaging, assessing and hiring from different backgrounds, skill levels, and experiences are streamlined by this potent tool. When it comes to hiring top talent, skillheed is a one-stop-shop solution that keeps recruiters a step ahead of the competition by enabling them to find equally talented individuals in fewer steps.",
           },
           {
               question: "What is a hiring strategy?",
               answer: "A hiring strategy is a comprehensive plan of action used to find, attract, and hire the best talent for an organization. It includes steps such as defining roles, creating job descriptions, specifying qualifications and skills needed for each role, designing interviewing protocols, engagement activities, managing candidate databases, tracking metrics on completed hires, and measuring results. A well-thought-out hiring strategy can also save time and money while contributing to higher levels of employee satisfaction.",
           },
           {
               question: "What are the different recruitment methods?",
               answer: "Recruitment methods include job postings, employee referrals, recruitment agencies, campus hiring, and social media hiring.",
           },
           {
               question: "How can I recruit candidates fast?",
               answer: "To recruit candidates fast, utilize job boards, social media, employee referrals, and streamline your interview process.",
           },
       ],
    }

    const tabs = [
        { name: "Microsite", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLat8bZvhXD3ChSXyzGsFVh6qgplm1KhYPKA&s", description: "Create a customizable microsite with zero coding. Control branding and improve user experience." },
        { name: "Assessment", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3fGg33KuieCuoDec57yDDJCiFcNmSLMBSwg&s", description: "Conduct skill assessments with AI-powered tools to evaluate candidates effectively." },
        { name: "AI Proctoring", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3fGg33KuieCuoDec57yDDJCiFcNmSLMBSwg&s", description: "Ensure secure online exams with AI-powered proctoring and fraud detection." },
        { name: "Dashboard", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2JhgoiNje6QLEdrDPqTs41z__76zTIDN3og&s", description: "Manage applications, view insights, and streamline hiring with an intuitive dashboard." },
        { name: "Recruiter Diary", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpqZxO9zDdRixNKPoW7ssIMBkTWFQWza3H2g&s", description: "Track candidate progress, schedule interviews, and collaborate with your team effortlessly." },
    ];

    const NotchData = {
        head: "Features of skillheed’s top notch ",
        span: "interface",
    }

    const viewData = {
        head: "Benefits",
        subhead: "we can vouch you won’t get anywhere else!",
        discription: " We make sure you hire the right candidates, first time around with the right strategies and tools at affordable prices.",
        dropdownItems: [
            {
                title: "Attract & Source",
                content: "Connect with students & professionals via custom-branded engagements. You get access to 21Mn+ users from various domains and experience ranges.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFU7U2h0umyF0P6E_yhTX45sGgPEQAbGaJ4g&s", // Replace with actual image path
            },
            {
                title: "Assess and Shortlist",
                content: "Evaluate candidates efficiently with automated assessment tools.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLat8bZvhXD3ChSXyzGsFVh6qgplm1KhYPKA&s", // Replace with actual image path
            },
            {
                title: "Interview",
                content: "Conduct seamless interviews with built-in scheduling and video conferencing features.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpLn5reWRgbF_8Et4qBAtE60bLmFcvwAElMw&s", // Replace with actual image path
            },
            {
                title: "Offer Roll Out",
                content: "Generate, manage, and send offers easily with integrated documentation tools.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGHWLa9PoJJ-AluPwNSu23NMVBFMLlTvc3qw&s", // Replace with actual image path
            }
        ],
        button: "Get Started"

    }
    const [centerSlide, setCenterSlide] = useState(0);

    const settings = {
        className: "center",
        centerMode: true,
        infinite: true,
        centerPadding: "50px",
        slidesToShow: 3,
        speed: 2000,
        autoplay: true,
        autoplaySpeed: 2000,
        beforeChange: (_, next) => setCenterSlide(next),
        arrows: false,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    centerPadding: "30px",
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    centerPadding: "20px",
                },
            },
        ],
    };
    return (
        <>
            <div className="bg-yellow-400 min-h-screen  flex flex-col items-center justify-center text-center p-6">
                {/* Heading Section */}
                <h1 className="text-4xl leading-[65px]  md:text-5xl font-bold text-gray-900 md:mt-[120px]">
                    Recruit right candidates faster with <br />
                    <span className="text-blue-800  ">skillheed hiring platform</span>
                </h1>
                <p className="text-gray-800 mt-4 max-w-2xl">
                    We help you hire the right people even for the most difficult jobs to fill. Save time, money, and resources with skillheed.
                </p>
                <button className="cursor-pointer mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg text-lg font-thin  hover:bg-blue-700">
                    Request a demo
                </button>

                {/* Responsive Slider Section */}
                <div className="max-w-full md:max-w-4xl mx-auto py-10 px-2 sm:px-4">
                    <Slider {...settings}>
                        {[1, 2, 3, 4, 5, 6].map((num, index) => (
                            <div key={num} className="px-1 sm:px-2">
                                <div
                                    className={`p-6 sm:p-10 text-center rounded-2xl shadow-md transition-all border border-indigo-600 duration-300 ${centerSlide === index ? 'bg-gray-400 scale-105 sm:scale-110 h-[110px] sm:h-[130px] rounded-3xl' : 'bg-gray-200 scale-90 rounded-2xl'}`}
                                >
                                    <h3 className="text-lg sm:text-xl font-semibold">{num}</h3>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>

                <ImgViewDropdown viewData={viewData} />
                <CommonTopNotch NotchData={NotchData} tabs={tabs} />
            </div>

            <FAQ faq={faqData} />
            <Contact/>
        </>
    )
}