import { Header } from "@/pages/Header/Header";
import React from "react";
import { Outlet } from "react-router-dom";


// This Layout is Only for focus learning pages like course video view or live Stream
export const FocusModeLayout = () => {
  return (
    <div>
      <Header isBottomNavRequired={false}  ismenureq={false}/>
      <div className="w-full pt-[4.5rem]">
        <Outlet />
      </div>
    </div>
  );
};
