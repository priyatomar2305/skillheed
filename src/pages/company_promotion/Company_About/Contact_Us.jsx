import Contact from '@/components/Contact/Contact';
import { Building2, ChevronRight, MapPin, Phone } from 'lucide-react';
import React, { useState } from 'react'

const Contact_Us = () => {
    const [openIndex, setOpenIndex] = useState(-1);
    const faq = {
        head: "Frequently Asked Questions",
        description: "Have a question for us? Find the answers here!",
        faqs: [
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
    return (
        <div>
            <div className="bg-gray-100 min-h-screen p-8 flex flex-col items-center space-y-3">
                <div className="relative w-full bg-[#2d465e] text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center text-center md:text-left md:justify-between overflow-hidden">
                    <div className="md:w-1/2 space-y-4 z-10">
                        <h1 className="text-4xl md:text-6xl font-bold text-[#dce3ff]">Skillheed</h1>
                        <div className="flex justify-center md:justify-start space-x-6 mt-4 md:mt-2">
                            <div className="flex items-center space-x-2">
                                <div className="w-5 h-5 bg-pink-300 rounded-full"></div>
                                <p className="text-sm">Reduce HbA1c</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-5 h-5 bg-green-300 rounded-full"></div>
                                <p className="text-sm">No More Medications</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-300 mt-4 md:mt-2">
                            IF YOU ARE LOOKING FOR A CREATIVE AND EASY WAY TO BUILD A WEBSITE. WOW! IS THE PERFECT SOLUTION.
                        </p>
                        <button className="bg-pink-300 cursor-pointer text-black font-semibold px-6 py-2 rounded-full flex items-center space-x-2 mt-6 mx-auto md:mx-0">
                            <span>Contact Us</span>
                            <span>→</span>
                        </button>
                    </div>

                    {/* Doctor Image (centered in section on mobile) */}
                    <div className="absolute md:relative top-[-60px] md:top-0 z-0 md:w-1/2">
                        <img
                            src=""
                            alt="Doctor"
                            className="w-72 md:w-80 mx-auto md:mx-0"
                        />
                    </div>
                </div>


                {/* Service Cards Outside Main Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-7xl">

                    {/* Card 1 */}
                    <div className="bg-[#c8e8db] flex flex-col justify-between h-full p-6 rounded-2xl shadow-lg">
                        <h3 className="font-bold text-lg text-[#303030]">Instant Video Consultation.</h3>
                        <p className="text-sm text-gray-600 mt-1">Connect with support in 60 seconds.</p>
                        <div className="text-right">
                        <button className="text-xl font-bold hover:text-blue-500 cursor-pointer">→</button>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#f7d96d] p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-lg text-[#303030]">Find The Center Near You.</h3>
                            <p className="text-sm text-gray-600 mt-1">Confirmed Appointments.</p>
                        </div>
                        <div className="mt-4 text-right">
                        <button className="text-xl font-bold hover:text-blue-500 cursor-pointer">→</button>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#f4c4d4] p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                        <div>

                            <h3 className="font-bold text-lg text-[#303030]">24/7 Support.</h3>
                            <p className="text-sm text-gray-600 mt-1">Essentials At Your Doorstep.</p>
                        </div>

                        <div className="mt-4 text-right">
                        <button className="text-xl font-bold hover:text-blue-500 cursor-pointer">→</button>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-[#b8d9f7] p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                        <div>

                            <h3 className="font-bold text-lg text-[#303030]">Lab Tests.</h3>
                            <p className="text-sm text-gray-600 mt-1">Near Your Home.</p>
                        </div>

                        <div className="mt-4 text-right">
                            <button className="text-xl font-bold hover:text-blue-500 cursor-pointer">→</button>
                        </div>
                    </div>

                </div>
            </div>

            <div className="bg-gray-50 py-16 px-6 sm:px-12 lg:px-15 space-y-24">
                {/* Government Job Facilities Section */}
                <section className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Discover the Benefits of Government Jobs
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Government jobs provide stability, competitive salaries, and long-term growth opportunities. With comprehensive benefits, security, and career development, government roles are the right choice for a rewarding future.
                        </p>
                        <button className="bg-sky-400 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-sky-500 transition">
                            Learn more
                        </button>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-400">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                Job Security £0 /month
                            </h3>
                            <p className="text-gray-600 text-sm">
                                Government positions offer unparalleled job security, ensuring long-term employment with no fear of layoffs.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-400">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                Career Growth £5.95 /month
                            </h3>
                            <p className="text-gray-600 text-sm">
                                With structured promotion paths, government jobs provide clear opportunities for career advancement and skill development.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-400">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                Attractive Benefits £14.95 /month
                            </h3>
                            <p className="text-gray-600 text-sm">
                                Government employees enjoy comprehensive benefits, including pensions, healthcare, and generous leave policies.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <div className="bg-gray-50 py-10 px-5">
                <h2 className="text-center text-4xl font-bold mb-6">Our Numbers</h2>
                <div className="grid md:grid-cols-3 grid-cols-1 gap-4 max-w-6xl mx-auto">

                    {/* Card 1 - Students */}
                    <div className="bg-pink-200 rounded-lg p-6 flex flex-col justify-between shadow-md">
                        <div>
                            <h3 className="text-2xl font-bold">21,000,000+</h3>
                            <p className="text-gray-700">Students</p>
                        </div>
                        <div className="flex -space-x-4 mt-4">
                            <img src="https://via.placeholder.com/50" alt="student" className="w-12 h-12 rounded-full border-2 border-white" />
                            <img src="https://via.placeholder.com/50" alt="student" className="w-12 h-12 rounded-full border-2 border-white" />
                            <img src="https://via.placeholder.com/50" alt="student" className="w-12 h-12 rounded-full border-2 border-white" />
                            <img src="https://via.placeholder.com/50" alt="student" className="w-12 h-12 rounded-full border-2 border-white" />
                        </div>
                    </div>

                    {/* Card 2 - Countries */}
                    <div className="bg-blue-200 rounded-lg p-6 flex flex-col justify-center shadow-md">
                        <h3 className="text-2xl font-bold">78+</h3>
                        <p className="text-gray-700">Countries</p>
                        <div className="mt-4">
                            <img src="https://via.placeholder.com/250x100" alt="world map" className="w-full object-cover rounded" />
                        </div>
                    </div>

                    {/* Card 3 - Brands */}
                    <div className="bg-orange-200 rounded-lg p-6 flex flex-col justify-between shadow-md">
                        <h3 className="text-2xl font-bold">800+</h3>
                        <p className="text-gray-700">Brands trust us</p>
                        <div className="grid grid-cols-4 gap-2 mt-4">
                            {/* Replace these with actual brand logos */}
                            <img src="https://via.placeholder.com/50" alt="brand" className="w-12 h-12" />
                            <img src="https://via.placeholder.com/50" alt="brand" className="w-12 h-12" />
                            <img src="https://via.placeholder.com/50" alt="brand" className="w-12 h-12" />
                            <img src="https://via.placeholder.com/50" alt="brand" className="w-12 h-12" />
                        </div>
                    </div>

                    {/* Card 4 - Colleges */}
                    <div className="bg-purple-200 rounded-lg p-6 flex flex-col justify-between shadow-md">
                        <h3 className="text-2xl font-bold">42,000+</h3>
                        <p className="text-gray-700">Colleges and Companies</p>
                        <div className="flex space-x-2 mt-4">
                            {/* Replace with actual college logos */}
                            <img src="https://via.placeholder.com/50" alt="college" className="w-12 h-12 rounded-full" />
                            <img src="https://via.placeholder.com/50" alt="college" className="w-12 h-12 rounded-full" />
                            <img src="https://via.placeholder.com/50" alt="college" className="w-12 h-12 rounded-full" />
                        </div>
                    </div>

                    {/* Card 5 - Opportunities */}
                    <div className="bg-yellow-200 rounded-lg p-6 flex flex-col justify-between shadow-md">
                        <h3 className="text-2xl font-bold">130,000+</h3>
                        <p className="text-gray-700">Opportunities</p>
                        <div className="mt-4 space-y-2">
                            <div className="bg-white p-2 rounded shadow-sm">
                                Flipkart GRiD 5.0 - 397,375 registered
                            </div>
                            <div className="bg-white p-2 rounded shadow-sm">
                                Amazon ACE Challenge
                            </div>
                        </div>
                    </div>

                    {/* Card 6 - Assessments */}
                    <div className="bg-green-200 rounded-lg p-6 flex flex-col justify-between shadow-md">
                        <h3 className="text-2xl font-bold">22,300,000+</h3>
                        <p className="text-gray-700">Assessments</p>
                        <div className="flex space-x-2 mt-4">
                            <img src="https://via.placeholder.com/50" alt="assessment" className="w-12 h-12 rounded-full" />
                            <img src="https://via.placeholder.com/50" alt="assessment" className="w-12 h-12 rounded-full" />
                            <img src="https://via.placeholder.com/50" alt="assessment" className="w-12 h-12 rounded-full" />
                        </div>
                    </div>

                </div>
            </div>
            <div className="w-full py-10 px-15">
                <h2 className="text-3xl font-bold text-blue-900">{faq.head}</h2>
                <p className="text-gray-600 mt-2 text-left">{faq.description}</p>

                <div className="mt-6 space-y-4">
                    {faq?.faqs?.map((faq, index) => (
                        <div key={index} className="border-b border-gray-300">
                            <button
                                className="w-full text-left py-3 text-lg flex justify-between items-center hover:text-blue-500 cursor-pointer"
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            >
                                {faq.question}
                                <span
                                    className={`text-gray-500 transition-transform duration-300 hover:rotate-180 ${openIndex === index ? "rotate-270" : "rotate-90"}`}
                                >
                                    <ChevronRight />
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
                            >
                                <p className="text-gray-700 pb-4">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Contact />
            <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Inquiries Card */}
                        <div className="bg-blue-50 rounded-lg p-6 space-y-4">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl"><Phone /></span>
                                <h3 className="text-xl font-bold text-gray-800">Inquiries</h3>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">Partnerships-</p>
                                <a href="mailto:partner@unstop.com" className="text-blue-600">partner@skillheed.com</a>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">Sales Inquiries-</p>
                                <a href="mailto:sales@unstop.com" className="text-blue-600">sales@skillheed.com</a>
                                <p className="text-gray-600">+91 9560994962</p>
                                <p className="text-gray-600">(Monday to Friday, 9 AM to 6 PM)</p>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">Helpdesk and general queries-</p>
                                <a href="mailto:support@unstop.com" className="text-blue-600">support@skillheed.com</a>
                            </div>
                        </div>

                        {/* Addresses Card */}
                        <div className="bg-blue-50 rounded-lg p-6 space-y-4">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl"><MapPin /></span>
                                <h3 className="text-xl font-bold text-gray-800">Our Addresses</h3>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">Delhi Office-</p>
                                <p className="text-gray-600">
                                    Skillheed, B-50, Naharpur Market  Rohini Sec-7, New Delhi - 110085
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">Registered Office-</p>
                                <p className="text-gray-600">
                                    Skillheed c/o NICKICON Information Technology Private Limited, Rohini Sec-7, New Delhi - 110085
                                </p>
                            </div>
                        </div>

                        {/* Company Card */}
                        <div className="bg-blue-50 rounded-lg p-6 space-y-4">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl"><Building2 /></span>
                                <h3 className="text-xl font-bold text-gray-800">Company</h3>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">Company Name-</p>
                                <p className="text-gray-600">NICKICON Information Technology Pvt. Ltd.</p>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">GST Number-</p>
                                <p className="text-gray-600">0RRRJIG66C1ZP</p>
                            </div>
                            <div>
                                <p className="text-gray-600 font-semibold">PAN Number-</p>
                                <p className="text-gray-600">PANIN366C</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact_Us