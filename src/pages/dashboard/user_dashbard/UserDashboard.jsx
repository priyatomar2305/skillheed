import React, { useState, useEffect, useCallback } from "react";
import {
  useParams,
  NavLink,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import {
  Menu,
  X,
  LogOut,
  User,
  BookOpen,
  Building2,
  Briefcase,
  GraduationCap,
  FileText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Account } from "./Account/Account";
import { UserProfile } from "./UserProfile/UserProfile";
import { UserCourse } from "./UserCourse/UserCourse";
import UserInstution from "./UserInstution/UserInstution";
import { UserJobs } from "./UserJobs/UserJobs";
import { UserDocument } from "./UserDocuments/UserDocuments";
import { NotFound } from "@/components/NotFound/NotFound";
import { toast } from "sonner";
import { auth_Verify } from "@/Api/AuthVerify";
import { postapi } from "@/Api/PostApi";
import { fetchUserById } from "@/redux/slices/userSlice";
import { useDispatch, useSelector } from "react-redux";

const MENU_ITEMS = [
  {
    id: "profile",
    label: "Profile",
    icon: <User size={18} />,
    component: <UserProfile />,
  },
  {
    id: "courses",
    label: "Courses",
    icon: <BookOpen size={18} />,
    component: <UserCourse />,
  },
  {
    id: "institution",
    label: "Institution",
    icon: <Building2 size={18} />,
    component: <UserInstution />,
  },
  {
    id: "privatejob",
    label: "Private Job",
    icon: <Briefcase size={18} />,
    component: <UserJobs />,
  },
  {
    id: "govtjob",
    label: "Govt Job",
    icon: <GraduationCap size={18} />,
    component: <UserJobs />,
  },
  {
    id: "document",
    label: "Your Documents",
    icon: <FileText size={18} />,
    component: <UserDocument />,
  },
  {
    id: "account",
    label: "Settings",
    icon: <Settings size={18} />,
    component: <Account />,
  },
];

const ContentRouting = () => {
  const { settingId } = useParams();
  const currentMenuItem = MENU_ITEMS.find((item) => item.id === settingId);
  return (
    <div className="p-4">
      {currentMenuItem?.component || (
        <NotFound errorCode="😶‍🌫️" title="page not found" />
      )}
    </div>
  );
};

export default function UserDashboard() {
  const dispatch = useDispatch();
  const { userData, loading, error } = useSelector((state) => state.user);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when clicking outside on mobile
  const handleClickOutside = useCallback(
    (event) => {
      if (
        isMenuOpen &&
        !event.target.closest(".sidebar") &&
        !event.target.closest("[data-menu-toggle]")
      ) {
        setIsMenuOpen(false);
      }
    },
    [isMenuOpen]
  );

  // Add/remove event listeners
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await toast.promise(auth_Verify("logout"), {
      loading: "Logging out...",
      success: () => {
        // Clear any client-side tokens if needed
        localStorage.removeItem("token");

        setTimeout(() => {
          window.location.href = "/";
        }, 1000);

        return {
          message: "Logout successful! Redirecting...",
          style: { color: "#039087", border: "1px solid #039087" },
        };
      },
      error: (error) => {
        return {
          message: error.response?.data?.message || "Something went wrong!",
          style: { color: "#900204", border: "1px solid #900204" },
        };
      },
    });
  };

  const token = localStorage.getItem("token");
  useEffect(() => {
    dispatch(
      fetchUserById({
        token,
        requiredata:
          "courses,institutions,private_job_application,competion_application,govt_job_application",
      })
    );
  }, [dispatch, token]);
  // Get current page title for header
  const currentPageTitle =
    MENU_ITEMS.find((item) => item.id === location.pathname.split("/").pop())
      ?.label || "Dashboard";

  return (
    <div className="flex flex-col bg-white">
      {/* Layout container - ensures proper stacking */}
      <div className="flex h-[calc(100vh-73px)] " id="no-scrollbar">
        {/* Sidebar - fixed on mobile, permanent on desktop */}
        <aside
          className={cn(
            "sidebar fixed z-40 h-[calc(100vh-73px)] w-64 bg-white border-r shadow-sm transition-transform duration-200 ease-in-out",
            "md:relative md:translate-x-0",
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex flex-col h-[calc(100vh-73px)]  overflow-y-auto">
            {/* Mobile sidebar header */}
            <div className="md:hidden flex items-center justify-end p-1">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-1 rounded-md hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4">
              <div className="space-y-1">
                {MENU_ITEMS.map(({ id, label, icon }) => (
                  <NavLink
                    key={id}
                    to={`/profile/${id}`}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-x-3 rounded-lg px-3 py-2.5 text-sm font-medium",
                        "hover:bg-gray-100 transition-colors",
                        isActive ? "bg-gray-100 text-gray-900" : "text-gray-600"
                      )
                    }
                  >
                    {icon} <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </nav>

            {/* Logout button */}
            <div className="p-4 border-t">
              <button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-x-2 rounded-lg px-3 py-2.5 text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              >
                <LogOut size={16} /> <span>Log out</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main content container */}
        <div className=" flex-1 flex flex-col w-full" id="no-scrollbar">
          {/* Header - always on top */}
          <header className="md:hidden sticky top-0 z-30 bg-white border-b shadow-sm h-14 flex items-center px-4">
            {/* Mobile menu toggle */}
            <button
              data-menu-toggle
              className="md:hidden p-2 mr-2 rounded-md hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={20} />
            </button>

            {/* Page title */}
            <h1 className="text-lg font-semibold">{currentPageTitle}</h1>
          </header>

          {/* Page content */}
          <main className="flex-1 h-[100vh] overflow-y-auto" id="no-scrollbar">
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p>Error: {error.error}</p>
            ) : (
              <Routes>
                <Route
                  path="/"
                  element={<Navigate to="/profile/profile" replace />}
                />
                <Route path=":settingId" element={<ContentRouting />} />
              </Routes>
            )}
          </main>
        </div>
      </div>

      {/* Overlay for mobile when menu is open */}
      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-opacity-50 z-30"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  );
}
