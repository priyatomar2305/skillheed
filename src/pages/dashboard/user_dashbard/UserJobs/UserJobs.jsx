import { NotFound } from '@/components/NotFound/NotFound';
import { UserDashboardSearchBar } from '@/components/UserDashboardSearchBar/UserDashboardSearchBar'
import React from 'react'
import { useParams, useLocation } from 'react-router-dom';

export const UserJobs = () => {
  // Get route parameters and location
  const location = useLocation();
  
  // Determine job type based on route
  const getJobType = () => {
    // Check pathname for job type indicators
    if (location.pathname.includes('government') || location.pathname.includes('govt')) {
      return "Government Jobs";
    } else if (location.pathname.includes('private')) {
      return "Private Jobs";
    } else {
      return "Jobs";
    }
  };

  const jobType = getJobType();

  return (
    <>
      <UserDashboardSearchBar searchtype={jobType} name={jobType} />
      
      <NotFound 
        errorCode="😶‍🌫️"
        title={`Get Started with ${jobType}`}
        message="Something went wrong on our end. Please try again later."
      />
    </>
  )
}