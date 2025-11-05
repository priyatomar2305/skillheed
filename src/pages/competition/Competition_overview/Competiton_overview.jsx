import { postapi } from "@/Api/PostApi";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Share2,
  Heart,
  Mail,
  Phone,
  Globe,
  Briefcase,
  Users as TeamIcon,
  Building,
  Linkedin,
  Twitter,
  Facebook,
  Trophy,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const rewards = [
  {
    title: "Winner",
    description: "Upto 55k (includes Cash and Goodies)",
    amount: "₹ 55,000",
    image:
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740377790/image_1_f53qry.png",
  },
  {
    title: "First Runner Up",
    description: "Upto 30k (includes Cash and Goodies)",
    amount: "₹ 30,000",
    image:
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740377791/image_2_b0a68m.png",
  },
  {
    title: "Second Runner Up",
    description: "Upto 15k (includes Cash and Goodies)",
    amount: "₹ 15,000",
    image:
      "https://res.cloudinary.com/dkoigiy5u/image/upload/v1740377884/image_3_lhszcd.png",
  },
];
const tabs = [
  { id: "about", label: "About" },
  { id: "rounds", label: "Rounds" },
  { id: "rewards", label: "Rewards" },
];
export const RewardCard = ({ title, description, amount, image }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 flex w-full max-w-md overflow-hidden">
      {/* Left Section: Text Content */}
      <div className="p-5 flex flex-col gap-1 flex-1">
        <h2 className="text-xl font-semibold text-gray-800 truncate">
          {title}
        </h2>
        <p className="text-gray-600 text-sm line-clamp-2">{description}</p>
        {amount && (
          <p className="text-xl font-bold text-green-600 mt-1">{amount}</p>
        )}
        <div className="mt-1">
          <button className="bg-blue-100 text-blue-500 px-3 py-1.5 rounded-md flex items-center gap-1 text-smtransition-colors duration-150">
            <span>📜</span>
            <span>Certificate</span>
          </button>
        </div>
      </div>

      {/* Right Section: Image */}
      {image && (
        <div className="w-[130px] flex items-end">
          <img src={image} alt={title} className="" />
        </div>
      )}
    </div>
  );
};

