import { ChevronDown, ChevronUp } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";

const initialFilters = [
  {
    name: "Course",
    path: "explore/courses",
    submenus: [
      {
        name: "Category",
        key: "category",
        options: [
          "Web Development",
          "Data Science",
          "AI & ML",
          "Cloud Computing",
        ],
      },
      {
        name: "Difficulty Level",
        key: "level",
        options: ["Beginner", "Intermediate", "Advanced"],
      },
    ],
  },
  {
    name: "Job",
    path: "explore/jobs/private-job",
    submenus: [
      {
        name: "Job Type",
        key: "jobType",
        options: ["Full-time", "Part-time", "Remote", "Contract"],
      },
      {
        name: "Date posted",
        key: "date_posted",
        options: ["past 24 hours", "Last 24 hours", "Last week", "Any Time"],
      },
      {
        name: "Work Mode",
        key: "work_mode",
        options: ["on-site", "hybrid", "remote"],
      },
      {
        name: "Career stages",
        key: "career_stages",
        options: [
          "entry",
          "junior",
          "mid",
          "senior",
          "lead",
          "manager",
          "director",
          "executive",
        ],
      },
    ],
  },
  {
    name: "Govt Job",
    path: "explore/jobs/govt-job",
    submenus: [
      {
        name: "Job Type",
        key: "job_type",
        options: [
          "Permanent",
          "Contractual",
          "Apprenticeship",
          "Part-time",
          "Consultant",
          "Internship",
        ],
      },
      {
        name: "Date Posted",
        key: "date_posted",
        options: [
          "Today",
          "Last 3 days",
          "Last week",
          "Last 15 days",
          "Last month",
          "Any Time",
        ],
      },
      {
        name: "Work Mode",
        key: "work_mode",
        options: ["On-site", "Hybrid", "Remote", "Field Work"],
      },
      {
        name: "Career Stages",
        key: "career_stages",
        options: [
          "Entry Level",
          "Junior",
          "Mid Level",
          "Senior",
          "Managerial",
          "Director",
          "Administrative Officer",
        ],
      },
      {
        name: "Sector",
        key: "govt_sector",
        options: [
          "Central Government",
          "State Government",
          "Public Sector Undertaking (PSU)",
          "Railway Jobs",
          "Banking Jobs",
          "Defense",
          "Teaching",
          "Judiciary",
          "Police",
          "Healthcare",
          "Engineering",
          "Research",
          "Civil Services",
        ],
      },
      {
        name: "Qualification",
        key: "qualification",
        options: [
          "10th Pass",
          "12th Pass",
          "Diploma",
          "ITI",
          "Graduate",
          "Postgraduate",
          "PhD",
          "Engineering",
          "Medical",
          "Law",
        ],
      },
      {
        name: "Requirement",
        key: "exam_requirement",
        options: [
          "UPSC",
          "SSC",
          "RRB",
          "IBPS",
          "State PSC",
          "GATE",
          "NET",
          "NDA",
          "CDS",
          "UGC NET",
          "CTET",
        ],
      },
    ],
  },
  {
    name: "competition",
    path: "explore/competition",
    submenus: [
      {
        name: "Competition Type",
        key: "competitionType",
        options: [
          "Hackathon",
          "Coding Challenge",
          "Design Contest",
          "AI/ML Competition",
          "Open Source Contest",
        ],
      },
      {
        name: "Event Type",
        key: "eventType",
        options: ["Online", "Offline", "Hybrid"],
      },
      {
        name: "Date Posted",
        key: "datePosted",
        options: ["Last 24 hours", "Last 7 days", "Last 30 days", "Anytime"],
      },
      {
        name: "Category",
        key: "category",
        options: [
          "Software Development",
          "UI/UX Design",
          "Data Science",
          "Cybersecurity",
          "Blockchain",
          "Game Development",
        ],
      },
      {
        name: "Team Size",
        key: "teamSize",
        options: ["Solo", "2-4 members", "5-10 members", "More than 10"],
      },
      {
        name: "Payment",
        key: "payment",
        options: ["Free", "Paid Entry", "Prize Pool"],
      },
      {
        name: "Experience",
        key: "workExperience",
        options: [
          "No experience required",
          "0-1 year",
          "1-3 years",
          "3+ years",
        ],
      },
    ],
  },
  {
    name: "Practice",
    path: "explore/practice",
    submenus: [
      {
        name: "Type",
        key: "practiceType",
        options: [
          "Coding Challenges",
          "Projects",
          "Mock Tests",
          "Competitive Programming",
          "System Design",
        ],
      },
      {
        name: "Languages",
        key: "programmingLanguages",
        options: [
          "JavaScript",
          "Python",
          "Java",
          "C++",
          "Go",
          "Swift",
          "Kotlin",
          "Ruby",
          "PHP",
        ],
      },
      {
        name: "Preparation",
        key: "examPreparation",
        options: [
          "UPSC",
          "SSC",
          "Banking (IBPS, SBI, RBI)",
          "GATE",
          "CAT",
          "JEE",
          "NEET",
          "Railway Exams",
        ],
      },
      {
        name: "Difficulty Level",
        key: "difficultyLevel",
        options: ["Beginner", "Intermediate", "Advanced", "Expert"],
      },
      {
        name: "Project Type",
        key: "projectType",
        options: [
          "Web Development",
          "Mobile Apps",
          "AI/ML",
          "Blockchain",
          "Cybersecurity",
          "Game Development",
          "IoT",
        ],
      },
      {
        name: "Test Format",
        key: "testFormat",
        options: [
          "MCQs",
          "Coding Questions",
          "Case Studies",
          "Full-Length Mock Tests",
        ],
      },
      {
        name: "Practice Mode",
        key: "practiceMode",
        options: ["Self-Paced", "Live Classes", "Mentor-Guided"],
      },
    ],
  },
];

