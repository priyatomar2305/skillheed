import { Heart, ShoppingCart } from 'lucide-react'
import React from 'react'

export const Study_material = ({data}) => {
  return (
    <div>
        <div className="w-full">
              <div className="p-2">
                <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl">
                  <div className="w-full p-5 pb-2 border-[1.5px] border-b-0">
                    <img
                      src={data.img}
                      className="rounded-2xl object-cover"
                    />
                  </div>
                  <div className="p-5 border-[1.5px] border-t-0 rounded-b-2xl">
                    <h2 className="text-[15px] font-semibold mb-2">
                      {data.title}
                    </h2>
                    <p className="font-semibold text-gray-500 text-[13px]">
                      {data.description}
                    </p>
                    <div className="flex gap-1 justify-between items-center mt-5 bg-sky-100 w-full p-2 rounded">
                      <div className="text-[13px] font-semibold">
                        <del className="pr-2">$96.00</del>$230.99
                      </div>
                      <div className="flex gap-2">
                        <Heart className="hover:fill-red-500" />
                        <ShoppingCart className="hover:fill-green-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
        </div>
      </div>
  )
}
