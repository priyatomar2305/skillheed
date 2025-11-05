

const solutions = [
  { name: "engage-branding", link: "/under-development/online-engagement" },
  { name: "hiring-platform", link: "/under-development/hiring-platform" },
  { name: "FAQs", link: "/under-development/faq" },
];

const products = [
  { name: "technology platform", link: "/technology-platform" },
  { name: "online recruitment platform", link: "/online-assessment" },
  { name: "Proctoring", link: "/online-proctoring" },
  { name: "Coding Interview", link: "/coding-interview" },
  { name: "Skillheed IQ Program", link: "/IQ_Program" },
];

const participate = [
  { name: "competitions & challenges", link: "/explore/competition" },
  { name: "quizzes", link: "/explore/competition?competitionType=quizz" },
  { name: "hackathons", link: "/explore/competition?competitionType=hackthons" },
  { name: "workshops & webinars", link: "/explore/competition?competitionType=workshop" },
  { name: "conferences", link: "/explore/competition?competitionType=conferences" },
  { name: "cultural events", link: "/explore/competition?competitionType=cultural-events" },
  { name: "college festivals", link: "/explore/competition?competitionType=college-convests" },
];

const apply = [
  { name: "Internships", link: "/explore/jobs/private-job?jobType=Internship" },
  { name: "Jobs", link: "/explore/jobs/private-job" },
  { name: "Govt Jobs", link: "/overall/job/govt/all" },
  { name: "Work From Home", link: "/explore/jobs?jobType=Work From Home" },
  { name: "Walk-in Jobs", link: "/explore/jobs/private-job?jobType=Walk-in" },
  { name: "Fresher Jobs", link: "/explore/jobs/private-job?jobType=Fresher" },
];


const learn = [
  { name: "India's Top Institute", link: "/institution" },
  { name: "Courses", link: "/explore/courses" },
  { name: "Top In-Demand Courses", link: "/explore/courses" },
  { name: "Certifications", link: "/explore/courses?featured=certification" },
  { name: "Live Classes", link: "/explore/courses?courseCategory=live-classes" },
  { name: "Mock Interviews", link: "/explore/courses?courseCategory=mock-interview" },
  { name: "Career Guidance", link: "/explore/courses?courseCategory=career-guidance" },
];


const practice = [
  { name: "MCQ mock tests", link: "/practice" },
  { name: "Code & Ace Hiring assessments", link: "/practice/code-conquest" },
  { name: "100-Day of Coding sprint", link: "/practice/100-days-of-code" },
];

const properties = [
  { name: "skillheed hackthon fest", link: "/under-development/skillheed hackathon festival" },
  { name: "Skill heed Talents Report", link: "/under-development/skillheed talents report" },
  {
    name: "online quizzing fest",
    link: "/under-development/online quizzing festival",
  },
];

const Mentorship = [
  { name: "Mentorship", link: "/mentor" },
  { name: "Explore Mentors", link: "/mentor" },
  { name: "be a mentor", link: "/join-mentor" },
];

const Download = [
  { name: "Result", link: "/govt-job" },
  { name: "Admit Card", link: "/govt-job" },
];

const stationery = [
  { name: "stationery", link: "/stationery" },
  { name: "books", link: "/stationery" },
  { name: "collage project", link: "/stationery" },
];

const Vision = [
  { name: "About Us", link: "/about-us" },
  { name: "Terms Conditions", link: "/terms-conditions" },
  { name: "Privacy Policy", link: "/privacy-policy" },
  // { name: "Blog", link: "/blog" },
  { name: "Contact Us", link: "/contact-us" },
  { name: "Carrers", link: "/under-development/carrers" },
  { name: "Testimonials", link: "/under-development/testimonials" },
  { name: "Community Feed", link: "/comunityfeed" },
];

const Becomeapatner = [
  { name: "Franchise Enquiry", link: "/under-development/franchise" },
  { name: "Engagment", link: "/under-development/online-engagement" },
];

const Providers = [
  { name: "Sell Courses", link: "/under-development/course sell" },
  { name: "List Business", link: "/under-development/list bussiness" },
  { name: "Advertise with Us", link: "/under-development/advertise With Us" },
  { name: "Become a Partner", link: "/under-development/become a partner" },
];

const sections = [
  { title: "Participate", items: participate },
  { title: "Apply", items: apply },
  { title: "Learn", items: learn },
  { title: "Mentorship", items: Mentorship },
  { title: "Practice", items: practice },  
  { title: "Download", items: Download },
  // { title: "Stationery", items: stationery },
  { title: "Products", items: products },
  { title: "Solutions", items: solutions },
  { title: "For Education Providers", items: Providers },
  { title: "Properties", items: properties },
  { title: "Become A Patner", items: Becomeapatner },
  { title: "Our Vision", items: Vision },
];

export default function Footer() {
  return (
    <footer className="bg-white mt-2 px-6 md:px-16 py-12 text-[#4B4B4B] border-t ">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto border-b pb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#2D2D2D]">
            Join our newsletter
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            We’ll send you a nice letter once per week. No spam.
          </p>
        </div>
        <form className="flex w-full md:w-auto gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-full px-4 py-2 text-sm w-full md:w-64 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-sky-600 cursor-pointer text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-[#4c1d95]"
          >
            Subscribe
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 mt-4 justify-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 text-sm text-gray-700">
        <div className="pt-4">
          <div className="ml-2.5">
            <img
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/logo2_qfrefr.png"
              alt="Logo"
              loading="lazy"
              className="w-32 sm:w-40 md:w-48 mb-2.5"
            />
            <p>🔥Skillheed — Empowering Future-Ready Learners with Real-World Skills.</p>
            <p className="mt-2">Made with ❤️ and SKillheed Team</p>
          </div>
        </div>
        {sections.map((section, index) => (
          <div key={index} className="">
            <h4 className="text-base font-semibold mb-3 capitalize text-black">
              {section.title}
            </h4>
            <ul className="space-y-2">
              {section.items.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.link}
                    className="hover:text-blue-600 transition-all duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t flex flex-col md:flex-row justify-center items-center text-xs text-gray-500 gap-4">
        <p>© 2023 Nickicon Information Technology Pvt. Ltd. All rights reserved.</p>
        {/* <div className="flex gap-4 text-[#2D2D2D]">
          <twitter className="w-4 h-4 hover:text-[#5B21B6]" />
          <Linkedin className="w-4 h-4 hover:text-[#5B21B6]" />
          <Facebook className="w-4 h-4 hover:text-[#5B21B6]" />
          <Github className="w-4 h-4 hover:text-[#5B21B6]" />
          <Dribbble className="w-4 h-4 hover:text-[#5B21B6]" />
        </div> */}
      </div>
    </footer>
  );
}
