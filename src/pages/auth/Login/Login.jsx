import { auth_Verify } from "@/Api/AuthVerify";
import { Eye, EyeOff, LockKeyholeOpen } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
export default function Login() {
  
  const [isShow, setIsShow] = useState(false);
  const [credential, setCredential] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);

    setCredential((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!credential.email || !credential.password) {
      return toast.error("Please fill all the fields");
    }
    await toast.promise(auth_Verify("login", credential), {
      loading: "Logging in...",
      success: (response) => {
        localStorage.setItem("token", response.accessToken);
        setTimeout(() => (window.location.href = "/"), 1000);
        return {
          message:"Login Successful! Redirecting...",
          style: { color: "#039087" , border:"1px solid #039087"},
        };
      },
      error: (error) => {
        return {
          message: ` ${error.response?.data?.error || "Something went wrong!"}`,
          style: { color: "#900204" , border:"1px solid #900204"},
        };
      },
      
    });
  };
  
  const handlePassword = () => {
    setIsShow(!isShow);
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

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-[2rem]">
            <h2 className="text-2xl font-bold text-gray-800  text-start">
              Login
            </h2>
            <img
              className="h-8 w-auto "
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364059/skillheed_icon_logo_xjwh2v.png"
              alt=""
            />
          </div>

          <div className="flex  gap-4 w-full mb-[1.5rem]">
            <button className="flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 gap-2">
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#4285F4"
                  d="M24 9.5c3.9 0 7.4 1.5 10.1 3.9l7.6-7.6C37.8 2 31.3 0 24 0 14.6 0 6.4 4.9 1.8 12.1l8.8 6.9C13.2 14.1 18.2 9.5 24 9.5z"
                />
                <path
                  fill="#34A853"
                  d="M46.5 24.5c0-1.5-.1-3-.4-4.5H24v9.1h13.1c-.6 3.1-2.4 5.7-5.1 7.5l8.2 6.4c4.8-4.4 7.3-10.9 7.3-18.5z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.8 28.8C9.9 26.8 9.5 24.7 9.5 22.5s.4-4.3 1.3-6.3L2 9.1C.7 12.2 0 16 0 20c0 4.1.8 7.9 2.3 11.2l8.5-6.4z"
                />
                <path
                  fill="#EA4335"
                  d="M24 48c6.5 0 12.4-2.1 17.1-5.7l-8.2-6.4c-2.3 1.5-5.3 2.4-8.8 2.4-5.8 0-10.7-3.9-12.5-9.1l-8.8 6.9C6.3 43 14.3 48 24 48z"
                />
              </svg>
              Continue with Google
            </button>
            <button className="flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="20"
                height="20"
                viewBox="0 0 50 50"
              >
                <path d="M 44.527344 34.75 C 43.449219 37.144531 42.929688 38.214844 41.542969 40.328125 C 39.601563 43.28125 36.863281 46.96875 33.480469 46.992188 C 30.46875 47.019531 29.691406 45.027344 25.601563 45.0625 C 21.515625 45.082031 20.664063 47.03125 17.648438 47 C 14.261719 46.96875 11.671875 43.648438 9.730469 40.699219 C 4.300781 32.429688 3.726563 22.734375 7.082031 17.578125 C 9.457031 13.921875 13.210938 11.773438 16.738281 11.773438 C 20.332031 11.773438 22.589844 13.746094 25.558594 13.746094 C 28.441406 13.746094 30.195313 11.769531 34.351563 11.769531 C 37.492188 11.769531 40.8125 13.480469 43.1875 16.433594 C 35.421875 20.691406 36.683594 31.78125 44.527344 34.75 Z M 31.195313 8.46875 C 32.707031 6.527344 33.855469 3.789063 33.4375 1 C 30.972656 1.167969 28.089844 2.742188 26.40625 4.78125 C 24.878906 6.640625 23.613281 9.398438 24.105469 12.066406 C 26.796875 12.152344 29.582031 10.546875 31.195313 8.46875 Z"></path>
              </svg>
              Continue with Apple
            </button>
          </div>
          <form className="space-y-4">
            <div>
              <label
                for="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                onChange={handleChange}
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label
                for="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                onChange={handleChange}
                type={isShow ? "text" : "password"}
                id="password"
                name="password"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <div className="my-1 flex justify-between items-center">
                <a
                  href="/auth/forgot-password/reset_password"
                  className="text-[12px] font-[500] text-sky-700 flex items-center  gap-2"
                >
                  <LockKeyholeOpen className="w-4 h-4" /> Forget Password ?
                </a>
                <button
                  type="button"
                  className="bg-transparent"
                  onClick={handlePassword}
                >
                  {isShow ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            <button
              onClick={handleSubmit}
              type="button"
              className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Login
            </button>
          </form>
          <p className="text-sm text-gray-600 mt-4 text-center">
            Don't have an account?
            <Link to="/auth/sign-up" className="text-sky-700">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
