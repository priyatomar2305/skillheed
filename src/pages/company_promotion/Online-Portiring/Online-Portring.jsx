import React, { useEffect } from "react";
import img1 from "../../../assets/phone.png";
import {
    Code, CirclePercent, SmartphoneNfc, GalleryVerticalEnd,
    Waypoints, ArrowUpRight, Users, Star,
} from 'lucide-react';

const features = [
    {
        icon: <Code />,
        title: "Subscription Services",
        desc: "Compare prices across products to ensure you're always getting the best deal"
    },
    {
        icon: <Waypoints />,
        title: "Easy to assemble",
        desc: "Compare prices across products to ensure you're always getting the best deal"
    },
    {
        icon: <CirclePercent />,
        title: "Multimodal",
        desc: "Compare prices across products to ensure you're always getting the best deal"
    },
    {
        icon: <SmartphoneNfc />,
        title: "Real-Time Price Comparison",
        desc: "Compare prices across products to ensure you're always getting the best deal"
    },
];

 

const securityFeatures = [
    {
        title: "Bank-grade security",
        desc: "Our industry-leading security practices keep your data encrypted at rest and in-flight. We are built on battle-tested cloud infrastructure to ensure your reports are always available only to you.",
        icon: <SmartphoneNfc className="w-12 h-12 text-purple-600" />
    },
    {
        title: "Privacy-first AI",
        desc: "Our AI is built with the sensitivity of your feedback in mind. We'll never sell your data, use it to train models, or share it without your explicit content.",
        icon: <SmartphoneNfc className="w-12 h-12 text-purple-600" />
    },
    {
        title: "SOC 2 and GDPR",
        desc: "We've been SOC 2 and GDPR certified by top third-party compliance auditors. Breathe easy, knowing your clients' feedback is in good hands.",
        icon: <SmartphoneNfc className="w-12 h-12 text-purple-600" />
    },
    {
        title: "Enterprise Ready",
        desc: "We've been SOC 2 and GDPR certified by top third-party compliance auditors. Breathe easy, knowing your clients' feedback is in good hands.",
        icon: <SmartphoneNfc className="w-12 h-12 text-purple-600" />
    }
];



