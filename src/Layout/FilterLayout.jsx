import FilterBar from '@/components/FilterBar/FilterBar'
import { Header } from '@/pages/Header/Header'
import React from 'react'
import { Outlet } from 'react-router-dom'

export default function FilterLayout()  {
  return (
    <div>
      <Header/>
      <div className='w-full pt-[4.5rem]'>
      <FilterBar/>
      <Outlet/>
      </div>
    </div>
  )
}
