
import { getapi } from '@/Api/GetApi';
import { postapi } from '@/Api/PostApi';
import Filter_Structure from '@/components/Filter_Structure/Filter_Structure'
import React, { useEffect, useState } from 'react'


export default function Overview_competition () {


  const [DataCompetition, setDataCompetition] = useState([]);
   const [selected_copmetition, setselected_copmetition] = useState(null)

  const fetchCompetition = async () => {
    try {
      const response = await getapi("get/all/hostevent");
      if(response?.length < 1 && !response){
        throw new Error("No Competition Found");
      }
      setDataCompetition(response);
      const [{ eventID }] = response;
      if(window.innerWidth < 768) return
      fetch_selected_Data(eventID);
     

    } catch (error) {
      throw new Error(error);
    }
  }

  const fetch_selected_Data = async (eventID) => {
    try {
      const response = await postapi("get/by_id/hostevent", { eventID: eventID });
      setselected_copmetition(response);
    } catch (error) {
      throw new Error(error);
    }
  }

  const handleclick = async (selected_compitition) => {
   const id = selected_compitition?.eventID 

    fetch_selected_Data(id)
  }

  useEffect(()=>{
    fetchCompetition();
  },[])

  
  return (
    <Filter_Structure selectedFilter="competition" data={DataCompetition} selectedData={selected_copmetition} handleclick={handleclick}  />
  )
}
