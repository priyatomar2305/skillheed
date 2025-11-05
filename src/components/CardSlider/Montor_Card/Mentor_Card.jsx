import React from "react";

export const Mentor_Card = () => {
  return (
    <div className="bg-white w-70 h-full shadow p-4 rounded-lg my-1 flex items-center flex-col relative">
      <div className="absolute top-2 left-2 bg-sky-100 text-sky-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        Available
      </div>
      <div className="absolute top-2 right-2 text-yellow-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927C9.469 1.869 10.531 1.869 10.951 2.927l1.287 3.538a1 1 0 00.95.69h3.708c1.054 0 1.497 1.346.642 1.987l-3.004 2.18a1 1 0 00-.364 1.118l1.287 3.538c.42 1.058-.83 1.94-1.688 1.3l-3.004-2.18a1 1 0 00-1.176 0l-3.004 2.18c-.857.64-2.108-.242-1.688-1.3l1.287-3.538a1 1 0 00-.364-1.118L2.462 9.142c-.855-.641-.412-1.987.642-1.987h3.708a1 1 0 00.95-.69l1.287-3.538z" />
        </svg>
      </div>

      {/* Profile Image */}
      <img
        className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-lg"
        src="https://htmlstream.com/preview/unify-v2.6.2/assets/img-temp/400x450/img5.jpg" // Replace with actual image URL
        alt="Yash Patel"
      />

      {/* Name & Rating */}
      <h3 className="mt-4 text-lg font-[500] text-gray-800 flex items-center gap-1">Yash Patel <span className=" text-yellow-500 font-[400] text-sm"> ★ 4.8</span></h3>
 
      {/* Bio */}
      <p className="text-[12px] text-gray-600 mt-2  text-center">
        Strategy @CEO's Office Mentored 500+ Students MDI Gurgaon • ESCP Europe
      </p>

      {/* Button */}
      <button className="mt-4 bg-sky-600 text-white text-sm px-4 py-2 rounded-full hover:bg-sky-700 transition">
        View Profile
      </button>
    </div>
  );
};

{
  /* <div className="">
<div className="flex items-center flex-col gap-4 p-5">
  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-blue-100">
    <img
      src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364115/profile-icon-upload_p6evux.jpg"
      alt="Mentor"
      className="w-full h-full object-cover"
    />
  </div>
  <div className="flex-1">
    <h2 className="text-xl font-semibold text-gray-800">Teresa Comi</h2>
    <p className="text-sm text-gray-500">UX Designer · 10 years exp</p>
    <p className="text-xs text-gray-400 mt-1">
      UX Design · UI · Product Design · Design Thinking
    </p>
    <div className="flex items-center gap-1 mt-2 text-sm text-yellow-500">
      <span className="text-base">⭐ 5.00</span>
      <span className="text-gray-500">(30 reviews)</span>
    </div>
    <div className="flex gap-3 mt-3 text-xl">
      <FaLinkedin className="text-blue-700 hover:text-blue-900 cursor-pointer" />
      <BsTwitterX className="text-gray-600 hover:text-black cursor-pointer" />
      <BsInstagram className="text-pink-500 hover:text-pink-700 cursor-pointer" />
    </div>
  </div>
</div>
<div className="border-t px-5 py-3 flex justify-between items-center">
  <span className="text-blue-600 font-bold text-md">$200 / month</span>
  <button className="bg-blue-600 text-white px-4 py-1.5 text-sm rounded-md hover:bg-blue-700 transition duration-300">
    View Profile
  </button>
</div>
</div> */
}
