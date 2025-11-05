import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";

export const ProjectUser = ({ onSave }) => {
  const [userData, setUserData] = useState({});
  const [projects, setProjects] = useState([
    {
      name: "",
      description: "",
      technologies: "",
      liveUrls: "",
      duration: {
        startDate: "",
        endDate: "",
      },
    },
  ]);

  // Load mock user data on component mount
  useEffect(() => {
    // Mock user data - would normally come from API
    const mockUserData = {
      userId: "user123",
      projects: [],
    };

    setUserData(mockUserData);

    // Pre-fill projects if available
    if (mockUserData.projects && mockUserData.projects.length > 0) {
      setProjects(mockUserData.projects);
    }

    console.log("User data loaded:", mockUserData);
  }, []);

  const handleInputChange = (index, e) => {
    const { name, value } = e.target;
    const updatedProjects = [...projects];

    if (name.startsWith("duration.")) {
      const fieldName = name.split(".")[1];
      updatedProjects[index] = {
        ...updatedProjects[index],
        duration: {
          ...updatedProjects[index].duration,
          [fieldName]: value,
        },
      };
    } else {
      updatedProjects[index][name] = value;
    }

    setProjects(updatedProjects);
  };

  const addNewProject = () => {
    setProjects([
      ...projects,
      {
        name: "",
        description: "",
        technologies: "",
        liveUrls: "",
        duration: {
          startDate: "",
          endDate: "",
        },
      },
    ]);
  };

  const removeProject = (indexToRemove) => {
    const updatedProjects = projects.filter(
      (_, index) => index !== indexToRemove
    );
    setProjects(updatedProjects);
  };

  // Pass current data to parent component through onSave prop
  useEffect(() => {
    // Only save valid projects
    const validProjects = projects.filter(
      (project) =>
        project.name.trim() !== "" ||
        project.description.trim() !== "" ||
        project.technologies.trim() !== "" ||
        project.liveUrls.trim() !== ""
    );

    const submissionData = {
      userId: userData.userId,
      updateData: {
        projects: validProjects,
      },
    };

    // Make data available to parent component
    if (onSave) {
      onSave.current = submissionData;
    }
  }, [projects, userData.userId, onSave]);

  return (
    <div className="mx-auto px-4">
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-base font-medium text-gray-700">
                Project {index + 1}
              </h4>
              {projects.length > 1 && (
                <button
                  onClick={() => removeProject(index)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor={`projectName-${index}`}
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Project Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id={`projectName-${index}`}
                  name="name"
                  placeholder="Enter project name"
                  value={project.name}
                  onChange={(e) => handleInputChange(index, e)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`startDate-${index}`}
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Start Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id={`startDate-${index}`}
                    name="duration.startDate"
                    value={project.duration.startDate}
                    onChange={(e) => handleInputChange(index, e)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`endDate-${index}`}
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    End Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id={`endDate-${index}`}
                    name="duration.endDate"
                    value={project.duration.endDate}
                    onChange={(e) => handleInputChange(index, e)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={`description-${index}`}
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  id={`description-${index}`}
                  placeholder="Describe your project"
                  value={project.description}
                  onChange={(e) => handleInputChange(index, e)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                ></textarea>
              </div>

              <div>
                <label
                  htmlFor={`technologies-${index}`}
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Technologies <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="technologies"
                  id={`technologies-${index}`}
                  value={project.technologies}
                  onChange={(e) => handleInputChange(index, e)}
                  placeholder="React, Node.js, MongoDB, etc."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor={`liveUrls-${index}`}
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Live URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  name="liveUrls"
                  id={`liveUrls-${index}`}
                  value={project.liveUrls}
                  onChange={(e) => handleInputChange(index, e)}
                  placeholder="https://example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addNewProject}
          className="p-3 text-sm bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium rounded-lg flex items-center justify-center transition-colors hover:cursor-pointer"
        >
          <Plus  size={16}/>
          Add Another Project
        </button>
      </div>
    </div>
  );
};
