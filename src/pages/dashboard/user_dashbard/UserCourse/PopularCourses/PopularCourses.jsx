import { BookOpen, Code } from 'lucide-react'
import React, { useState } from 'react'

const PopularCourses = ({coursedata, courseContainerRef}) => {


  return (
    <>
       
          <div className="relative">
            <div 
              ref={courseContainerRef}
              className="overflow-y-auto p-3 max-h-[70vh] md:max-h-[70vh] scroll-smooth grid grid-cols-1 sm:grid-cols-2 gap-3 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-100 scrollbar-thumb-rounded-full scrollbar-track-rounded-full"  id='no-scrollbar'
            >
              {coursedata?.length > 0 ? (
                coursedata.map(course => (
                  <div 
                    key={course.id} 
                    className="bg-white border border-gray-100 rounded-lg p-3 transition-all hover:shadow-lg group flex flex-col justify-between h-full hover:border-blue-200"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-md">
                          <Code size={18} />
                        </div>
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                          {Math.round(course.progress)}% Complete
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-gray-800 mb-2 group-hover:text-blue-700 transition-colors">{course.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                    </div>
                    
                    <div className="mt-auto pt-3 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-600">{course.completedLessons}/{course.totalLessons} lessons</span>
                        <button className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-md hover:from-blue-700 hover:to-blue-800 text-sm transition-colors shadow-sm font-medium">
                          Continue
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-16 text-center col-span-full bg-gray-50 rounded-lg border border-dashed border-gray-200">
                  <div className="inline-flex justify-center items-center p-4 bg-blue-50 text-blue-600 rounded-full mb-4">
                    <BookOpen size={24} />
                  </div>
                  <p className="text-gray-500 mb-4">No courses found. Start exploring our catalog!</p>
                  <a href="/course" className="px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-md hover:from-blue-700 hover:to-blue-800 transition-colors shadow-sm font-medium">
                    Explore Courses
                  </a>
                </div>
              )}
            </div>
          </div>
    </>
  )
}

export default PopularCourses