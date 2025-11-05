import { NotFound } from '@/components/NotFound/NotFound';
import { UserDashboardSearchBar } from '@/components/UserDashboardSearchBar/UserDashboardSearchBar'
import React from 'react'

const UserInstution = () => {
  return (
    <>
    <UserDashboardSearchBar searchtype={"institution"} name={"Institutions"}/>
    
    <NotFound 
    errorCode="😶‍🌫️"
    title="Get Start your journey"
    message="Something went wrong on our end. Please try again later."
     />
    </>
  )
}

export default UserInstution;