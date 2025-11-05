import { getapi } from '@/Api/GetApi';
import { postapi } from '@/Api/PostApi';
import Filter_Structure from '@/components/Filter_Structure/Filter_Structure'
import React, { useEffect, useState } from 'react'

export default function Overview_course() {

  const [courses, setcourses] = useState([])
  const [selected_course, setselected_course] = useState(null)

  const fetchData = async () => {
    try {
      const response = await getapi("institution/courses/getall")
      if (response?.lenght < 1 && !response) {
        throw new Error("NO Course found")
      }
      setcourses(response)

      const id = response[0].courseId
      if(window.innerWidth < 768) return
      fetch_selected_Data(id)

    } catch (error) {
      throw new Error(error)
    }
  }

  const fetch_selected_Data = async (id) => {
    try {
      const response = await postapi("course/get/info", { courseId: id })
      setselected_course(response)
    } catch (error) {
      throw new Error(error)
    }
  }


  const handleclick=(selected_course_new)=>{
    const id = selected_course_new.courseId
      fetch_selected_Data(id)
  }



  useEffect(() => {
    fetchData()
  }, [])



  return (
    <Filter_Structure selectedFilter="course" data={courses} selectedData={selected_course} handleclick={handleclick} />
  )
}
