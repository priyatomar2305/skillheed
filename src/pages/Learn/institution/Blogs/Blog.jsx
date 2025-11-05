import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookSquare, FaUser } from "react-icons/fa";
import { FaTag } from "react-icons/fa6";
import { LuClock9 } from "react-icons/lu";

const Blog = () => {
  const navigate = useNavigate();

  const handleArticleClick = (route) => {
    navigate(route);
  };

  // Mock Data
  const blogs = [
    {
      id: 1,
      updatedAt: "2025-02-15T14:30:00",
      blogData: [
        {
          id: "blog1",
          banner: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364174/MentorUpload_smpqvv.png",
          category: "Tech",
          title: "The Future of AI in Web Development",
          uploadedBy: { name: "John Doe" },
          overlay: " bg-opacity-50",
        },
      ],
    },
    {
      id: 2,
      updatedAt: "2025-02-12T10:15:00",
      blogData: [
        {
          id: "blog2",
          banner: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364174/MentorUpload_smpqvv.png",
          category: "Business",
          title: "How Startups Can Scale Successfully",
          uploadedBy: { name: "Jane Smith" },
          overlay: " bg-opacity-50",
        },
      ],
    },
    {
      id: 3,
      updatedAt: "2025-02-10T08:45:00",
      blogData: [
        {
          id: "blog3",
          banner: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364174/MentorUpload_smpqvv.png",
          category: "Programming",
          title: "JavaScript Best Practices for Beginners",
          uploadedBy: { name: "Alice Johnson" },
          overlay: " bg-opacity-50",
        },
      ],
    },
    {
      id: 4,
      updatedAt: "2025-02-08T16:20:00",
      blogData: [
        {
          id: "blog4",
          banner: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364174/MentorUpload_smpqvv.png",
          category: "Design",
          title: "UI/UX Trends in 2025",
          uploadedBy: { name: "Michael Brown" },
          overlay: " bg-opacity-50",
        },
      ],
    },
    {
      id: 5,
      updatedAt: "2025-02-08T16:20:00",
      blogData: [
        {
          id: "blog4",
          banner: "https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364174/MentorUpload_smpqvv.png",
          category: "Design",
          title: "UI/UX Trends in 2025",
          uploadedBy: { name: "Michael Brown" },
          overlay: "bg-opacity-50",
        },
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Blog</h1>
      {/* First Row (3 Articles) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.slice(0, 3).map((article) =>
          article.blogData.map((data) => (
            <div
              key={data.id}
              className="relative bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer hover:shadow-xl transition-all"
              onClick={() => handleArticleClick(`/blog-pages`)}
            >
              <img src={data.banner} alt={data.title} className="w-full h-56 object-cover" />
              <div className={`absolute inset-0 flex flex-col p-4 ${data.overlay}`}>
                <h2 className="text-xl font-semibold  mb-2">{data.title}</h2>
                <ul className="text-sm flex space-x-4">
                  <li className="flex items-center space-x-1">
                    <FaTag className="text-yellow-300" />
                    <span>{data.category}</span>
                  </li>
                  <li className="flex items-center space-x-1">
                    <LuClock9 className="text-yellow-300" />
                    <span>
                      {article.updatedAt.split("T")[0]} - {article.updatedAt.split("T")[1].slice(0, 5)}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="p-4 bg-gray-100 flex justify-between items-center">
                <div className="flex items-center space-x-2 text-gray-600">
                  <FaUser />
                  <span>{data.uploadedBy.name}</span>
                </div>
                <button className="flex items-center space-x-2 text-blue-500 hover:text-blue-700">
                  <FaFacebookSquare />
                  <span>Share</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Second Row (1 Article, Full Width) */}
      <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
        {blogs.slice(3, 5).map((article) =>
          article.blogData.map((data) => (
            <div
              key={data.id}
              className="relative bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer hover:shadow-xl transition-all"
              onClick={() => handleArticleClick(`/blog-page#${data.id}`)}
            >
              <img src={data.banner} alt={data.title} className="w-full h-56 object-cover" />
              <div className={`absolute inset-0 flex flex-col p-4 ${data.overlay}`}>
                <h2 className="text-xl font-semibold  mb-2">{data.title}</h2>
                <ul className=" text-sm flex space-x-4">
                  <li className="flex items-center space-x-1">
                    <FaTag className="text-yellow-300" />
                    <span>{data.category}</span>
                  </li>
                  <li className="flex items-center space-x-1">
                    <LuClock9 className="text-yellow-300" />
                    <span>
                      {article.updatedAt.split("T")[0]} - {article.updatedAt.split("T")[1].slice(0, 5)}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="p-4 bg-gray-100 flex justify-between items-center">
                <div className="flex items-center space-x-2 text-gray-600">
                  <FaUser />
                  <span>{data.uploadedBy.name}</span>
                </div>
                <button className="flex items-center space-x-2 text-blue-500 hover:text-blue-700">
                  <FaFacebookSquare />
                  <span>Share</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Blog;