export default function FilterBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [selectedMain, setSelectedMain] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});

  // Load filters from URL on initial render
  useEffect(() => {
    const foundCategory = initialFilters.find((filter) =>
      location.pathname.includes(filter.path)
    );
    console.log(foundCategory);

    setSelectedMain(foundCategory || null);

    if (foundCategory) {
      const params = {};
      foundCategory.submenus.forEach((submenu) => {
        const paramValue = searchParams.get(submenu.key);
        if (paramValue) {
          params[submenu.key] = paramValue.split(",");
        }
      });
      setSelectedOptions(params);
    }
  }, [location.pathname, searchParams]);

  // Handle selecting a main category
  const handleMainSelect = (mainCategory) => {
    setSelectedMain(mainCategory);
    setOpenDropdown(false);
    setOpenSubmenu(null);
    setSelectedOptions({});
    navigate(`/${mainCategory.path}`);
  };

  // Toggle submenu dropdown
  const handleSubmenuToggle = (submenuIndex) => {
    setOpenSubmenu(openSubmenu === submenuIndex ? null : submenuIndex);
  };

  // Handle selecting filter options
  const handleFilterSelection = (submenuKey, option) => {
    setSelectedOptions((prev) => {
      const updatedOptions = { ...prev };

      if (updatedOptions[submenuKey]?.includes(option)) {
        updatedOptions[submenuKey] = updatedOptions[submenuKey].filter(
          (item) => item !== option
        );
        if (updatedOptions[submenuKey].length === 0)
          delete updatedOptions[submenuKey];
      } else {
        updatedOptions[submenuKey] = [
          ...(updatedOptions[submenuKey] || []),
          option,
        ];
      }

      return updatedOptions;
    });
  };

  // Update URL whenever selectedOptions changes
  useEffect(() => {
    if (!selectedMain) return;

    const params = new URLSearchParams();
    for (const key in selectedOptions) {
      if (selectedOptions[key].length > 0) {
        params.set(key, selectedOptions[key].join(","));
      }
    }

    navigate(`/${selectedMain.path}?${params.toString()}`);
  }, [selectedOptions, selectedMain, navigate]);

  return (
    <>
      <div className="hidden md:flex items-center gap-3 pb-4 pt-5 px-[1rem] md:px-[4rem] border-b bg-white">
        {/* Main category selection */}
        <div className="flex items-center gap-3 border-r-2 pr-2 relative">
          <button
            className="px-4 py-2 rounded-full text-sm bg-sky-600 text-white border flex items-center gap-1 cursor-pointer"
            onClick={() => setOpenDropdown(!openDropdown)}
          >
            {selectedMain ? selectedMain.name : "Select Category"}{" "}
            <ChevronDown size={20} />
          </button>
          {openDropdown && (
            <div className="absolute top-12 left-0 rounded-lg shadow-lg w-[200px] bg-white z-10 border">
              {initialFilters.map((category, index) => (
                <div
                  key={`${category.name}_${index}`}
                  className="p-3 w-full border-b hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleMainSelect(category)}
                >
                  {category.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submenus and options */}
        {selectedMain && (
          <div className="flex items-center gap-3 ">
            {selectedMain.submenus.map((submenu, submenuIndex) => (
              <div key={`${submenu.name}_${submenuIndex}`} className="relative">
                <button
                  className="px-4 py-2 rounded-full text-sm min-w-max text-gray-600 bg-white border flex items-center gap-1 cursor-pointer"
                  onClick={() => handleSubmenuToggle(submenuIndex)}
                >
                  {submenu.name} <ChevronDown size={20} />
                </button>

                {openSubmenu === submenuIndex && (
                  <div className="absolute top-12 left-0 rounded-lg shadow-lg w-[200px] bg-white z-10 border max-h-[400px] overflow-auto">
                    {submenu.options.map((option, index) => (
                      <label
                        key={`${option}_${index}`}
                        className="p-3 w-full border-b hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={
                            selectedOptions[submenu.key]?.includes(option) ||
                            false
                          }
                          onChange={() =>
                            handleFilterSelection(submenu.key, option)
                          }
                          className="w-4 h-4"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile/Tablet Filter Bar */}
      <div className="fixed bottom-0 w-full bg-white border-t shadow z-50 md:hidden">
        <div className="flex justify-between items-center px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-3 border-r-2 pr-2">
            <button
              className="px-4 py-2 rounded-full text-sm bg-sky-600 text-white border flex items-center gap-1 cursor-pointer min-w-max"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              {selectedMain ? selectedMain.name : "Select Category"}{" "}
              <ChevronUp size={20} />
            </button>
            {openDropdown && (
              <div className="absolute bottom-[3.4rem] left-0 rounded-lg  w-full bg-white z-10 border-t">
                {initialFilters.map((category, index) => (
                  <div
                    key={`${category.name}_${index}`}
                    className="p-3 w-full border-b hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleMainSelect(category)}
                  >
                    {category.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {selectedMain && (
            <div className="flex items-center gap-3 ">
              {selectedMain.submenus.map((submenu, submenuIndex) => (
                <div
                  key={`${submenu.name}_${submenuIndex}`}
                  className=""
                >
                  <button
                    className="px-4 py-2 rounded-full text-sm min-w-max text-gray-600 bg-white border flex items-center gap-1 cursor-pointer"
                    onClick={() => handleSubmenuToggle(submenuIndex)}
                  >
                    {submenu.name} <ChevronUp size={20} />
                  </button>

                  {openSubmenu === submenuIndex && (
                    <div  className="absolute bottom-[3.4rem] left-0 rounded-lg  w-full bg-white z-10 border-t">
                      {submenu.options.map((option, index) => (
                        <label
                          key={`${option}_${index}`}
                          className="p-3 w-full border-b hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={
                              selectedOptions[submenu.key]?.includes(option) ||
                              false
                            }
                            onChange={() =>
                              handleFilterSelection(submenu.key, option)
                            }
                            className="w-4 h-4"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
