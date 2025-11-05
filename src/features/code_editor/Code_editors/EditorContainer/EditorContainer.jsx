import React, { useEffect, useState } from "react";
import CodeEditor from "../../CodeEditor/CodeEditor";
import { useParams } from "react-router";
import { PSSideBar } from "../ProblemStatementSideBar/PSSideBar";
import { auth_Verify } from "@/Api/AuthVerify";

export const EditorContainer = () => {
  const { id, title, type } = useParams();
  const [isOpen, setIsOpen] = useState(true);
  const [problemstatementdata, setproblemstatementdata] = useState({});

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleAllApi = async (type, title, id) => {
    let apiRoute = "";
    let payload = {};  

    switch (type) {      
      case "code_conquest":
        apiRoute = `/get/practice/challanges/id`;
        payload = {
          id: id,
          challange_type: "code_conquest",
        };
        break;
      case "100_days_code_conquest":
        apiRoute = `/get/practice/challanges`;
        payload = {
          id: title,
          days_id: id,
          challange_type: "100_days_code_conquest",
        };
        break;
      default:
        console.log("Invalid type");
        return; 
    }
  
    try {
      const response = await auth_Verify(apiRoute, payload); // Corrected 'response' spelling
      console.log(response);
    } catch (e) {
      console.log(e);
    }
  };
  


  useEffect(() => {
    console.log(type);
    handleAllApi(type, title, id);
    const handleResize = () => {
      setIsOpen(window.innerWidth > 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="w-full h-full flex relative">
      {/* Sidebar */}
      <div
        className={`h-full bg-amber-300 transition-all duration-300  ${isOpen ? "w-[25%] md:w-[25%] max-md:fixed max-md:w-[90%] z-30" : "w-0 md:w-[0%]"
          }`}
      >
        <PSSideBar
          isOpen={isOpen}
          handleToggle={handleToggle}
        />
      </div>

      {/* Main Content (Code Editor) */}
      <div className={`h-full flex-1 bg-red-500 transition-all duration-300`}>
        <CodeEditor
          handleToggle={handleToggle}
          isOpen={isOpen}
          data={problemstatementdata}
        />
      </div>
    </div>
  );
};
