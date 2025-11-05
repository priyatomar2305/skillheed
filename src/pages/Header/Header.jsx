import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  CodeXml,
  GraduationCap,
  House,
  Trophy,
  Users,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import "./Header.css";
import { Link } from "react-router-dom";
export const Header = ({ isBottomNavRequired ,ismenureq = true}) => {
  const [isOpen, setIsOpen] = useState(false);

  const [login, setLogin] = useState(false);
  const popupRef = useRef(null);
  const buttonRef = useRef(null);

  const handleOpen = () => {
    setIsOpen((prev) => !prev);
  };
  const handleClose = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setLogin(true);
    }
  }, []);
  return (
    <header className="bg-white shadow fixed z-50 w-full top-0" ref={popupRef}>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between py-5 px-8 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <img
              className="h-8 w-auto"
              src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/logo2_qfrefr.png"
              alt="skillheed logo"
            />
          </Link>
        </div>
        <div className={`hidden  lg:gap-x-12 ${ismenureq ? 'lg:flex':'hidden'}`} ref={popupRef}>
          <Link to="/course" className="text-sm/6 font-semibold text-gray-900">
            Learn
          </Link>
          <Link
            to="/institution"
            className="text-sm/6 font-semibold text-gray-900"
          >
            Institution
          </Link>
          <Link
            to="/Practice"
            className="text-sm/6 font-semibold text-gray-900"
          >
            Practice
          </Link>

          <div className="relative">
            <button
              ref={buttonRef}
              type="button"
              className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900 cursor-pointer"
              aria-expanded={isOpen}
              onClick={handleOpen}
            >
              More
              <ChevronDown
                className={`transform transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                ref={popupRef}
                className="absolute top-full -left-8 z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white ring-1 shadow-lg ring-gray-900/5"
              >
                <div className="p-4">
                  <div className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50">
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <BriefcaseBusiness className="text-sky-700" />
                    </div>
                    <div className="flex-auto">
                      <Link
                        to="/private-job"
                        onClick={handleClose}
                        className="block font-semibold text-gray-900"
                      >
                        Private Job
                        <span className="absolute inset-0"></span>
                      </Link>
                      <p className="mt-1 text-gray-600">
                        Get a better understanding of your traffic
                      </p>
                    </div>
                  </div>
                  <div className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50">
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <Building2 className="text-teal-700" />
                    </div>
                    <div className="flex-auto">
                      <Link
                        to="/govt-job"
                        onClick={handleClose}
                        className="block font-semibold text-gray-900"
                      >
                        Govt Job
                        <span className="absolute inset-0"></span>
                      </Link>
                      <p className="mt-1 text-gray-600">
                        Speak directly to your customers
                      </p>
                    </div>
                  </div>
                  <div className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50">
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <Trophy className="text-yellow-700" />
                    </div>
                    <div className="flex-auto">
                      <Link
                        to="/competition"
                        // onClick={handleClose}
                        className="block font-semibold text-gray-900"
                      >
                        Competition
                        <span className="absolute inset-0"></span>
                      </Link>
                      <p className="mt-1 text-gray-600">
                        Your customers' data will be safe and secure
                      </p>
                    </div>
                  </div>
                  <div className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50">
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <Users className="text-violet-700" />
                    </div>
                    <div className="flex-auto">
                      <Link
                        to="/community-home"
                        className="block font-semibold text-gray-900"
                      >
                        Community
                        <span className="absolute inset-0"></span>
                      </Link>
                      <p className="mt-1 text-gray-600">
                        Connect with third-party tools
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                  <Link
                    to="#"
                    onClick={handleClose}
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <CodeXml />
                    Host Event
                  </Link>
                  <Link
                    to="#"
                    onClick={handleClose}
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <BriefcaseBusiness />
                    Host Job
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="lg:flex lg:flex-1 lg:justify-end">
          {login ? (
            <Link to="/profile" className="bg-sky-200 shadow  rounded-full">
              <img
                src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1745315583/ChatGPT_Image_Apr_22_2025_02_44_06_PM_bgr3hm.png"
                alt="Hii"
                className="w-10 h-10 rounded-full"
              />
            </Link>
          ) : (
            <Link
              to="/auth/login"
              className="bg-sky-600 text-white py-2 px-4 rounded-3xl"
            >
              Log in
            </Link>
          )}
        </div>
      </nav>

      {isBottomNavRequired && (
        <div
          className="main-bottom-nav fixed bottom-0 left-0 right-0 bg-white"
          style={{ boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px" }}
        >
          <div className="flex justify-around py-4">
            <Link to="/" className="flex flex-col items-center">
              <House />
              <span className="text-sm">Home</span>
            </Link>
            <Link to="/course" className="flex flex-col items-center">
              <GraduationCap />
              <span className="text-sm">Learn</span>
            </Link>
            <Link to="/institution" className="flex flex-col items-center">
              <Building2 />
              <span className="text-sm">Institution</span>
            </Link>
            <Link to="/private-job" className="flex flex-col items-center">
              <BriefcaseBusiness />
              <span className="text-sm">Job</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
