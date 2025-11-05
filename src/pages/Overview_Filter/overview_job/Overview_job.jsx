import { getapi } from '@/Api/GetApi'
import { postapi } from '@/Api/PostApi'
import Filter_Structure from '@/components/Filter_Structure/Filter_Structure'
import React, { useEffect, useState } from 'react'
import { data, useParams } from 'react-router-dom'

export default function Overview_job() {


  const { type } = useParams();
  const [jobData, setjobData] = useState([])
  const [selected_job, setselected_job] = useState(null)

  const fetchDataPrivate = async () => {
    try {
      const datass = await getapi("private/jobs")
      if (datass?.length < 1 && !datass) {
        throw new Error("No Private job found")
      }
      setjobData(datass)
      const [{ id }] = datass
      if(window.innerWidth < 768) return
      fetchPrivateJobBYId(id)
    } catch (error) {
      throw new Error(error)
    }
  }


  const fetchPrivateJobBYId = async (id) => {
    try {
      const datta = await postapi("private/jobs/byid", { id: id })
      setselected_job(datta)
    } catch (error) {
      throw new Error(error)
    }
  }


  const fetchData = async () => {
    try {
      const response = await getapi("govtjob/get_all")
      if (response?.length < 1 && !response) {
        throw new Error("No Job Found")
      }
      setjobData(response)
      const [{ govtjobid }] = response;
      if(window.innerWidth < 768) return
      fetch_selected_Data(govtjobid);

    } catch (error) {
      throw new Error(error)
    }
  }

  const fetch_selected_Data = async (govtjobid) => {
    try {
      const response = await postapi("govtjob/get_obv2id", { gid: govtjobid })
      setselected_job(response)
    } catch (error) {
      throw new Error(error)
    }
  }

  useEffect(() => {

    if (type === "private-job") {
      fetchDataPrivate()
    }
    else if (type === "govt-job") {
      fetchData()
    }
    else {
      window.location.href = '/'
    }
  }, [type])

  const handleclick = (selected_job_new) => {
    const id = selected_job_new?.govtjobid || selected_job_new.id
    if (type === "private-job") {
      fetchPrivateJobBYId(id)
    }
    else{
      fetch_selected_Data(id)
    }
  }
  return (
    <Filter_Structure selectedFilter="job" data={jobData} selectedData={selected_job} handleclick={handleclick} />
  )
}
