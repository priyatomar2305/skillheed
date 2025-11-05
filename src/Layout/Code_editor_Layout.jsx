import { EditorTopNav } from '@/features/code_editor/Code_editors/EditorTopNav/EditorTopNav'
import React from 'react'
import { Outlet } from 'react-router-dom'

export const Code_editor_Layout = () => {
  return (
    <div className='w-full h-full'>
        <EditorTopNav/>
        <div className='w-full h-[calc(100dvh-65px)] flex items-center '>
            <Outlet/>
        </div>
    </div>
  )
}
