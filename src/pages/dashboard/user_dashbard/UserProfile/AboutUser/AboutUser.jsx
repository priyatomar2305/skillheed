import React, { useState, useEffect } from 'react';

export const AboutUser = ({ onSave }) => {
  const PURPOSE_OPTIONS = ["Open to Work", "Hiring", "Compete & Skill"];
  
  const [selectedPurpose, setSelectedPurpose] = useState("");
  const [userData, setUserData] = useState({});
  const [formData, setFormData] = useState({
    interests: "",
    userabout: "",
  });

  // Simulate loading user data on component mount
  useEffect(() => {
    // Mock user data instead of API call
    const mockUserData = {
      userId: "user123",
      personalInfo: {
        about: {
          interests: "",
          userabout: "",
          selectedpurpose: ""
        }
      }
    };
    
    setUserData(mockUserData);
    
    // Pre-fill form with existing data if available
    if (mockUserData?.personalInfo?.about) {
      const { interests, userabout, selectedpurpose } = mockUserData.personalInfo.about;
      setFormData({
        interests: interests || "",
        userabout: userabout || "",
      });
      setSelectedPurpose(selectedpurpose || "");
    }
    
    console.log("Initial user data loaded:", mockUserData);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };
  
  // Pass current data to parent component through onSave prop
  useEffect(() => {
    // Create complete form data including selected purpose
    const completeFormData = {
      ...formData,
      selectedPurpose: selectedPurpose
    };
    
    // Make data available to parent component
    if (onSave) {
      // We're not calling onSave directly, but making the data available
      onSave.current = completeFormData;
    }
  }, [formData, selectedPurpose, onSave]);

  return (
    <div className="bg-white p-4 max-w-3xl mx-auto">
      <section className="mb-6">
        <h3 className="text-sm font-semibold mb-3">Purpose</h3>
        <div className="flex flex-wrap gap-2">
          {PURPOSE_OPTIONS.map((purpose) => (
            <button
              key={purpose}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                ${selectedPurpose === purpose 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              onClick={() => setSelectedPurpose(purpose)}
            >
              {purpose}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <div className="mb-4">
          <label htmlFor="interests" className="block text-sm font-medium text-gray-700 mb-1">
            Interests
          </label>
          <input
            type="text"
            id="interests"
            name="interests"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="List your passions & interests to connect with the right people"
            value={formData.interests}
            onChange={handleInputChange}
            required
          />
        </div>
      </section>

      <section className="mb-6">
        <div>
          <label htmlFor="userabout" className="block text-sm font-medium text-gray-700 mb-1">
            About You
          </label>
          <textarea
            id="userabout"
            name="userabout"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg h-40 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            placeholder="Tell us about yourself"
            value={formData.userabout}
            onChange={handleInputChange}
            required
          />
        </div>
      </section>
    </div>
  );
};