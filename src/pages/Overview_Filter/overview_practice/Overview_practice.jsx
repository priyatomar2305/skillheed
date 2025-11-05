import { getapi } from "@/Api/GetApi";
import { postapi } from "@/Api/PostApi";
import Filter_Structure from "@/components/Filter_Structure/Filter_Structure";
import React, { useEffect, useState } from "react";

export default function Overview_practice() {
  const [Practice, setPractice] = useState([]);
  const [selected_practice, setselected_practice] = useState(null);

  const fetchData = async () => {
    try {
      const datass = await getapi("practice/content/get");
      if (datass?.length < 1 && !datass) {
        throw new Error("No Private job found");
      }
      setPractice(datass);
      const id = datass[0].courseId;
      if(window.innerWidth < 768) return
      fetch_selected_Data(id);
    } catch (error) {
      throw new Error(error);
    }
  };

  const fetch_selected_Data = async (id) => {
    try {
      const response = await postapi("course/get/info", { courseId: id });
      setselected_practice(response);
    } catch (error) {
      throw new Error(error);
    }
  };

  const handleclick = (selected_course_new) => {
    const id = selected_course_new.courseId;
    fetch_selected_Data(id);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Filter_Structure
      selectedFilter="practice"
      selectedData={selected_practice}
      data={Practice}
      handleclick={handleclick}
    />
  );
}
