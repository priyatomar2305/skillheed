import { Eye, EyeOff } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function ForgetPassword() {
  const { status } = useParams();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isconfirmPasswordVisible, setIsconfirmPasswordVisible] =
    useState(false);
  const [newPassword, setnewPassword] = useState({
    newPassword: "",
    confirmPassword: "",
    token: "",
  });

  const [reqForgetPayload, setReqForgetPayload] = useState({
    email: "",
  });

  const handleNewPasswordChange = (e) => {
    const { name, value } = e.target;
    setnewPassword((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEmailChange = (e) => {
    const { name, value } = e.target;
    setReqForgetPayload((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlesubmit = () => {
    console.log(newPassword);
  };

  useEffect(() => {
    if (status != "create_new_password" && status != "reset_password") {
      window.location.href = "/";
    }
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-4xl w-full h-[500px] bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/2 hidden md:block p-3 bg-sky-600 rounded-tr-4xl">
          <img
            src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/login-img-4_xqcwit.webp"
            alt="Login Image"
            className="w-full h-full object-contain"
            style={{ filter: "drop-shadow(10px 10px 10px rgba(0,0,0,0.5))" }}
          />
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-[2rem]">
            <h2 className="text-2xl font-bold text-gray-800 text-start">
              Forget Password
            </h2>
            <img
              className="h-8 w-auto"
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364059/skillheed_icon_logo_xjwh2v.png"
              alt="Skillheed Logo"
            />
          </div>

          {/* Conditional rendering based on the status */}
          {status === "create_new_password" ? (
            <form className="space-y-4" >
              {/* New Password Field */}
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={isPasswordVisible ? "text" : "password"}
                    id="newPassword"
                    name="newPassword"
                    value={newPassword.newPassword}
                    onChange={handleNewPasswordChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-3 flex items-center"
                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  >
                    {isPasswordVisible ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={isconfirmPasswordVisible ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={newPassword.confirmPassword}
                    onChange={handleNewPasswordChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-3 flex items-center"
                    onClick={() =>
                      setIsconfirmPasswordVisible(!isconfirmPasswordVisible)
                    }
                  >
                    {isconfirmPasswordVisible ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handlesubmit}
                className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Create New Password
              </button>
            </form>
          ) : (
            <form className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  onChange={handleEmailChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Forget Password
              </button>

              <p className="text-sm text-gray-600 mt-4 text-center">
                Don't have an account?{" "}
                <Link to="/auth/sign-up" className="text-sky-700">
                  Sign up
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
