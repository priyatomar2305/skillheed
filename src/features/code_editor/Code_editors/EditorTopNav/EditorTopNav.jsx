import React from 'react'
import { Timer } from 'lucide-react'
export const EditorTopNav = () => {
  return (
    <div>
        <div className="flex items-center justify-between py-3 px-4 bg-neutral-800  border-b-[1px] border-b-gray-600">
            <div className="w-[120px] h-auto bg-white px-2 py-1 rounded-md">
                <img  src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/logo2_qfrefr.png" alt="Skillheed " className='w-full h-full object-contain'/>
            </div>
            <div className="flex items-center gap-2">
                <p className="flex items-center gap-2 text-white"> <Timer className="bg-white w-6  rounded-sm h-6 p-1 text-black"/>Time Left: 00:00:00</p>
            </div>
        </div>
    </div>
  )
}
