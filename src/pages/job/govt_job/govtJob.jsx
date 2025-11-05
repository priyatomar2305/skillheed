import { getapi } from '@/Api/GetApi';
import CardSlider from '@/components/CardSlider/CardSlider';
import PageIntro from '@/components/PageIntro/PageIntro';
import React, { useEffect, useState } from 'react'
import { FaBriefcase } from 'react-icons/fa';
import { FiSearch } from 'react-icons/fi';

export default function GovtJob() {
  const [govtJob, setgovtJob] = useState();
  const [formattedgovtJob, setformattedgovtJob] = useState();
  const introData2 = {
    title: "Secure Your Future with Government Jobs 🏛️",
    description: "Find the latest government job openings and prepare for exams with expert guidance and resources.",
    starRating: 4.7,
    reviews: "3M",
    imageSrc: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364284/government_jobs.png", // Replace with an actual image URL
    stats: [
      { value: "500K+", label: "Successful Candidates" },
      { value: "1,000+", label: "Job Listings" },
      { value: "300+", label: "Exam Prep Resources" },
    ],
    buttons: [
      { text: "Apply Now", icon: <FaBriefcase size={20} />, bgClass: "bg-green-500 text-white" },
      { text: "View Openings", icon: <FiSearch size={20} />, bgClass: "bg-blue-500 text-white" }
    ]
  };

  const benefits = [
    {
      id: 1,
      title: "Answer Key",
      description:
        "Government jobs provide a clear path to success with well-defined job roles, responsibilities, and a structured career progression, much like an answer key guiding you.",
      icon: "💻",
    },
    {
      id: 2,
      title: "Previous Year Papers",
      description:
        "In government jobs, past experience plays a crucial role. Just like reviewing previous year papers, you build on your knowledge and skills over time for future growth.",
      icon: "🧩",
    },
    {
      id: 3,
      title: "Syllabus",
      description:
        "Government job positions often come with a well-structured syllabus or training programs that ensure employees are well-prepared for their tasks and responsibilities.",
      icon: "💬",
    },
    {
      id: 4,
      title: "Admit Cards",
      description:
        "Getting into a government job often requires passing exams, much like an admit card granting access to the next step in the process. It symbolizes a chance for success.",
      icon: "📚",
    },
  ];

  const content = {
    title: {
      name: 'Top ',
      span: 'Government Jobs' 
    },
    description: 'Equip yourself with optimal preparation strategies to successfully navigate pre-assessment rounds and competitive exams.'
  }

  const allGovtJobs = async () => {
    const response = await getapi("/govtjob/get_all")
    const formattedData = response.map((data)=>({
      id: data.govtjobid,
      title: data.govtjobtittle,
      description: data.govtjobDes,
      img: data.govtavtar,
      lastdate: data.lastdate,
      location: data.location.state,
    }))
    setformattedgovtJob(formattedData);
  }
  useEffect(() => {
    allGovtJobs();
  }, [])



  return (
    <div>
      <PageIntro introData={introData2} />

      <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-8">
            Our Top Faciltices<br /> Government
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="bg-white rounded-2xl shadow-md p-6 flex items-start gap-4">
                <div>
                  <h3 className="text-xl text-left font-semibold text-gray-800 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm text-left leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
                <div className="text-4xl">{benefit.icon}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl shadow-md p-8 flex items-start gap-4">
            <div className="text-5xl">🏆</div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                Results
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Government jobs offer stability, growth, and opportunities for lifelong learning. By pursuing a career in the public sector, individuals take the first step toward a fulfilling and secure future.
              </p>

            </div>
          </div>
        </div>
      </div>

      <CardSlider content={content} cardType={"govtjob"} data={formattedgovtJob}/>


      <div className="bg-gray-50 py-16 px-6 sm:px-12 lg:px-24 space-y-24">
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
      
      <div className="bg-gray-50 py-16 px-6 sm:px-12 lg:px-24 space-y-24">
        <section className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="bg-white rounded-xl shadow-lg p-6 w-80 mx-auto relative z-10">
              <h4 className="font-semibold text-gray-800 mb-4">Application Process</h4>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>ID: 100</span>
                <span>$10,000</span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Simple and Transparent Application Process for Government Jobs
            </h2>
            <ul className="text-gray-600 space-y-4">
              <li className="flex items-start gap-2">
                <span className="text-green-500 text-lg">✔️</span>
                Transparent and clear job requirements, ensuring you know exactly what’s needed to apply.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 text-lg">✔️</span>
                Government job exams are structured to ensure a fair and equal opportunity for all applicants.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 text-lg">✔️</span>
                Training and development programs ensure your skills grow in your chosen field.
              </li>
            </ul>
            <button className="mt-6 bg-sky-400 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-sky-500 transition">
              Apply Now
            </button>
          </div>
        </section>
      </div>

      <div className="bg-gray-500 border-1 border-gray-200 rounded-xl shadow-lg w-[95%] mx-auto flex flex-col md:flex-row items-center justify-between py-5 px-10">
        <div className="text-center md:text-left space-y-2">
          <span className="text-blue-400 text-3xl">📧</span>
          <h3 className="text-white text-xl font-semibold">Subscribe to Newsletter</h3>
          <h3 className="text-gray-300 text-sm">Get the latest updates on government jobs</h3>
        </div>

        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative w-full md:w-64">
            <input
              type="email"
              id="input-group-1"
              className="bg-white border border-gray-200 text-black text-sm rounded-lg focus:ring-gray-400 focus:border-gray-400 block w-full pl-10 p-2.5"
              placeholder="name@flowbite.com"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <svg
                className="w-4 h-4 text-black"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 16"
              >
                <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
              </svg>
            </div>
          </div>

          <button className="bg-sky-400 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-sky-500 transition duration-300">
            Subscribe
          </button>
        </div>
      </div>
      
    </div>

  )
}
