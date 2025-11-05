import { Toaster } from '@/components/ui/sonner'
import { Header } from '@/pages/Header/Header'
import React from 'react'
import { Outlet } from 'react-router-dom'

export const OverViewLayout = () => {
  return (
    <div>
      <Header isBottomNavRequired={true}/>
      <div className='w-full pt-[4.5rem]'>
      <Toaster
        position="top-center"
        gutter={8}
        toastOptions={{
          className: "",
          duration: 5000,
          
        }}
      />
      <Outlet/>
      </div>
    </div>
  )
}
