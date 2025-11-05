import React, { useEffect, useState } from "react";
import CreatableSelect from "react-select/creatable";

export const WorkExperienceUser = ({ onSave }) => {
  const [userData, setUserData] = useState({});
  const [formData, setFormData] = useState({
    employmentType: "",
    designation: "",
    organization: "",
    location: {
      city: "",
      state: "",
      country: "",
    },
    duration: {
      startDate: "",
      endDate: "",
    },
    jobDescription: "",
    responsibilities: "",
  });

  // Predefined options
  const employmentTypeOptions = [
    { value: "Full-time", label: "Full-time" },
    { value: "Part-time", label: "Part-time" },
    { value: "Contract", label: "Contract" },
    { value: "Internship", label: "Internship" },
    { value: "Freelance", label: "Freelance" },
    { value: "Self-employed", label: "Self-employed" },
    { value: "Apprenticeship", label: "Apprenticeship" },
    { value: "Volunteer", label: "Volunteer" },
  ];

  const designationOptions = [
    { value: "Accountant", label: "Accountant" },
    { value: "Administrative Assistant", label: "Administrative Assistant" },
    { value: "Software Engineer", label: "Software Engineer" },
    { value: "Product Manager", label: "Product Manager" },
    { value: "Graphic Designer", label: "Graphic Designer" },
    { value: "Marketing Specialist", label: "Marketing Specialist" },
    { value: "Sales Representative", label: "Sales Representative" },
    { value: "Human Resources Manager", label: "Human Resources Manager" },
    { value: "Data Analyst", label: "Data Analyst" },
    {
      value: "Customer Service Representative",
      label: "Customer Service Representative",
    },
    { value: "Operations Manager", label: "Operations Manager" },
    { value: "Business Analyst", label: "Business Analyst" },
    { value: "Project Coordinator", label: "Project Coordinator" },
    { value: "Web Developer", label: "Web Developer" },
    { value: "Financial Analyst", label: "Financial Analyst" },
    { value: "Chief Executive Officer", label: "Chief Executive Officer" },
    { value: "Chief Financial Officer", label: "Chief Financial Officer" },
    { value: "Chief Operating Officer", label: "Chief Operating Officer" },
    { value: "UX/UI Designer", label: "UX/UI Designer" },
    { value: "Content Strategist", label: "Content Strategist" },
    { value: "Digital Marketing Manager", label: "Digital Marketing Manager" },
    { value: "Social Media Manager", label: "Social Media Manager" },
    { value: "IT Support Specialist", label: "IT Support Specialist" },
    {
      value: "Quality Assurance Engineer",
      label: "Quality Assurance Engineer",
    },
    { value: "Technical Writer", label: "Technical Writer" },
    { value: "DevOps Engineer", label: "DevOps Engineer" },
    { value: "Network Administrator", label: "Network Administrator" },
    { value: "Database Administrator", label: "Database Administrator" },
    { value: "Cloud Solutions Architect", label: "Cloud Solutions Architect" },
    { value: "Machine Learning Engineer", label: "Machine Learning Engineer" },
    {
      value: "Artificial Intelligence Engineer",
      label: "Artificial Intelligence Engineer",
    },
    { value: "Cybersecurity Analyst", label: "Cybersecurity Analyst" },
    { value: "Supply Chain Manager", label: "Supply Chain Manager" },
    { value: "Logistics Coordinator", label: "Logistics Coordinator" },
    { value: "Product Designer", label: "Product Designer" },
    { value: "Research Scientist", label: "Research Scientist" },
    { value: "Medical Doctor", label: "Medical Doctor" },
    { value: "Nurse Practitioner", label: "Nurse Practitioner" },
    { value: "Pharmacist", label: "Pharmacist" },
    { value: "Teacher", label: "Teacher" },
    { value: "Professor", label: "Professor" },
    { value: "Architect", label: "Architect" },
    { value: "Civil Engineer", label: "Civil Engineer" },
    { value: "Mechanical Engineer", label: "Mechanical Engineer" },
    { value: "Electrical Engineer", label: "Electrical Engineer" },
    { value: "Chemical Engineer", label: "Chemical Engineer" },
    { value: "Environmental Scientist", label: "Environmental Scientist" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => {
      const keys = name.split(".");
      if (keys.length > 1) {
        // Nested field (location or duration)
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

  // Load user data on component mount
  useEffect(() => {
    const fetchdata = async () => {
      try {
        // Mock user data instead of real API call
        const mockUserData = {
          userId: "user123",
          workExperience: {
            employmentType: "",
            designation: "",
            organization: "",
            location: {
              city: "",
              state: "",
              country: "",
            },
            duration: {
              startDate: "",
              endDate: "",
            },
            jobDescription: "",
            responsibilities: "",
          }
        };
        
        setUserData(mockUserData);
        
        // Pre-fill form if data exists
        if (mockUserData.workExperience) {
          setFormData(mockUserData.workExperience);
        }
        
        console.log("User data loaded:", mockUserData);
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    };
    
    fetchdata();
  }, []);

  // Pass current data to parent component through onSave prop
  useEffect(() => {
    const submissionData = {
      userId: userData.userId,
      updateData: {
        workExperience: formData,
      },
    };
    
    // Make data available to parent component
    if (onSave) {
      onSave.current = submissionData;
    }
  }, [formData, userData.userId, onSave]);

  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="bg-white rounded-lg mb-4">        
        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employment Type <span className="text-red-500">*</span>
            </label>
            <CreatableSelect
              isClearable
              options={employmentTypeOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              placeholder="Select Employment Type..."
              name="employmentType"
              onChange={handleSelectChange}
              value={employmentTypeOptions.find(option => option.value === formData.employmentType) || null}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Designation <span className="text-red-500">*</span>
            </label>
            <CreatableSelect
              isClearable
              options={designationOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              placeholder="Select Designation..."
              name="designation"
              onChange={handleSelectChange}
              value={designationOptions.find(option => option.value === formData.designation) || null}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg mb-4">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organization <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="organisation"
              name="organization"
              placeholder="Enter organization name"
              value={formData.organization}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                id="city"
                name="location.city"
                placeholder="City"
                value={formData.location.city}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                id="state"
                name="location.state"
                placeholder="State"
                value={formData.location.state}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                id="country"
                name="location.country"
                placeholder="Country"
                value={formData.location.country}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg mb-4">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500">Start Date</label>
                <input
                  type="date"
                  id="startDate"
                  name="duration.startDate"
                  value={formData.duration.startDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">End Date</label>
                <input
                  type="date"
                  id="endDate"
                  name="duration.endDate"
                  value={formData.duration.endDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="jobDescription"
              name="jobDescription"
              placeholder="Describe your job role and responsibilities"
              value={formData.jobDescription}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Key Responsibilities <span className="text-red-500">*</span>
            </label>
            <textarea
              id="responsibilities"
              name="responsibilities"
              placeholder="List your key responsibilities separated by commas"
              value={formData.responsibilities}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};