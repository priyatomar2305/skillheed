import { AlignJustify, X } from "lucide-react";
import React, { useState, useEffect } from "react";

export const PSSideBar = ({ isOpen, handleToggle }) => {
  return (
    <div className="w-full h-full bg-neutral-800 border-r-[1px] border-b-gray-600">
      <div className="ps_sidebar_header">
        <div className="flex items-center justify-between h-[70px] p-2  bg-neutral-800  border-b-[1px] border-b-gray-600">
          {isOpen && (
            <div className="flex items-center justify-between w-full">
              <p className="text-white">Problem Statement</p>
              <button
                onClick={handleToggle}
                className="p-1.5 bg-white md:hidden rounded-sm shadow cursor-pointer shadow-orange-50"
              >
                {isOpen ? <X /> : <AlignJustify />}
              </button>
            </div>
          )}
        </div>

        <div className="p-3 text-white w-full h-[calc(100dvh-135px)] overflow-auto">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut delectus nostrum facilis perferendis magni iusto, laborum sequi error alias minus tempora quae nihil numquam aperiam dicta, sint, rerum architecto quo.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut delectus nostrum facilis perferendis magni iusto, laborum sequi error alias minus tempora quae nihil numquam aperiam dicta, sint, rerum architecto quo.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut delectus nostrum facilis perferendis magni iusto, laborum sequi error alias minus tempora quae nihil numquam aperiam dicta, sint, rerum architecto quo.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut delectus nostrum facilis perferendis magni iusto, laborum sequi error alias minus tempora quae nihil numquam aperiam dicta, sint, rerum architecto quo.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut delectus nostrum facilis perferendis magni iusto, laborum sequi error alias minus tempora quae nihil numquam aperiam dicta, sint, rerum architecto quo.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut delectus nostrum facilis perferendis magni iusto, laborum sequi error alias minus tempora quae nihil numquam aperiam dicta, sint, rerum architecto quo.

        nikhil
        </div>
      </div>
    </div>
  );
};
