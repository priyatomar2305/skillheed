import React, { useState } from 'react'
import { ArrowRight } from 'lucide-react';


const FAQ_ = () => {

    const videoUrl = "https://www.youtube.com/embed/0ximTVU-bK4";
    const navLinks = [
        "Opportunity Listing Guide",
        "Dashboard Tour",
        "Hosting a Quiz on Unstop",
        "Hosting a Hackathons on Unstop",
        "Hosting a Job/Internship on Unstop",
        "Sending Emails to Participants",
        "Send Certificates through Unstop",
        "Evaluation of Submissions on Unstop",
        "Tags Feature in Quiz",
        "Uploading Quiz Questions",
        "Creating a Festival on Unstop"
    ];

    const questions = [
        "I cannot find my organization in the dropdown while listing an opportunity. What should I do?",
        "How much time does it take for an opportunity to get approved?",
        "How can I send communication emails to the participants from the platform?",
        "When can I list my internship/job for the same profile again?",
        "What all services do Unstop provide for the recruitment?",
        "We wish to use Psychometric and Gamified Assessments to shortlist candidates. How to go about it?",
        "We are looking to execute our employer branding and employee engagement campaigns, how do we do that?"
    ];

    const answerSteps = [
        "Head on to the create page",
        "Click on the type of opportunity you wish to list i.e., “Jobs” or “Internships”.",
        "Complete filling all the steps of the listing, add basic details, roles/responsibilities, stipend/salary details, etc.",
        "Once done, click on next and wait for the microsite to get created.",
        "Now, verify all the details and publish the opportunity. Your opportunity will instantly go live in Private mode and will take a few hours to be approved in Public mode so that it gets shown on the website."
    ];

    const infoNote = `Note: If you're an organization and not an institute/school, please list the opportunity using your official email id (having company domain name e.g. support@unstop.com).`;

    
    const faqData = [
        { title: 'General FAQs for Organizers', icon: '❓', bg: 'bg-blue-100', iconColor: 'text-blue-600' },
        { title: 'Quiz-Related Queries', icon: '❔', bg: 'bg-green-100', iconColor: 'text-green-600' },
        { title: 'Hackathon/Coding Contest Related Queries', icon: '🧑‍💻', bg: 'bg-red-100', iconColor: 'text-red-600' },
        { title: 'Submission/Case Study Competition Related Queries', icon: '📋', bg: 'bg-pink-100', iconColor: 'text-pink-600' },
        { title: 'Simulation Game Related Queries', icon: '🎮', bg: 'bg-purple-100', iconColor: 'text-purple-600' },
        { title: 'Payment-Related Queries', icon: '💳', bg: 'bg-blue-100', iconColor: 'text-blue-600' },
        { title: 'Certificate-Related Queries', icon: '📄', bg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
        { title: 'Queries related to changes in the opportunity once it is approved', icon: '🧾', bg: 'bg-red-100', iconColor: 'text-red-600' },
    ];
    
    const [selected, setSelected] = useState(false);
    const [show, setShow] = useState("Tab1");

  return (
  <>
    <div className='flex justify-between  w-[95%] m-auto mt-12'>
        <div>
                  <h1 className='text-[24px] font-semibold text-[#383838]'>Frequently Asked Questions (FAQs)</h1>
                  <h4 className='text-[15px] leading-[25px] max-w-150 mt-3.5'>Have doubts and queries cropping up? Here are a few frequently asked questions and their answers to help you. We promise we have covered all bases!</h4>
        </div>


        <div>
            2
        </div>

         

    </div>

          <div className='flex justify-between  w-[95%] m-auto mt-12 bg-[#ECEFF3] h-14 rounded-3xl items-center py-0 px-[10px]'>
              <button
                  onClick={() => setShow("Tab1")}
                  className={`text-[11px] px-4 text-black h-[40px] flex items-center rounded-3xl p-2 cursor-pointer 
    ${show === "Tab1" ? "bg-[#005f9e] text-white"  : "bg-transparent hover:bg-[#006fb5] hover:text-white"}`}
              >
                  Organizing a competition/event on Unstop?
          </button>

          
              <button
                  onClick={() => setShow("Tab2")}
                  className={`text-[11px] px-4 text-black h-[40px] flex items-center rounded-3xl p-2 cursor-pointer 
    ${show === "Tab2" ? "bg-[#005f9e] text-white" : "bg-transparent hover:bg-[#006fb5] hover:text-white"}`}
              >
                  Recruiting through Unstop?
          </button>
              <button
                  onClick={() => setShow("Tab3")}
                  className={`text-[11px] px-4 text-black h-[40px] flex items-center rounded-3xl p-2 cursor-pointer 
    ${show === "Tab3" ? "bg-[#005f9e] text-white" : "bg-transparent hover:bg-[#006fb5] hover:text-white"}`}
              >
                  Participating in a competition/event on Unstop?
          </button>
              <button
                  onClick={() => setShow("Tab4")}
                  className={`text-[11px] px-4 text-black h-[40px] flex items-center rounded-3xl p-2 cursor-pointer 
    ${show === "Tab4" ? "bg-[#005f9e] text-white" : "bg-transparent hover:bg-[#006fb5] hover:text-white"}`}
              >
                  Other General Queries
          </button>
              <button
                  onClick={() => setShow("Tab5")}
                  className={`text-[11px] px-4 text-black h-[40px] flex items-center rounded-3xl p-2 cursor-pointer 
    ${show === "Tab5" ? "bg-[#005f9e] text-white" : "bg-transparent hover:bg-[#006fb5] hover:text-white"}`}
              >
                  Explanatory Videos
          </button>

    </div>


          {
              (show === "Tab1"|| show === "Tab3") && (
                  <div className="p-8 bg-gray-50 min-h-screen">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                          {faqData.map((item, idx) => (
                              <div
                                  key={idx}
                                  className="bg-white rounded-xl shadow hover:shadow-md transition duration-300 p-6 flex flex-col justify-between"
                              >
                                  <div className="flex flex-col items-center gap-4">
                                      <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${item.bg}`}>
                                          <span className={`text-2xl ${item.iconColor}`}>{item.icon}</span>
                                      </div>
                                      <h3 className="text-center text-sm font-medium text-gray-700">{item.title}</h3>
                                  </div>
                                  <div className="mt-6 flex justify-center items-center text-blue-600 font-semibold hover:underline cursor-pointer">
                                      View <ArrowRight className="ml-1 w-4 h-4" />
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              )
          }

          

       {
        (show === "Tab2"|| show === "Tab4") && (
                  <div className="flex flex-col md:flex-row h-screen p-6 bg-white">
                      {/* Left Questions */}
                      <div className="md:w-1/3 border-r md:pr-6">
                          <h2 className="text-blue-600 font-semibold text-lg mb-4">
                              Frequently Asked Questions
                          </h2>
                          <ul className="space-y-4 text-gray-700 text-sm">
                              {questions.map((q, i) => (
                                  <li
                                      key={i}
                                      onClick={() => setSelected(i)}
                                      className={`cursor-pointer hover:text-blue-600 ${selected === i ? "text-blue-700 font-semibold" : ""
                                          }`}
                                  >
                                      • {q}
                                  </li>
                              ))}
                          </ul>
                      </div>

                      {/* Right Answer */}
                      <div className="md:w-2/3 md:pl-10 mt-6 md:mt-0">
                          <h3 className="font-medium text-gray-800 text-lg mb-4">
                              Please follow the below-mentioned steps:
                          </h3>
                          <ol className="list-decimal list-inside text-gray-700 text-sm space-y-2">
                              {answerSteps.map((step, index) => (
                                  <li key={index}>{step}</li>
                              ))}
                          </ol>

                          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mt-6 rounded">
                              <p className="text-sm text-gray-800">
                                  <strong className="text-blue-800">Note:</strong> {infoNote}
                              </p>
                          </div>
                      </div>
                  </div>
        )
       }


        { show === "Tab5" && (
            
        
              <div className="flex flex-col md:flex-row h-screen bg-white">
                  {/* Sidebar */}
                  <div className="md:w-1/3 border-r p-6 bg-gray-50">
                      <h2 className="text-lg font-semibold mb-4 text-blue-600">How-To Guides</h2>
                      <ul className="space-y-3 text-gray-700 text-sm">
                          {navLinks.map((link, index) => (
                              <li
                                  key={index}
                                  className="cursor-pointer hover:text-blue-600 transition-all duration-150"
                              >
                                  • {link}
                              </li>
                          ))}
                      </ul>
                  </div>

                  {/* Main Video Content */}
                  <div className="md:w-2/3 p-6 flex flex-col items-center justify-center text-center">
                      <div className="w-full max-w-3xl">
                          <iframe
                              className="w-full h-64 md:h-96 rounded-md shadow-lg"
                              src={videoUrl}
                              title="Unstop Introduction"
                              frameBorder="0"
                              allowFullScreen
                          ></iframe>
                      </div>

                      <div className="mt-6 flex flex-col items-center">
                          <img
                              src="https://storage.googleapis.com/pai-images/8d56b6f071214a5eb4b54e528e40059e.png"
                              alt="Unstop Character"
                              className="w-32 md:w-44"
                          />
                          <h1 className="text-2xl font-bold text-blue-800 mt-4">unstop</h1>
                          <p className="text-gray-600 text-sm mt-1">
                              Connecting Unstoppable Talent with the World!
                          </p>
                      </div>
                  </div>
              </div>
        )

        }
  </>
  )
}

export default FAQ_
