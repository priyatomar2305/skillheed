import React, { useState, useEffect } from "react";
import CreatableSelect from "react-select/creatable";

export const EducationUser = ({ onSave }) => {
  const [userData, setUserData] = useState({});
  const [formData, setFormData] = useState({
    qualification: "",
    degree: "",
    degreeType: "",
    specialization: "",
    duration: {
      startDate: "",
      endDate: "",
    },
    percentage: "",
    institution: "",
  });

  // Education options
  const qualificationOptions = [
    { value: "PhD", label: "PhD" },
    { value: "Post Gradution", label: "Post Gradution" },
    { value: "Gradution", label: "Gradution" },
    { value: "Intermediate (12th)", label: "Intermediate (12th)" },
    { value: "High School (10th)", label: "High School (10th)" },
    // Add more options as needed
  ];

  const degreeOptions = [
    {
      value: "M. Tech/ME (Master of Technology/Master of Engineering)",
      label: "M. Tech/ME (Master of Technology/Master of Engineering)",
    },
    {
      value: "B. Tech - M. Tech Integrated/Dual Degree",
      label: "B. Tech - M. Tech Integrated/Dual Degree",
    },
    {
      value: "B. Tech/BE (Bachelor of Technology/Bachelor of Engineering)",
      label: "B. Tech/BE (Bachelor of Technology/Bachelor of Engineering)",
    },
    { value: "Others", label: "Others" },
    {
      value: "1-Year MBA (Master of Business Administration)",
      label: "1-Year MBA (Master of Business Administration)",
    },
    {
      value: "2-Year MBA (Master of Business Administration)",
      label: "2-Year MBA (Master of Business Administration)",
    },
    {
      value: "BBA (Bachelor of Business Administration - Graduation)",
      label: "BBA (Bachelor of Business Administration - Graduation)",
    },
    { value: "Others", label: "Others" },
    {
      value: "M. Com. (Master of Commerce)",
      label: "M. Com. (Master of Commerce)",
    },
    {
      value: "M. Sc. (Master of Science)",
      label: "M. Sc. (Master of Science)",
    },
    { value: "M. A. (Master of Arts)", label: "M. A. (Master of Arts)" },
    {
      value: "M. Des. (Master of Design)",
      label: "M. Des. (Master of Design)",
    },
    {
      value: "M. Arch. (Master of Architecture)",
      label: "M. Arch. (Master of Architecture)",
    },
    {
      value: "B. Com (Bachelor of Commerce)",
      label: "B. Com (Bachelor of Commerce)",
    },
    {
      value: "B. Sc. (Bachelor of Science)",
      label: "B. Sc. (Bachelor of Science)",
    },
    { value: "B. A. (Bachelor of Arts)", label: "B. A. (Bachelor of Arts)" },
    {
      value: "B. Des. (Bachelor of Design)",
      label: "B. Des. (Bachelor of Design)",
    },
    {
      value: "B. Arch. (Bachelor of Architecture)",
      label: "B. Arch. (Bachelor of Architecture)",
    },
    {
      value: "B. F. Tech. (Bachelor of Fashion Technology)",
      label: "B. F. Tech. (Bachelor of Fashion Technology)",
    },
    { value: "LLB (Bachelor of Laws)", label: "LLB (Bachelor of Laws)" },
    { value: "LLM (Master of Laws)", label: "LLM (Master of Laws)" },
    { value: "BCA", label: "BCA" },
    { value: "MCA (2-year)", label: "MCA (2-year)" },
    { value: "MCA (3-year)", label: "MCA (3-year)" },
    { value: "B.Pharma", label: "B.Pharma" },
    { value: "M.Pharma", label: "M.Pharma" },
    { value: "Others", label: "Others" },
    { value: "Others", label: "Others" },
    // Add more skills as needed
    // Other degree options remain the same...
  ];

  const degreeTypeOptions = [
    { value: "Bachelor", label: "Bachelor" },
    { value: "Master", label: "Master" },
    { value: "Doctorate", label: "Doctorate" },
    { value: "Diploma", label: "Diploma" },
    { value: "Certificate", label: "Certificate" },
    // Add more options as needed
  ];

  const specializationOptions = [
    { value: "Culinary Arts", label: "Culinary Arts" },
    { value: "Pastry and Baking", label: "Pastry and Baking" },
    { value: "Food Safety and Hygiene", label: "Food Safety and Hygiene" },
    { value: "Nutrition Science", label: "Nutrition Science" },
    { value: "Gastronomy", label: "Gastronomy" },
    { value: "Software Design", label: "Software Design" },
    { value: "Front-End Development", label: "Front-End Development" },
    { value: "Back-End Development", label: "Back-End Development" },
    { value: "Full-Stack Development", label: "Full-Stack Development" },
    { value: "UI/UX Design", label: "UI/UX Design" },
    { value: "Database Management", label: "Database Management" },
    { value: "Data Science", label: "Data Science" },
    { value: "Machine Learning", label: "Machine Learning" },
    { value: "Cybersecurity", label: "Cybersecurity" },
    { value: "Digital Marketing", label: "Digital Marketing" },
    { value: "Graphic Design", label: "Graphic Design" },
    { value: "Video Production", label: "Video Production" },
    { value: "Animation", label: "Animation" },
    { value: "Photography", label: "Photography" },
    { value: "Content Creation", label: "Content Creation" },
    { value: "Journalism", label: "Journalism" },
    { value: "Creative Writing", label: "Creative Writing" },
    { value: "Music Production", label: "Music Production" },
    { value: "Event Management", label: "Event Management" },
    { value: "Public Relations", label: "Public Relations" },
    { value: "Finance", label: "Finance" },
    { value: "Investment Banking", label: "Investment Banking" },
    { value: "Accounting", label: "Accounting" },
    { value: "Human Resources", label: "Human Resources" },
    { value: "Supply Chain Management", label: "Supply Chain Management" },
    { value: "Business Analytics", label: "Business Analytics" },
    { value: "Entrepreneurship", label: "Entrepreneurship" },
    { value: "Leadership", label: "Leadership" },
    {
      value: "Health and Wellness Coaching",
      label: "Health and Wellness Coaching",
    },
    { value: "Therapeutic Arts", label: "Therapeutic Arts" },
    { value: "Environmental Science", label: "Environmental Science" },
    { value: "Sustainability Studies", label: "Sustainability Studies" },
    { value: "Urban Planning", label: "Urban Planning" },
    { value: "Public Health", label: "Public Health" },
    { value: "Sports Management", label: "Sports Management" },
    { value: "Tourism and Hospitality", label: "Tourism and Hospitality" },
    { value: "Real Estate", label: "Real Estate" },
    { value: "Legal Studies", label: "Legal Studies" },
    { value: "International Relations", label: "International Relations" },
    { value: "Education and Training", label: "Education and Training" },
    { value: "Social Work", label: "Social Work" },
    { value: "Theater Arts", label: "Theater Arts" },
    { value: "Film Studies", label: "Film Studies" },
    { value: "Cultural Studies", label: "Cultural Studies" },
    { value: "Linguistics", label: "Linguistics" },
    { value: "Philosophy", label: "Philosophy" },
    { value: "History", label: "History" },
    { value: "Religious Studies", label: "Religious Studies" },
    { value: "Geography", label: "Geography" },
    { value: "Astronomy", label: "Astronomy" },
    { value: "Meteorology", label: "Meteorology" },
    { value: "Oceanography", label: "Oceanography" },
    { value: "Agricultural Science", label: "Agricultural Science" },
    { value: "Veterinary Science", label: "Veterinary Science" },
    { value: "Pharmacology", label: "Pharmacology" },
    { value: "Toxicology", label: "Toxicology" },
    { value: "Biotechnology", label: "Biotechnology" },
    { value: "Genetics", label: "Genetics" },
    { value: "Biomedical Engineering", label: "Biomedical Engineering" },
    { value: "Nanotechnology", label: "Nanotechnology" },
    { value: "Renewable Energy", label: "Renewable Energy" },
    // Add more as needed
  ];

  // Load mock user data on component mount
  useEffect(() => {
    // Mock user data - would normally come from API
    const mockUserData = {
      userId: "user123",
      education: {
        qualification: "",
        degree: "",
        degreeType: "",
        specialization: "",
        duration: {
          startDate: "",
          endDate: "",
        },
        percentage: "",
        institution: "",
      },
    };

    setUserData(mockUserData);

    // Pre-fill form data if available
    if (mockUserData.education) {
      setFormData(mockUserData.education);
    }

    console.log("User data loaded:", mockUserData);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => {
      const keys = name.split(".");
      if (keys.length > 1) {
        // Nested field (like duration.startDate or duration.endDate)
        return {
          ...prevFormData,
          [keys[0]]: {
            ...prevFormData[keys[0]],
            [keys[1]]: value,
          },
        };
      } else {
        // Top-level field
        return {
          ...prevFormData,
          [name]: value,
        };
      }
    });
  };

  const handleSelectChange = (selectedOption, actionMeta) => {
    const { name } = actionMeta;
    setFormData((prevState) => ({
      ...prevState,
      [name]: selectedOption ? selectedOption.value : "",
    }));
  };

  // Pass current data to parent component through onSave prop
  useEffect(() => {
    // Create submission data
    const submissionData = {
      userId: userData.userId,
      updateData: {
        education: formData,
      },
    };

    // Make data available to parent component
    if (onSave) {
      onSave.current = submissionData;
    }
  }, [formData, userData.userId, onSave]);

  return (
    <div className="mx-auto  px-6 ">
      <div className="bg-white rounded-lgmb-4">
        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Qualification <span className="text-red-500">*</span>
            </label>
            <CreatableSelect
              isClearable
              options={qualificationOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              placeholder="Select Qualification..."
              name="qualification"
              onChange={handleSelectChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Degree <span className="text-red-500">*</span>
            </label>
            <CreatableSelect
              isClearable
              options={degreeOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              placeholder="Select Degree..."
              name="degree"
              onChange={handleSelectChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Degree Type <span className="text-red-500">*</span>
            </label>
            <CreatableSelect
              isClearable
              options={degreeTypeOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              placeholder="Select Degree Type..."
              name="degreeType"
              onChange={handleSelectChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Specialization <span className="text-red-500">*</span>
            </label>
            <CreatableSelect
              isClearable
              options={specializationOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              placeholder="Select Specialization..."
              name="specialization"
              onChange={handleSelectChange}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg mb-4">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4">
              <input
                type="text"
                id="startYear"
                name="duration.startDate"
                placeholder="Start Year"
                value={formData.duration.startDate}
                onChange={handleInputChange}
                className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                id="endYear"
                name="duration.endDate"
                placeholder="End Year"
                value={formData.duration.endDate}
                onChange={handleInputChange}
                className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Percentage <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="percentage"
              name="percentage"
              placeholder="Percentage"
              value={formData.percentage}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Institution <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="institution"
            name="institution"
            placeholder="Institute Name"
            value={formData.institution}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};