export default function Competiton_overview() {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(42);
  const [eventData, setDataEvent] = useState(null);
  const [showOrgDetails, setShowOrgDetails] = useState(false);
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("about");

  // Define tabs

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const yOffset = -100; // Adjust for fixed header
    const y = element.getBoundingClientRect().top + window.scrollY + yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });

    if (typeof setActiveTab === "function") {
      setActiveTab(sectionId);
    }
  };

  const fetchData = async () => {
    try {
      const response = await postapi("get/by_id/hostevent/", {
        eventID: id,
      });
      setDataEvent(response);
    } catch (err) {
      throw err;
    }
  };

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount((prev) => prev - 1);
    } else {
      setLikeCount((prev) => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  // Handle share button click
  const handleShare = () => {
    // Implement share functionality
    if (navigator.share) {
      navigator
        .share({
          title: eventData?.title,
          text: `Check out this coding challenge: ${eventData?.title}`,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing:", error));
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => alert("Link copied to clipboard!"))
        .catch((err) => console.error("Could not copy text: ", err));
    }
  };

  // Format date range for display
  const formatDateRange = () => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    const start = new Date(eventData?.timeline?.startDate);
    const end = new Date(eventData?.timeline?.endDate);

    return `${start.toLocaleDateString(
      "en-US",
      options
    )} - ${end.toLocaleDateString("en-US", options)}`;
  };

  const toggleOrgDetails = () => {
    setShowOrgDetails(!showOrgDetails);
  };

  const [expandedRounds, setExpandedRounds] = useState([]);
  const toggleRound = (index) => {
    setExpandedRounds((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const eventDescription = eventData?.description || "";

  // Find the index where "Highlights" section starts
  const highlightIndex = eventDescription.indexOf(
    "<p><strong>Highlights:</strong></p>"
  );

  // Extract main description and highlights section
  const mainDescription =
    highlightIndex !== -1
      ? eventDescription.substring(0, highlightIndex)
      : eventDescription;
  const highlightsSection =
    highlightIndex !== -1 ? eventDescription.substring(highlightIndex) : "";

  // Extract the <ul> content inside highlights
  const highlightMatch = highlightsSection.match(/<ul>(.*?)<\/ul>/s);
  const highlightItems = highlightMatch
    ? highlightMatch[1].match(/<li>(.*?)<\/li>/g)
    : [];

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "-20% 0px -80% 0px", // Adjust these values to change when tabs become active
      threshold: 0,
    };

    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);

    // Observe all sections
    ["about", "rounds", "rewards"].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-gray-50 overflow-auto">
    <div className="flex justify-center items-center bg-gray-50 p-4">
      <img
        src={eventData?.companylogo}
        alt=""
        className="w-full h-100 rounded-lg max-h-[200px] sm:max-h-[300px] md:max-h-[400px]"
      />
    </div>

    <div className="flex flex-col lg:flex-row justify-center items-start gap-4 p-4 max-w-7xl mx-auto">
      <div
        className="w-full lg:w-3/4 bg-white rounded-lg shadow-lg p-8 overflow-auto scroll-smooth h-[100vh]"
        id="no-scrollbar"
      >
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
          <div className="flex items-center mb-4 md:mb-0">
            <img
              src={eventData?.companylogo}
              alt="Company Logo"
              className="w-16 h-16 rounded-lg object-cover mr-4"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                {eventData?.title}
              </h1>
              <p className="text-gray-600 text-sm">
                Organized by {eventData?.organisation?.name}
              </p>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center px-4 py-2 rounded-full border transition-all ${
                isLiked
                  ? "bg-red-50 text-red-500 border-red-200"
                  : "bg-gray-50 text-gray-600 border-gray-200"
              }`}
            >
              <Heart
                className={`mr-2 h-5 w-5 ${
                  isLiked ? "fill-red-500 text-red-500" : ""
                }`}
              />
              <span>{likeCount}</span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center px-4 py-2 rounded-full bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <Share2 className="mr-2 h-5 w-5" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Organization Section */}
        <div className="mb-6" id="organizer">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              About the Organizer
            </h2>
            <button
              onClick={toggleOrgDetails}
              className="text-blue-600 text-sm font-medium hover:underline"
            >
              {showOrgDetails ? "Show Less" : "Show More"}
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-50 rounded-lg">
            <div className="">
              <p className="text-gray-800 mb-4 text-sm">
                {eventData?.organisation?.description}
              </p>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  showOrgDetails
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                  <div className="flex items-center">
                    <Briefcase className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      Industry: {eventData?.organisation?.industry}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <TeamIcon className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      Size: {eventData?.organisation?.company_size} employees
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Building className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      Founded: {eventData?.organisation?.founded_year}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Globe className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      <a
                        href={eventData?.organisation?.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Visit Website
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Linkedin className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      <a
                        href={eventData?.organisation?.social_media?.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-800"
                      >
                        Linkedin
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Twitter className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      <a
                        href={eventData?.organisation?.social_media?.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:text-blue-600"
                      >
                        Twitter
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Facebook className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      <a
                        href={eventData?.organisation?.social_media?.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-800 hover:text-blue-900"
                      >
                        Facebook
                      </a>
                    </span>
                  </div>
                </div>

                <h4 className="font-bold text-gray-800 mt-3 mb-1">
                  Contact Information
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <Mail className="text-gray-500 mr-2 h-4 w-4" />
                    <a
                      href={`mailto:${eventData?.organisation?.contact?.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {eventData?.organisation?.contact?.email}
                    </a>
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="text-gray-500 mr-2 h-4 w-4" />
                    <a
                      href={`tel:${eventData?.organisation?.contact?.phone}`}
                      className="text-blue-600 hover:underline"
                    >
                      {eventData?.organisation?.contact?.phone}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="text-gray-500 mr-2 h-4 w-4" />
                    <span className="text-gray-600 text-sm">
                      {eventData?.organisation?.location?.city},{" "}
                      {eventData?.organisation?.location?.state},{" "}
                      {eventData?.organisation?.location?.country}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Event Details - Only visible on mobile/tablet */}
        <div className="lg:hidden mb-2">
          <div className="bg-white border border-gray-200 p-5 rounded-lg">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-start align-center">
                <Calendar className="text-blue-600 mr-3 mt-1 h-4 w-4" />
                <div>
                  <h3 className="font-medium text-sm text-gray-700">
                    Date & Time
                  </h3>
                  <p className="text-gray-600 text-sm">{formatDateRange()}</p>
                  <p className="text-gray-600 text-sm">
                    {eventData?.timeline?.startTime} -{" "}
                    {eventData?.timeline?.endTime}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="text-blue-600 mr-3 mt-1 h-5 w-5" />
                <div>
                  <h3 className="font-medium text-gray-700 text-sm">
                    Location
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {eventData?.location?.city}, {eventData?.location?.state},{" "}
                    {eventData?.location?.country}
                  </p>
                  <p className="text-gray-600 text-sm">
                    Mode: {eventData?.ModeofEvent}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="text-blue-600 mr-3 mt-1 h-5 w-5" />
                <div>
                  <h3 className="font-medium text-gray-700 text-sm">Participants</h3>
                  <p className="text-gray-600 text-sm">
                    {eventData?.participants?.currentCount} registered
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-full">
                  <button className="w-full mt-1 px-4 py-2.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors hover:cursor-pointer">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-[-32px] z-50 bg-white">
          <div className="mx-auto">
            <div
              className="flex space-x-8 overflow-x-auto p-4"
              id="no-scrollbar"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`py-2 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-8" id="about">
          <h2 className="font-bold text-gray-800 mb-4">
            About The Challenge
          </h2>
          <p
            className="text-gray-800 mb-6 text-sm"
            dangerouslySetInnerHTML={{ __html: mainDescription }}
          ></p>

          {highlightItems.length > 0 && (
            <div>
              <h3 className=" font-semibold mb-2">Highlights:</h3>
              <ul className="space-y-2">
                {highlightItems.map((item, index) => (
                  <li key={index} className="flex align-center">
                    <span className="inline-block w-5 h-5 text-black-600 rounded-full text-center flex-shrink-0">
                      •
                    </span>
                    <span
                      className="text-gray-800 text-sm"
                      dangerouslySetInnerHTML={{
                        __html: item.replace(/<\/?li>/g, ""),
                      }}
                    ></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Competition Rounds */}
        <div className="mb-8" id="rounds">
          <h2 className="text-xm font-bold text-gray-800 mb-4">
            Competition Rounds
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eventData?.rounds?.map((round, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <div
                  className="p-4 cursor-pointer"
                  onClick={() => toggleRound(index)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-bold text-blue-600 text-md">
                        {round?.basicdetails?.title}
                      </h3>
                      <div className="flex items-center mt-1 space-x-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                          {round.eventType.charAt(0).toUpperCase() +
                            round.eventType.slice(1)}
                        </span>
                        <span className="inline-flex items-center">
                          <Trophy className="h-4 w-4 text-amber-500 mr-1" />
                          <span className="text-gray-600 text-xs">
                            {round?.basicdetails?.max_mummarks} points
                          </span>
                        </span>
                      </div>
                    </div>
                    {expandedRounds.includes(index) ? (
                      <p className="text-black-600 text-xs font-medium hover:underline">
                        show less
                      </p>
                    ) : (
                      <p className="text-black-600 text-xs font-medium hover:underline">
                        show details
                      </p>
                    )}
                  </div>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    expandedRounds.includes(index)
                      ? "max-h-[800px]"
                      : "max-h-0"
                  }`}
                  style={{
                    transition: "max-height 0.5s ease-in-out",
                  }}
                >
                  <div className="p-4 pt-0 border-t border-gray-100">
                    <p className="text-gray-700 mb-2 text-sm mt-2">
                      {round?.basicdetails?.description}
                    </p>
                    <div className="bg-gray-50 p-4 rounded-md space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-600 mb-2">
                          Schedule
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex items-center">
                            <Calendar className="text-green-600 mr-2 h-4 w-4" />
                            <div>
                              <span className="text-xs text-gray-500">
                                START
                              </span>
                              <p className="text-sm text-gray-800">
                                {new Date(
                                  round?.basicdetails?.startdate
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="text-red-500 mr-2 h-4 w-4" />
                            <div>
                              <span className="text-xs text-gray-500">
                                END
                              </span>
                              <p className="text-sm text-gray-800">
                                {new Date(
                                  round?.basicdetails?.enddate
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center">
                          <Clock className="text-blue-500 mr-2 h-4 w-4" />
                          <div>
                            <span className="text-xs text-gray-500">
                              DURATION
                            </span>
                            <p className="text-sm text-gray-800">
                              {round?.basicdetails?.duration}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="text-purple-500 mr-2 h-4 w-4" />
                          <div>
                            <span className="text-xs text-gray-500">
                              PLATFORM
                            </span>
                            <p className="text-sm text-gray-800">
                              {round?.basicdetails?.platform}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rewards Section */}
        <div
          className="flex align-center flex-wrap mb-6 sm:mb-8"
          id="rewards"
        >
          <h1 className="text-md sm:text-md font-bold">Rewards and Prizes</h1>
          <div className="bg-white rounded-lg w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-2">
              {rewards.map((reward, index) => (
                <RewardCard key={index} {...reward} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="bg-gray-50 p-6 rounded-lg text-center" id="organizer">
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Ready to Conquer the Code?
          </h2>
          <p className="text-gray-600 mb-4">
            Join the challenge and showcase your programming skills!
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
              Register Now
            </button>
            <button
              onClick={handleShare}
              className="px-6 py-2 bg-white text-blue-600 font-medium rounded-md border border-blue-200 hover:bg-blue-50 transition-colors"
            >
              Share Event
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Desktop View Only */}
      <div className="hidden lg:block flex-1">
        {/* Event Details */}
        <div className="bg-white p-5 rounded-lg mb-8 shadow-md">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-start align-center">
              <Calendar className="text-gray-600 mr-2"  size={16} />
              <div>
                <p className="text-gray-600 text-sm">{formatDateRange()}</p>
                <p className="text-gray-600 text-sm">
                  {eventData?.timeline?.startTime} -{" "}
                  {eventData?.timeline?.endTime}
                </p>
              </div>
            </div>
            <div className="flex items-start align-center">
              <MapPin className="text-gray-600 mr-2"  size={16} />
              <div>
                <p className="text-gray-600 text-sm">
                  {eventData?.location?.city}, {eventData?.location?.state},{" "}
                  {eventData?.location?.country}
                </p>
                <p className="text-gray-600 text-sm">
                  Mode: {eventData?.ModeofEvent}
                </p>
              </div>
            </div>
            <div className="flex items-start align-center">
              <Users className="text-gray-600 mr-2"  size={16}/>
              <div>
                <p className="text-gray-600 text-sm">
                  {eventData?.participants?.currentCount} registered
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-full">
                <button className="w-full mt-1 px-4 py-2.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors hover:cursor-pointer">
                  Register Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
