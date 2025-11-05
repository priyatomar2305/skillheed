import Footer from '@/pages/Footer/Footer'
import { Header } from '@/pages/Header/Header'
import React from 'react'
import { Outlet } from 'react-router-dom'

export default function HomeLayout() {
  return (
    <div>
      <Header isBottomNavRequired={true} />
      <div className='w-full pt-[4.8rem]'>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
