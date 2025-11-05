import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import the navigation hook
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Building,
  Code,
  BarChart,
  Info,
  Share2,
  Briefcase,
  GraduationCap,
  FileCode,
  Link,
  UserCircle,
  ExternalLink,
  BriefcaseBusiness,
  Earth,
} from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AboutUser } from "./AboutUser/AboutUser";
import { SkillUser } from "./SkillsUser/SkillUser";
import { EducationUser } from "./EducationUser/EducationUser";
import { WorkExperienceUser } from "./WorkExperinceUser/WorkExperinceUser";
import { ProjectUser } from "./ProjectUser/ProjectUser";
import { UserSocialLink } from "./UserSocailLink/UserSocailLink";
import { useSelector } from "react-redux";

// Reusable tab content card with optional navigation functionality
const TabContentCard = ({
  title,
  description,
  icon,
  actionText,
  children,
  onActionClick,
  navigateTo,
}) => {
  const navigate = useNavigate();

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2 p-4 md:p-6">
        <CardTitle className="text-base md:text-lg flex justify-between items-center">
          {title}
          {navigateTo ? (
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-600 text-xs md:text-sm flex items-center gap-1"
              onClick={() => navigate(navigateTo)}
            >
              View Details <ExternalLink size={12} />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-600 text-xs md:text-sm"
              onClick={onActionClick}
            >
              {actionText}
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
        <p className="text-gray-500 text-xs md:text-sm">{description}</p>
        <div className="mt-4 flex justify-center">{children || icon}</div>

        {navigateTo && (
          <div className="mt-4 flex justify-center">
            <Button
              variant="outline"
              size="sm"
              className="w-full md:w-auto"
              onClick={() => navigate(navigateTo)}
            >
              Go to {title} Page
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Then in your main component
export const UserProfile = () => {
  const [activeSheet, setActiveSheet] = useState(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const currentFormData = useRef(null);

  const { userData } = useSelector((state) => state.user);
  if (!userData) return <p>Loading Your Profile</p>;
  const {
    personalInfo: {
      firstName = "",
      lastName = "",
      profilePicture = "",
      username = "",
      email = "",
      phone = "",
    } = {},
    address: {
      address1 = "",
      address2 = "",
      pincode = "",
      city = "",
      state = "",
    } = {},
    about = "",
    otp: { attempts = 0 } = {},
    is_verified = false,
    _id = "",
    userId = "",
    isActive = false,
    token = "",
    role = "",
    skills = [],
    education = [],
    workExperience = [],
    socialLinks = {},
    createdAt = "",
    updatedAt = "",
    __v = 0,
    documents = [],
  } = userData || {};
  

  // // Add state to store saved data for each section
  // const [userData, setUserData] = useState({
  //   about: {},
  //   skills: [],
  //   experience: {},
  //   education: {},
  //   projects: [],
  //   socialLinks: []
  // });

  // Handler to open sheet with specific content
  const handleOpenSheet = (sheetName) => {
    setActiveSheet(sheetName);
    setIsSheetOpen(true);
  };

  const handleSaveAll = () => {
    // Access current form data stored in the ref
    const data = currentFormData.current;

    if (data) {

      // Update userData based on which section was edited
      setUserData((prevData) => {
        // Create a copy of previous data
        const updatedData = { ...prevData };

        // Update appropriate section based on activeSheet
        switch (activeSheet) {
          case "about":
            updatedData.about = data;
            break;
          case "skills":
            updatedData.skills = data.updateData?.skills || [];
            break;
          case "experience":
            updatedData.experience = data.updateData?.workExperience || {};
            break;
          case "education":
            updatedData.education = data.updateData?.education || {};
            break;
          case "projects":
            updatedData.projects = data.updateData?.projects || [];
            break;
          case "social-links":
            updatedData.socialLinks = data.updateData?.socialLinks || [];
            break;
          default:
            break;
        }

        return updatedData;
      });
    }

    setIsSheetOpen(false); // Close sheet after saving
  };

  // Render appropriate sheet content based on active sheet
  const renderSheetContent = () => {
    switch (activeSheet) {
      case "about":
        return <AboutUser onSave={currentFormData} />;
      case "skills":
        return <SkillUser onSave={currentFormData} />;
      case "experience":
        return <WorkExperienceUser onSave={currentFormData} />;
      case "education":
        return <EducationUser onSave={currentFormData} />;
      case "projects":
        return <ProjectUser onSave={currentFormData} />;
      case "social-links":
        return <UserSocialLink onSave={currentFormData} />;
      // Add cases for other tabs...
      default:
        return <div>Select a section to edit</div>;
    }
  };

  // Render about section content
  const renderAboutContent = () => {
    if (
      userData.about &&
      (userData.about.userabout ||
        userData.about.interests ||
        userData.about.selectedPurpose)
    ) {
      return (
        <div className="space-y-2 w-full">
          {userData.about.selectedPurpose && (
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm inline-block mb-2">
              {userData.about.selectedPurpose}
            </div>
          )}
          {userData.about.interests && (
            <div>
              <h4 className="text-sm font-medium text-gray-700">Interests:</h4>
              <p className="text-sm text-gray-600">
                {userData.about.interests}
              </p>
            </div>
          )}
          {userData.about.userabout && (
            <div>
              <h4 className="text-sm font-medium text-gray-700">About:</h4>
              <p className="text-sm text-gray-600">
                {userData.about.userabout}
              </p>
            </div>
          )}
        </div>
      );
    }
    return <Info size={36} className="text-blue-200" />;
  };

  // Render skills content
  const renderSkillsContent = () => {
    if (userData.skills && userData.skills.length > 0) {
      return (
        <div className="flex flex-wrap gap-2 w-full justify-center sm:justify-start">
          {userData.skills.map((skill, index) => (
            <Badge
              key={index}
              variant="outline"
              className={`bg-blue-50 text-sm ${getLevelColor(skill.level)}`}
            >
              {skill.name}
              {skill.level && (
                <span className="ml-1 text-xs opacity-70">• {skill.level}</span>
              )}
            </Badge>
          ))}
        </div>
      );
    }
    return (
      <div className="flex flex-wrap gap-2 w-full justify-center sm:justify-start">
        <Badge variant="outline" className="bg-blue-50 text-sm">
          Add your skills
        </Badge>
      </div>
    );
  };

  // Helper function for skill level colors
  const getLevelColor = (level) => {
    switch (level) {
      case "Beginner":
        return "border-green-200";
      case "Intermediate":
        return "border-blue-200";
      case "Advanced":
        return "border-purple-200";
      case "Expert":
        return "border-red-200";
      default:
        return "";
    }
  };

  // Render experience content
  const renderExperienceContent = () => {
    if (workExperience?.length > 0) {
      return workExperience.map((experience, index) => {
        return (
          <div className="w-full mb-4" key={experience._id || index}>
            <div className="flex items-center mb-1">
              <span className="font-medium text-gray-800">
                {experience.designation}
              </span>
              <span className="mx-1 text-gray-400">•</span>
              <span className="text-gray-600">{experience.organization}</span>
            </div>

            {experience.location && (
              <div className="text-sm text-gray-500 mb-1">
                {[
                  experience.location.city,
                  experience.location.state,
                  experience.location.country,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </div>
            )}

            {experience.duration && (
              <div className="text-xs text-gray-500">
                {new Date(experience.duration.startDate).toLocaleDateString()} -{" "}
                {experience.duration.endDate
                  ? new Date(experience.duration.endDate).toLocaleDateString()
                  : "Present"}
              </div>
            )}
          </div>
        );
      });
    } else {
      return <Briefcase size={36} className="text-blue-200" />;
    }
  };

  // Render education content
  const renderEducationContent = () => {

    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    };
    if (userData.education && userData.education.length > 0) {
      return (
        <div className="w-full">
          {userData.education.map((edu, index) => (
            <div
              className="bg-white shadow-md rounded-2xl p-5 border border-gray-100 w-full max-w-md"
              key={index}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-800">
                  {edu.degree}
                </h3>
                <span className="text-sm text-gray-500">
                  {edu.qualification}
                </span>
              </div>

              <div className="text-sm text-gray-600">
                Instution : {edu.institution}
              </div>

              <div className="text-xs text-gray-500 mt-1 mb-3">
                {formatDate(edu.duration.startDate)} -{" "}
                {edu.duration.endDate
                  ? formatDate(edu.duration.endDate)
                  : "Present"}
              </div>

              <div className="flex gap-4 mt-2 text-sm text-gray-700">
                {edu.cgpa && (
                  <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                    CGPA: {edu.cgpa}
                  </div>
                )}
                {edu.percentage && (
                  <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                    Percentage: {edu.percentage}%
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    } else {
      return <GraduationCap size={36} className="text-blue-200" />;
    }
  };

  // Render projects content
  const renderProjectsContent = () => {
    if (userData.projects && userData.projects.length > 0) {
      return (
        <div className="w-full space-y-2">
          {userData.projects.slice(0, 2).map((project, index) => (
            <div key={index} className="border-l-2 border-blue-300 pl-3 py-1">
              <div className="font-medium text-gray-800">{project.name}</div>
              {project.technologies && (
                <div className="text-xs text-gray-500 mb-1">
                  {project.technologies}
                </div>
              )}
            </div>
          ))}
          {userData.projects.length > 2 && (
            <div className="text-xs text-blue-600">
              + {userData.projects.length - 2} more projects
            </div>
          )}
        </div>
      );
    }
    return <FileCode size={36} className="text-blue-200" />;
  };

  // Render social links content
  const renderSocialLinksContent = () => {

  
    if (userData.socialLinks && userData.socialLinks.length > 0) {
      return (
        <div className="grid gap-4">
          {userData.socialLinks.map((link, index) => (
            <div key={index} className="bg-white shadow rounded-2xl p-4 border border-gray-100">
              <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                <Earth className="w-5 h-5 text-blue-500" />
                {link.platform}
              </h4>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm break-all"
              >
                {link.url}
              </a>
            </div>
          ))}
        </div>
      );
    } else {
      return <Link size={36} className="text-blue-200" />;
    }
  };
  // Helper component for social icons
  const SocialIcon = ({ platform }) => {
    // This would render the appropriate icon based on the platform
    // You can use the same icon function from your UserSocialLink component
    return (
      <span className="text-gray-700">{platform.charAt(0).toUpperCase()}</span>
    );
  };

  return (
    <div className="w-full mx-auto bg-white mb-[20%] md:mb-[0%]">
      <div className="flex flex-col space-y-4">
        {/* Tab content Sheet */}
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetContent side="right" className="w-[90%] md:min-w-[640px]">
            <SheetHeader>
              <SheetTitle>
                Edit{" "}
                {activeSheet?.charAt(0).toUpperCase() + activeSheet?.slice(1)}
              </SheetTitle>
              <SheetDescription>
                Make changes to your {activeSheet} section.
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto">{renderSheetContent()}</div>
            <SheetFooter className="pt-2 border-t">
              <Button
                onClick={handleSaveAll}
                className="w-full bg-indigo-500 hover:bg-indigo-600 hover:cursor-pointer"
              >
                Save{" "}
                {activeSheet?.charAt(0).toUpperCase() + activeSheet?.slice(1)}
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        {/* User Profile Header */}
        <div className="w-full mx-auto rounded-lg overflow-hidden bg-white border pb-4">
          {/* Gradient Banner */}
          <div className="h-48 bg-gradient-to-r from-orange-400 via-pink-500 to-blue-500 relative">
            {/* Edit icon */}
            <div className="absolute top-4 right-4 bg-white rounded-full p-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>

            {/* Profile Picture */}
            <div className="absolute -bottom-16 left-4">
              <div className="w-32 h-32 rounded-full border-4 shadow-2xl border-white overflow-hidden">
                <img
                  src={`${
                    profilePicture ||
                    "https://res.cloudinary.com/dkoigiy5u/image/upload/v1745315583/ChatGPT_Image_Apr_22_2025_02_44_06_PM_bgr3hm.png"
                  }`}
                  alt={firstName}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="pt-20 px-4 sm:px-8 md:px-8 pb-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Name and Title */}
              <div className="flex flex-col">
                <div className="mb-4">
                  <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                    {firstName} {lastName}
                  </h1>
                  <p className="text-gray-500 text-sm sm:text-base">
                    {username}
                  </p>
                  <p className="text-gray-500 mt-2 text-xs sm:text-sm">
                    {address1} , {city}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 sm:space-x-4 text-xs">
                  <span className="px-3 sm:px-6 py-2 bg-gray-900 text-white rounded-full font-medium text-xs sm:text-sm">
                    Followers <span>0</span>
                  </span>
                  <span className="px-3 sm:px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-full font-medium text-xs sm:text-sm">
                    Followings <span>0</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end md:-mt-30">
                {/* Share Button */}
                <button className="mb-2 flex items-center justify-between bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded-full font-medium gap-2 text-xs sm:text-sm">
                  <Share2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                  Share
                </button>
                {/* Current role and Skills */}
                <div className="flex flex-col w-full md:w-auto">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-sm sm:text-base text-gray-500">
                      Current role
                    </h2>
                    <div className="p-1 sm:p-2 text-gray-400">
                      <BriefcaseBusiness
                        size={16}
                        className="sm:w-[20px] sm:h-[20px]"
                      />
                    </div>
                  </div>
                  <div className="bg-gray-100 inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full">
                    <span className="text-gray-800 text-xs sm:text-sm">
                      Software Engineer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="about" className="overflow-x-auto">
          <div className="flex overflow-x-auto w-[90vw] md:w-full ">
            <TabsList className="mb-0 md:mb-1 gap-2 py-[25px]">
              <TabsTrigger
                value="about"
                className="text-xs md:text-base whitespace-nowrap hover:cursor-pointer py-[8px] md:px-[20px]"
              >
                <Info size={14} className="mr-1" /> About
              </TabsTrigger>
              <TabsTrigger
                value="skills"
                className="text-xs md:text-base whitespace-nowrap  hover:cursor-pointer md:py-[8px] md:px-[20px]"
              >
                <Code size={14} className="mr-1" /> Skills
              </TabsTrigger>
              <TabsTrigger
                value="experience"
                className="text-xs md:text-base whitespace-nowrap  hover:cursor-pointer md:py-[8px] md:px-[20px]"
              >
                <Briefcase size={14} className="mr-1" /> Experience
              </TabsTrigger>
              <TabsTrigger
                value="education"
                className="text-xs md:text-base whitespace-nowrap  hover:cursor-pointer md:py-[8px] md:px-[20px]"
              >
                <GraduationCap size={14} className="mr-1" /> Education
              </TabsTrigger>
              <TabsTrigger
                value="projects"
                className="text-xs md:text-base whitespace-nowrap  hover:cursor-pointer md:py-[8px] md:px-[20px]"
              >
                <FileCode size={14} className="mr-1" /> Projects
              </TabsTrigger>
              <TabsTrigger
                value="social-links"
                className="text-xs md:text-base whitespace-nowrap  hover:cursor-pointer md:py-[8px] md:px-[20px]"
              >
                <Link size={14} className="mr-1" /> Links
              </TabsTrigger>
              <TabsTrigger
                value="personal-info"
                className="text-xs md:text-base whitespace-nowrap  hover:cursor-pointer md:py-[8px] md:px-[20px]"
              >
                <UserCircle size={14} className="mr-1" /> Info
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="about" className="mt-0">
            <TabContentCard
              title="About"
              actionText="Edit About"
              description="Discover more about my background, interests, and the journey that has shaped who I am today."
              onActionClick={() => handleOpenSheet("about")}
            >
              {renderAboutContent()}
            </TabContentCard>
          </TabsContent>

          <TabsContent value="skills" className="mt-0">
            <TabContentCard
              title="Skills"
              actionText="Edit Skills"
              description="Browse through my skills, highlighting my expertise in various fields and areas of practice."
              onActionClick={() => handleOpenSheet("skills")}
            >
              {renderSkillsContent()}
            </TabContentCard>
          </TabsContent>

          <TabsContent value="experience" className="mt-0">
            <TabContentCard
              title="Work Experience"
              actionText="Edit Experience"
              description="Browse through my work experience, highlighting my professional experience and achievements."
              onActionClick={() => handleOpenSheet("experience")}
            >
              {renderExperienceContent()}
            </TabContentCard>
          </TabsContent>

          <TabsContent value="education" className="mt-0">
            <TabContentCard
              title="Education"
              actionText="Edit Education"
              description="Browse through my educational background, highlighting my academic achievements and qualifications."
              onActionClick={() => handleOpenSheet("education")}
            >
              {renderEducationContent()}
            </TabContentCard>
          </TabsContent>

          <TabsContent value="projects" className="mt-0">
            <TabContentCard
              title="Projects"
              actionText="Edit Projects"
              description="Browse through my projects, highlighting my technical achievements and contributions."
              onActionClick={() => handleOpenSheet("projects")}
            >
              {renderProjectsContent()}
            </TabContentCard>
          </TabsContent>

          <TabsContent value="social-links" className="mt-0">
            <TabContentCard
              title="Social Links"
              actionText="Edit Links"
              description="Browse through my social media profiles, highlighting my professional and personal connections."
              onActionClick={() => handleOpenSheet("social-links")}
            >
              {renderSocialLinksContent()}
            </TabContentCard>
          </TabsContent>

          <TabsContent value="personal-info" className="mt-0">
            <TabContentCard
              title="Personal Information"
              description="Browse through my personal information, highlighting my contact details and personal bio."
              icon={<UserCircle size={36} className="text-blue-200" />}
              navigateTo="/dashboard/personal-info"
            >
              <div className="flex flex-col items-start w-full">
                <h3 className="font-medium text-xs md:text-sm">
                  Email: <span className="ext-base font-bold">{""}</span>
                </h3>
                <h3 className="font-medium text-xs md:text-sm">
                  Phone: <span className="ext-base font-bold"> </span>
                </h3>
              </div>
            </TabContentCard>
          </TabsContent>
        </Tabs>

        {/* Ranking & Points Card */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2 p-4 md:p-6">
            <CardTitle className="text-base md:text-lg">
              Stats & Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg transition-all hover:shadow-md">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-xs md:text-sm">Ranking</h3>
                    <p className="text-xl md:text-2xl font-bold">Beginner</p>
                  </div>
                  <div className="p-2 rounded-full bg-blue-100">
                    <BarChart className="text-blue-600" size={24} />
                  </div>
                </div>
                <div className="mt-2 text-xs text-blue-600 hover:underline cursor-pointer">
                  How it works? →
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg transition-all hover:shadow-md">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-xs md:text-sm">
                      Skillheed Coins
                    </h3>
                    <p className="text-xl md:text-2xl font-bold">0</p>
                  </div>
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-xs transition-all"
                  >
                    Redeem
                  </Button>
                </div>
                <div className="mt-2 text-xs text-blue-600 hover:underline cursor-pointer">
                  View History →
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
