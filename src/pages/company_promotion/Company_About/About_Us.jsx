import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Building2, ChevronLeft, ChevronRight, MapPin, Phone } from "lucide-react";
import { GrNext, GrPrevious } from "react-icons/gr";
import FAQ from "@/components/FAQ/FAQ";
import Contact from "@/components/Contact/Contact";

const About_Us = () => {
  const testimonials = [
    {
      quote:
        "The personal care was comprehensive, and the support I received from the clinic's staff was outstanding. Medi Clinic truly prioritizes the well-being of their patients.",
      name: "Marnie Joy",
      role: "Patient",
      image: "https://via.placeholder.com/40",
    },
    {
      quote:
        "The service at Medi Clinic exceeded my expectations. Everyone was so caring, and I felt supported throughout my entire treatment.",
      name: "John Doe",
      role: "Patient",
      image: "https://via.placeholder.com/40",
    },
    {
      quote:
        "I felt heard and cared for throughout my journey at Medi Clinic. Highly recommend their team for excellent service and attention.",
      name: "Sara Lee",
      role: "Patient",
      image: "https://via.placeholder.com/40",
    },
  ];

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

  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true, // Disabling default arrows
  };

  return (
    <div className="bg-white">
      <div className="bg-yellow-300 px-4 text-center h-auto md:h-88 pb-5">
        <div className="max-w-1xl mx-auto bg-yellow-300 px-4 text-center">
          <div className="max-w-4xl mx-auto pt-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About us</h2>
            <p className="text-gray-700 text-base mb-12">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-30">
          <img
            src="https://via.placeholder.com/300x200"
            alt="Team Work"
            className="rounded-xl shadow-lg object-cover w-66 h-55"
          />
          <img
            src="https://via.placeholder.com/300x200"
            alt="Meeting"
            className="rounded-xl shadow-lg object-cover w-full h-35 mt-8"
          />
          <img
            src="https://via.placeholder.com/300x200"
            alt="Collaboration"
            className="rounded-xl shadow-lg object-cover w-full h-55"
          />
          <img
            src="https://via.placeholder.com/300x200"
            alt="Online Discussion"
            className="rounded-xl shadow-lg object-cover w-full h-35 mt-8"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto gap-8 px-4 mb-16 m-80">
        <div>
          <h3 className="text-4xl font-semibold text-gray-900 mb-4">
            We make sure your idea & creation <br />
            delivered properly
          </h3>
        </div>
        <div className="grid md:grid-cols-2">
          <p className="text-gray-600 mb-4">
            Pellentesque mollis urna vel semper egestas. Duis ac dictum lacus.
            Sed sagittis non nunc ac malesuada.
          </p>
          <p className="text-gray-600">
            Aliquet eu eleifend urna. Etiam nec porttitor erat. Fusce euismod
            ipsum eget nunc pulvinar feugiat.
          </p>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>

      <div className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-4 items-center">
          <div className="bg-gray-300 h-64 rounded-lg"></div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              We empower small business owners
            </h3>
            <p className="text-gray-600 mb-4">
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p className="text-green-600 italic border-l-4 border-yellow-600 pl-2">
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua."
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Section */}
          <div className="relative">
            <button className="bg-yellow-400 text-sm text-gray-900 font-semibold px-4 py-1 rounded-full mb-4">
              Why Choose Medi Clinic
            </button>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Unique Approach To Your Health Needs
            </h2>

            <Slider ref={sliderRef} {...settings}>
              {/* Dynamically rendering testimonial slides */}
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-green-100 rounded-2xl p-6">
                  <p className="text-gray-700 mb-4">{testimonial.quote}</p>
                  <div className="flex items-center mt-4">
                    <img
                      src={testimonial.image}
                      alt="Patient"
                      className="w-10 h-10 rounded-full mr-3"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
            <div className="flex gap-2 justify-end mt-8 absolute md:top-58 md:left-110 top-35 left-42">
              <button
                className="shadow-lg border-[1px] p-4 rounded-full cursor-pointer"
                onClick={() => sliderRef.current.slickPrev()}
              >
                <GrPrevious />
              </button>

              <button
                className="shadow-lg border-[1px] p-4 rounded-full cursor-pointer"
                onClick={() => sliderRef.current.slickNext()}
              >
                <GrNext />
              </button>
            </div>
          </div>

          {/* Right Section: Grid with Images and Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <img
              src="https://via.placeholder.com/300x200"
              alt="Doctor and Patient"
              className="rounded-2xl object-cover shadow-md w-full"
            />
            <div className="bg-purple-200 rounded-2xl flex flex-col justify-center items-center p-6 shadow-md">
              <p className="text-3xl font-bold text-gray-900">25K+</p>
              <p className="text-gray-700 text-sm">Happy Patients</p>
            </div>
            <div className="bg-blue-200 rounded-2xl flex flex-col justify-center items-center p-6 shadow-md">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                alt="Google"
                className="w-10 h-10 mb-2"
              />
              <p className="text-3xl font-bold text-gray-900">4.9</p>
              <p className="text-gray-700 text-sm">Google Ratings</p>
            </div>
            <img
              src="https://via.placeholder.com/300x200"
              alt="Patient Care"
              className="rounded-2xl object-cover shadow-md w-full"
            />
          </div>
        </div>
      </div>

      <div className="text-center py-16 px-4">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          We help businesses to grow faster and bigger
        </h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center py-16 px-4">
        <div className="bg-yellow-300 p-8 rounded-lg cursor-pointer hover:bg-yellow-400 transition">
          <p className="text-lg font-medium text-gray-900">\u2197 Visit site</p>
          <p className="text-gray-600">Professional Team</p>
        </div>
        <div className="bg-yellow-100 p-8 rounded-lg">
          <p className="text-lg font-medium text-gray-900">Target Oriented</p>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur.
          </p>
        </div>
        <div className="bg-yellow-100 p-8 rounded-lg">
          <p className="text-lg font-medium text-gray-900">Success Guarantee</p>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur.
          </p>
        </div>
      </div>

      <FAQ faq={faqData}/>
      
      <Contact/>

      <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Inquiries Card */}
            <div className="bg-blue-50 rounded-lg p-6 space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl"><Phone/></span>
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
  );
};

export default About_Us;
