import { Info } from "lucide-react";
import React, { useState, useEffect } from "react";
import Select from "react-select";

export const SkillUser = ({ onSave }) => {
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [userData, setUserData] = useState({});

  // Predefined skills list
  const predefinedSkills = [
    { value: "javascript", label: "JavaScript" },
    { value: "react", label: "React" },
    { value: "nodejs", label: "Node.js" },
    { value: "css", label: "CSS" },
    { value: "html", label: "HTML" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
    { value: "php", label: "PHP" },
    { value: "sql", label: "SQL" },
    { value: "mongodb", label: "MongoDB" },
    { value: "docker", label: "Docker" },
    { value: "aws", label: "AWS" },
    { value: "git", label: "Git" },
    { value: "graphql", label: "GraphQL" },
    { value: "typescript", label: "TypeScript" },
    { value: "kubernetes", label: "Kubernetes" },
    { value: "devops", label: "DevOps" },
    { value: "machine_learning", label: "Machine Learning" },
    { value: "data_analysis", label: "Data Analysis" },
    { value: "cybersecurity", label: "Cybersecurity" },
    { value: "uiux_design", label: "UI/UX Design" },
    { value: "seo", label: "SEO" },
    { value: "content_writing", label: "Content Writing" },
    { value: "project_management", label: "Project Management" },
    { value: "agile_methodology", label: "Agile Methodology" },
    { value: "salesforce", label: "Salesforce" },
    { value: "sap", label: "SAP" },
    { value: "r_language", label: "R Language" },
    { value: "cloud_computing", label: "Cloud Computing" },
    { value: "blockchain", label: "Blockchain" },
    { value: "big_data", label: "Big Data" },
    { value: "tensorflow", label: "TensorFlow" },
    { value: "ethical_hacking", label: "Ethical Hacking" },
    { value: "marketing", label: "Marketing" },
    { value: "product_management", label: "Product Management" },
    { value: "business_analysis", label: "Business Analysis" },
    { value: "networking", label: "Networking" },
    { value: "mobile_app_development", label: "Mobile App Development" },
    { value: "ios_development", label: "iOS Development" },
    { value: "android_development", label: "Android Development" },
    { value: "react_native", label: "React Native" },
    { value: "flutter", label: "Flutter" },
    { value: "unity", label: "Unity" },
    { value: "unreal_engine", label: "Unreal Engine" },
    { value: "3d_modeling", label: "3D Modeling" },
    { value: "animation", label: "Animation" },
    { value: "video_editing", label: "Video Editing" },
    { value: "photoshop", label: "Photoshop" },
    { value: "illustrator", label: "Illustrator" },
    { value: "autocad", label: "AutoCAD" },
    { value: "excel", label: "Excel" },
    { value: "power_bi", label: "Power BI" },
    { value: "tableau", label: "Tableau" },
    { value: "financial_analysis", label: "Financial Analysis" },
    { value: "accounting", label: "Accounting" },
    { value: "hr_management", label: "HR Management" },
    { value: "supply_chain_management", label: "Supply Chain Management" },
    { value: "legal_compliance", label: "Legal Compliance" },
    { value: "customer_support", label: "Customer Support" },
    { value: "sales", label: "Sales" },
    { value: "copywriting", label: "Copywriting" },
    { value: "graphic_design", label: "Graphic Design" },
    { value: "interior_design", label: "Interior Design" },
    { value: "data_entry", label: "Data Entry" },
    { value: "bilingual_communication", label: "Bilingual Communication" },
    { value: "public_speaking", label: "Public Speaking" },
    { value: "social_media_management", label: "Social Media Management" },
    { value: "email_marketing", label: "Email Marketing" },
    { value: "photography", label: "Photography" },
    { value: "videography", label: "Videography" },
    // Add more skills as needed
  ];

  const skillLevels = [
    { value: "Beginner", label: "Beginner" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Advanced", label: "Advanced" },
    { value: "Expert", label: "Expert" },
  ];

  // Load mock user data on component mount
  useEffect(() => {
    // Simulate loading user data
    const mockUserData = {
      userId: "user123",
      skills: [
        { name: "javascript", level: "Intermediate" },
        { name: "react", level: "Advanced" },
      ],
    };

    setUserData(mockUserData);

    // Pre-fill skills if available
    if (mockUserData?.skills?.length) {
      const existingSkills = mockUserData.skills.map((skill) => ({
        skill: predefinedSkills.find((s) => s.value === skill.name) || {
          value: skill.name,
          label: skill.name,
        },
        level:
          skillLevels.find((l) => l.value === skill.level) || skillLevels[1],
      }));

      setSelectedSkills(existingSkills);
    }

    console.log("User data loaded:", mockUserData);
  }, []);

  const handleSkillChange = (selectedOptions) => {
    const skillsWithLevels = selectedOptions.map((skill) => {
      // Find if this skill already exists in our selected skills
      const existingSkill = selectedSkills.find(
        (s) => s.skill.value === skill.value
      );
      return {
        skill,
        // Keep the existing level if the skill was already selected, otherwise default to Intermediate
        level: existingSkill ? existingSkill.level : skillLevels[1],
      };
    });
    setSelectedSkills(skillsWithLevels);
  };

  const handleLevelChange = (selectedOption, index) => {
    const updatedSkills = [...selectedSkills];
    updatedSkills[index].level = selectedOption;
    setSelectedSkills(updatedSkills);
  };

  // Update the parent component's ref whenever skills change
  useEffect(() => {
    if (onSave && selectedSkills.length > 0) {
      // Prepare data for submission
      const finalData = selectedSkills.map((selected) => ({
        name: selected.skill.value,
        level: selected.level ? selected.level.value : "Intermediate",
      }));

      const submissionData = {
        userId: userData.userId,
        updateData: {
          skills: finalData,
        },
      };

      // Make data available to parent component
      onSave.current = submissionData;
    }
  }, [selectedSkills, userData.userId, onSave]);

  return (
    <div className="bg-white px-4 pb-4 max-w-3xl mx-auto">
      <h3 className="text-xl font-semibold mb-4 text-sky-600 border-b pb-2">
        Skills & Expertise
      </h3>

      <div className="mb-6">
        <label
          htmlFor="skills"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Select Skills <span className="text-red-500">*</span>
        </label>
        <Select
          isMulti
          name="skills"
          options={predefinedSkills}
          className="react-select-container"
          classNamePrefix="react-select"
          value={selectedSkills.map((s) => s.skill)}
          onChange={handleSkillChange}
          placeholder="Search or select skills..."
          styles={{
            control: (base) => ({
              ...base,
              borderRadius: "0.5rem",
              borderColor: "#e2e8f0",
              boxShadow: "none",
              "&:hover": {
                borderColor: "#cbd5e1",
              },
              padding: "2px",
            }),
            multiValue: (base) => ({
              ...base,
              backgroundColor: "#e0f2fe",
              borderRadius: "0.375rem",
            }),
            multiValueLabel: (base) => ({
              ...base,
              color: "#0369a1",
              fontWeight: 500,
            }),
            multiValueRemove: (base) => ({
              ...base,
              color: "#0369a1",
              ":hover": {
                backgroundColor: "#bae6fd",
                color: "#0369a1",
              },
            }),
          }}
        />
        <p className="text-xs text-gray-500 mt-1">
          Add skills that showcase your expertise
        </p>
      </div>

      {selectedSkills.length > 0 && (
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Set proficiency level for each skill:
        </h4>
      )}

      <div className="border border-gray-200 rounded-lg p-2 mb-6 bg-gray-50 text-sm">
        {selectedSkills?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedSkills.map((selected, index) => (
              <div
                key={`${selected.skill.value}-${index}`}
                className="flex flex-col sm:flex-row items-start sm:items-center p-2 bg-white rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 min-w-[120px]">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  <span className="font-medium text-gray-800">
                    {selected.skill.label}
                  </span>
                </div>
                <Select
                  name={`level-${index}`}
                  options={skillLevels}
                  value={selected.level}
                  onChange={(level) => handleLevelChange(level, index)}
                  placeholder="Level"
                  className="w-full sm:w-40 sm:mt-0 text-xs"
                  classNamePrefix="react-select"
                  styles={{
                    control: (base) => ({
                      ...base,
                      borderRadius: "8px",
                      borderColor: "#e2e8f0",
                      boxShadow: "none",
                      "&:hover": {
                        borderColor: "#cbd5e1",
                      },
                    }),
                    option: (base, state) => ({
                      ...base,
                      backgroundColor: state.isSelected
                        ? "#0ea5e9"
                        : state.isFocused
                        ? "#e0f2fe"
                        : "white",
                      color: state.isSelected ? "white" : "#1e293b",
                    }),
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mb-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <p>No skills selected yet</p>
            <p className="text-xs mt-1">
              Add skills to showcase your expertise
            </p>
          </div>
        )}
      </div>

      {selectedSkills.length > 0 && (
        <div className="text-xs text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-100">
          <p className="flex items-center gap-2">
            <Info size={18} />
            You've added {selectedSkills.length} skill
            {selectedSkills.length !== 1 ? "s" : ""}. Adding relevant skills
            increases your visibility to potential employers.
          </p>
        </div>
      )}
    </div>
  );
};
