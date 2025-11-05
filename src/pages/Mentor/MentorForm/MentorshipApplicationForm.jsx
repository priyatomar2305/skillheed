import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const MentorshipApplicationForm = () => {

  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    profile_link: "",
    gender: "",
    current_org: "",
    insdustry: "",
    current_role: "",
    workexperience: "",
    short_heading: "",
    about: "",
    languages: "",
    "social_links.linkedin": "",
    "social_links.facebook": "",
    "social_links.youtube": "",
    "social_links.instagram": "",
    avatar: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.entries(formData).forEach(([key, val]) => {
      payload.append(key, val);
    });

    const res = await fetch("/api/applymentorship", {
      method: "POST",
      body: payload,
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div className=" bg-white py-10 px-4 flex flex-col items-center justify-center">
      <div className="min-h-[100px] p-6 pb-0 flex justify-start items-center gap-4 bg-sky-50 w-full md:w-1/2 border border-b-0 rounded-xl rounded-b-[0px] ">
      <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1740462759/image_1_vhstci.png" alt="mentor" className="w-fit h-[100px] object-contain" />
        <div>
        <h3 className="text-xl text-sky-700">Mentorship Form</h3>
        <p className="text-[12px]">Empower the Next Generation — Become a Mentor</p>
        </div>
      </div>
      <div className="w-full md:w-1/2 p-4 border rounded-xl rounded-t-[0px] max-md:mb-20">
        <form className="">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              name="first_name"
              label="First Name"
              value={formData.first_name}
              onChange={handleChange}
            />
            <Input
              name="last_name"
              label="Last Name"
              value={formData.last_name}
              onChange={handleChange}
            />
            <Input
              name="profile_link"
              label="Profile Link"
              value={formData.profile_link}
              onChange={handleChange}
            />
            <Input
              name="gender"
              label="Gender"
              value={formData.gender}
              onChange={handleChange}
            />
            <Input
              name="current_org"
              label="Current Organization"
              value={formData.current_org}
              onChange={handleChange}
            />
            <Input
              name="insdustry"
              label="Industry"
              value={formData.insdustry}
              onChange={handleChange}
            />
            <Input
              name="current_role"
              label="Current Role"
              value={formData.current_role}
              onChange={handleChange}
            />
            <Input
              name="workexperience"
              label="Work Experience"
              value={formData.workexperience}
              onChange={handleChange}
            />
            <Input
              name="languages"
              label="Languages Spoken"
              value={formData.languages}
              onChange={handleChange}
            />
          </div>

          <Input
            name="short_heading"
            label="Short Heading"
            value={formData.short_heading}
            onChange={handleChange}
          />

          <div className="mb-4">
            <label className="block font-medium text-gray-700 mb-1">
              About
            </label>
            <textarea
              name="about"
              rows="4"
              value={formData.about}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              name="social_links.linkedin"
              label="LinkedIn"
              value={formData["social_links.linkedin"]}
              onChange={handleChange}
            />
            <Input
              name="social_links.facebook"
              label="Facebook"
              value={formData["social_links.facebook"]}
              onChange={handleChange}
            />
            <Input
              name="social_links.youtube"
              label="YouTube"
              value={formData["social_links.youtube"]}
              onChange={handleChange}
            />
            <Input
              name="social_links.instagram"
              label="Instagram"
              value={formData["social_links.instagram"]}
              onChange={handleChange}
            />
          </div>

          <div className="mb-6">
            <label className="block font-medium text-gray-700 mb-1">
              Upload Avatar
            </label>
            <input
              name="avatar"
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="w-full rounded-xl border p-2 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
            />
          </div>
        </form>
      </div>
      <div className="fixed bottom-20 md:bottom-0 right-0 bg-white shadow-[0_-14px_16px_-1px_rgba(0,0,0,0.1)] p-2 w-full flex justify-between md:justify-around items-center">
        <div>
          <button
            onClick={()=>navigate('/mentor')}
            className="w-fit bg-transparent text-yellow-500 border cursor-pointer border-yellow-500 p-3 rounded-md text-sm hover:scale-[1.02] transition-transform"
          >
            Close
          </button>
          <button
            onClick={handleSubmit}
            className="w-fit ml-4 bg-transparent text-sky-600 border cursor-pointer border-sky-600 p-3 rounded-md text-sm hover:scale-[1.02] transition-transform"
          >
            Guidelines
          </button>
        </div>
        <button
          onClick={handleSubmit}
          className="w-fit bg-gradient-to-r from-sky-600 to-sky-700 cursor-pointer text-white p-3 rounded-md text-sm hover:scale-[1.02] transition-transform"
        >
          Submit Application
        </button>
      </div>
    </div>
  );
};

const Input = ({ name, label, value, onChange }) => (
  <div className="mb-4">
    <label htmlFor={name} className="block font-medium text-gray-700 mb-1">
      {label}
    </label>
    <input
      type="text"
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
      placeholder={label}
    />
  </div>
);

export default MentorshipApplicationForm;