export default function OnlinePortiring() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div className="md:px-10 px-2 bg-white text-gray-900 md:mt-[50px] mt-0">
            {/* Hero Section */}
            <section className="rounded-3xl relative bg-gradient-to-r from-blue-600 to-purple-600 text-white flex flex-col md:flex-row items-center px-4 sm:px-15 py-8 gap-6">
                <div className="md:h-full h-auto sm:h-250 w-full md:w-1/2 space-y-4">
                    <ul className="list-disc pl-5 space-y-2 text-[13px] sm:text-sm max-w-full sm:max-w-xs">
                        <li>Register on the platform is the first stop in creating a course</li>
                        <li>You will have access to tools for uploading your materials and customizing your course.</li>
                    </ul>

                    <div className="relative mt-4">
                        <h2 className="text-2xl sm:text-[40px] font-bold max-w-full sm:max-w-2xs">
                            Create your course{" "}
                            <span className="hidden sm:block absolute bottom-[65px] left-[150px] top-[60px] text-[10px] max-w-[120px]">
                                our platform has all the advantages for creating your courses
                            </span>{" "}
                            without code
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        <button className="bg-black text-white px-6 py-3 rounded-lg">
                            Start 7-day trial
                        </button>
                        <button className="bg-white text-blue-700 px-6 py-3 rounded-lg border border-white sm:hidden">
                            Watch Showreel
                        </button>
                    </div>
                </div>

                {/* Image Section */}
                <div className="w-full md:w-1/2 flex justify-center relative">
                    <img
                        src={img1}
                        alt="Course UI"
                        className="w-[90%] max-w-[350px] sm:max-w-[500px]  object-contain  "
                    />
                </div>
            </section>


            {/* Features Section */}
            <section className="px-4 md:px-10 py-12 md:py-16">
                <div className="container mx-auto flex flex-col md:flex-row justify-between gap-8">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                            All tools for a <br /> successful <span className="text-[#0084D1]">business</span>
                        </h2>

                        <p className="text-gray-700 mt-4 md:mt-6 leading-relaxed max-w-lg">
                            You don't have to be a designer to create beautiful e-learning content that transforms
                            the way people think, feel, and behave. BrainStack is so intuitive your whole team will
                            pick it up naturally.
                        </p>

                        <button className="bg-black text-white mt-6 md:mt-10 px-6 py-3 rounded-lg flex items-center gap-3 text-sm md:text-base">
                            Get Started for Free <ArrowUpRight />
                        </button>
                    </div>

                    <div className="md:w-1/2 flex flex-col gap-4 md:gap-6 mt-8 md:mt-0">
                        <div className="bg-gray-100 p-4 md:p-6 rounded-lg flex gap-4 md:gap-6 items-center">
                            <Code className="flex-shrink-0" />
                            <div>
                                <h3 className="font-bold">No code</h3>
                                <p className="text-gray-600 text-sm md:text-base">Build functional apps without coding.</p>
                            </div>
                        </div>

                        <div className="bg-gray-100 p-4 md:p-6 rounded-lg flex gap-4 md:gap-6 items-center">
                            <Waypoints className="flex-shrink-0" />
                            <div>
                                <h3 className="font-bold">Easy to assemble</h3>
                                <p className="text-gray-600 text-sm md:text-base">Your courses are created quickly.</p>
                            </div>
                        </div>

                        <div className="bg-blue-100 p-4 md:p-6 rounded-lg flex gap-4 md:gap-6 items-center">
                            <GalleryVerticalEnd className="flex-shrink-0" />
                            <div>
                                <h3 className="font-bold">Multimodal</h3>
                                <p className="text-gray-600 text-sm md:text-base">Combine different formats for better learning.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* App Promotion Section */}
            <section className="bg-[#EBF1FF] py-12 md:py-16 px-4 md:px-10">
                <div className="container mx-auto text-center">
                    {/* Rating Section */}
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                        <Users className="text-[#0084D1] w-4 h-4 md:w-5 md:h-5" />
                        <span>Loved by 2.4M users with a <Star className="inline text-yellow-400 w-3 h-3 md:w-4 md:h-4" /> 4.8 rating</span>
                    </div>

                    {/* Hero Text */}
                    <h1 className="text-2xl md:text-4xl font-bold text-center mt-4 text-[#0084D1]">
                        From fresh produce to daily <br className="hidden md:inline" />
                        essentials, shop smarter!
                    </h1>

                    {/* CTA Buttons */}
                    <div className="mt-6 flex flex-wrap justify-center gap-4">
                        <button className="bg-[#0084D1] text-white px-5 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium">
                            Get the app
                        </button>
                        <button className="bg-white border border-gray-300 px-5 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium">
                            Discover app
                        </button>
                    </div>

                    {/* Feature Cards with Phone */}
                    <div className="md:flex flex flex-col gap-5 md:gap-7 md:flex-row text-left mt-[150px]">
                        {features.map((item, index) => (
                            <React.Fragment key={index}>
                                {index === 2 && (
                                    <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex justify-center items-center relative order-first lg:order-none mb-8 lg:mb-0">
                                        <div className="absolute w-3/4 h-1/2 bg-[#0084D1] rounded-full transform -rotate-6 -z-10"></div>
                                        <img src={img1} alt="Mobile UI" className="w-44 md:w-52 drop-shadow-lg" />
                                    </div>
                                )}
                                <div className="bg-white  shadow-md p-5 rounded-xl text-[#0084D1]">
                                    <div className="text-xl  md:text-2xl">{item.icon}</div>
                                    <div>
                                        <h3 className="font-extrabold text-base md:text-lg mt-4 md:mt-6">{item.title}</h3>
                                        <p className="text-gray-600 text-xs md:text-sm mt-2">{item.desc}</p>
                                    </div>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* Security Features Section */}
            <section className="bg-gray-100 py-12 md:py-16 px-4 md:px-10">
                <div className="container mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs md:text-sm">Security</span>
                        <h2 className="text-2xl md:text-4xl font-semibold text-gray-900 mt-3 md:mt-4">Automate with confidence</h2>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
                    </div>

                    <div className="mt-8 md:mt-12 grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        {securityFeatures.map((feature, index) => (
                            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg flex flex-col text-left">

                                <h3 className="text-xl font-extrabold text-gray-900 mt-4 ">{feature.title}</h3>
                                <div className="bg-purple-100 p-4 rounded-full mt-2"><img src={img1} alt="" /></div>
                                <p className="text-gray-600 mt-6 text-[12px]">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}