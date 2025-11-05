import { postapi } from "@/Api/PostApi";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    password: "",
    confirmpassword: "",
    contactdetail: {
      emailid: "",
      mobnum: "",
    },
    role: "user",
  });

  const [passwordError, setPasswordError] = useState("");
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedFormData = { ...prev };

      if (name === "emailid" || name === "mobnum") {
        updatedFormData.contactdetail = {
          ...prev.contactdetail,
          [name]: value,
        };
      } else {
        updatedFormData[name] = value;
      }

      // Validate confirm password
      if (name === "confirmpassword" && value !== prev.password) {
        setPasswordError("Confirm Password and password should match");
      } else {
        setPasswordError(""); // Clear error when they match
      }

      return updatedFormData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.role ||
      !formData.username ||
      !formData.firstname ||
      !formData.lastname ||
      !formData.password ||
      !formData.confirmpassword ||
      !formData.contactdetail.emailid ||
      !formData.contactdetail.mobnum
    ) {
      return toast.error("Please fill all the fields");
    }

    await toast.promise(postapi("user/mobile_register", formData), {
      loading: "Signing in...",
      success: (response) => {
        setTimeout(
          () =>
            (window.location.href = `/auth/email-verification?token=${response.token}`),
          1000
        );
        return {
          message: "Sign-up Successful! Redirecting...",
          style: { color: "#039087", border: "1px solid #039087" },
        };
      },
      error: (error) => {
        return {
          message: ` ${error.response?.data?.error || "Something went wrong!"}`,
          style: { color: "#900204", border: "1px solid #900204" },
        };
      },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-4xl w-full h-[500px] bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/2 hidden md:block p-3 bg-sky-600 rounded-tr-4xl ">
          <img
            src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/login-img-4_xqcwit.webp"
            alt="Login Image"
            className="w-full h-full object-contain "
            style={{ filter: "drop-shadow(10px 10px 10px rgba(0,0,0,0.5))" }}
          />
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-start overflow-auto">
          <div className="flex justify-between items-center mb-[2rem]">
            <h2 className="text-2xl font-bold text-gray-800  text-start">
              Create Account
            </h2>
            <img
              className="h-8 w-auto "
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364059/skillheed_icon_logo_xjwh2v.png"
              alt=""
            />
          </div>
          <form className="space-y-4">
            {/* Role Toggle */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, role: "user" }))
                }
                className={`px-4 py-2 w-full rounded-3xl border-dashed border-[1px] transition-all ${
                  formData.role === "user"
                    ? "text-sky-600 bg-white border-2 border-sky-800"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                Candidate
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, role: "company" }))
                }
                className={`px-4 py-2 w-full border-[1px] border-dashed rounded-3xl ${
                  formData.role === "company"
                    ? "bg-sky-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                Company
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="emailid"
                value={formData.contactdetail.emailid}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mobile Number
              </label>
              <input
                type="tel"
                name="mobnum"
                value={formData.contactdetail.mobnum}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmpassword"
                value={formData.confirmpassword}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
              {passwordError != "" ? (
                <p className="text-[12px] text-red-700">{passwordError}</p>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Create Account
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-4 text-center">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-sky-700">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
