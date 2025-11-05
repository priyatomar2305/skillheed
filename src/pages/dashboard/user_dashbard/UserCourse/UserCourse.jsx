import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, BookOpen, Calendar, ChevronUp, ChevronDown, Code, CircleUser, Search } from 'lucide-react';
import PopularCourses from './PopularCourses/PopularCourses';
import { useSelector } from 'react-redux';

export const UserCourse = () => {
  const [coursedata, setCourseData] = useState([]);  
  const courseContainerRef = useRef(null);


  const { userData } = useSelector((state) => state.user);
  if (!userData) return <p>Loading Your Profile</p>;
  const { role_Data:{courses} } = userData;


  useEffect(() => {

    const formateddata = courses.map((course) => {
      return {
        id: course._id,
        title: course.coursename,
        description: course.coursesubtitle,
        progress: 0,
        totalLessons: course?.chapters?.length || 0,
        completedLessons: 0,
        courseImage: course.courseavatar,
      };
    })
    setCourseData(formateddata);
  }, []);
  const scrollUp = () => {
    if (courseContainerRef.current) {
      courseContainerRef.current.scrollBy({ top: -200, behavior: 'smooth' });
    }
  };

  const scrollDown = () => {
    if (courseContainerRef.current) {
      courseContainerRef.current.scrollBy({ top: 200, behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto">
      <div className="w-full">
        {/* LEFT COLUMN - Popular Courses */}
        <div className="bg-white rounded-lg shadow-md border border-gray-50">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-white to-blue-50">
            <h2 className="text-xl font-semibold text-gray-800">
              Popular Courses
              <span className="block text-sm text-blue-600 font-normal mt-1">Explore and enhance your skills</span>
            </h2>
            
            <div className="flex items-center gap-3">
              <div className="relative hidden sm:block">
                <input 
                  type="text" 
                  placeholder="Search courses..." 
                  className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              
              <span className="text-center text-xs bg-blue-100 text-blue-700 px-2 py-1.5 whitespace-nowrap rounded-full font-medium">{coursedata?.length || 0} Available</span>
              
              <div className="flex gap-1 border border-gray-100 rounded-md overflow-hidden shadow-sm">
                <button 
                  onClick={scrollUp}
                  className="p-2 hover:bg-gray-100 transition-colors border-r border-gray-100"
                  aria-label="Scroll up"
                >
                  <ChevronUp size={18} className="text-gray-600" />
                </button>
                <button 
                  onClick={scrollDown}
                  className="p-2 hover:bg-gray-100 transition-colors"
                  aria-label="Scroll down"
                >
                  <ChevronDown size={18} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          <PopularCourses coursedata={coursedata} courseContainerRef={courseContainerRef} />
        </div>
        
        {/* RIGHT COLUMN - Profile & Learning */}
        {/* <div className="space-y-2 " id='no-scrollbar'>
          
          My Learning - keeping existing optimized code
          <div className="bg-white rounded-lg p-3 border-2 shadow-md border-gray-50">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2 pb-2 border-b border-gray-100">
              <BookOpen size={18} className="text-blue-600" />
              <span>My Learning</span>
              <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{mockCourses.length} Courses</span>
            </h3>
            
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-100 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
              {mockCourses.map(course => (
                <div 
                  key={course.id}
                  className="p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-md mt-1 flex-shrink-0">
                      <Code size={16} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800 group-hover:text-blue-700 transition-colors">{course.title}</h4>
                      <p className="text-sm text-gray-500 mb-2">{course.description}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-1">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" 
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-gray-600">{course.completedLessons}/{course.totalLessons}</span>
                        </div>
                        <button className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md hover:bg-blue-100 font-medium transition-colors cursor-pointer">
                          Resume
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {mockCourses.length === 0 && (
                <div className="py-8 text-center text-gray-500">
                  <p>You haven't started any courses yet.</p>
                  <button className="mt-2 text-blue-600 hover:text-blue-800">
                    Browse courses
                  </button>
                </div>
              )}
            </div>
          </div>
          
          Upcoming Events - keeping existing optimized code
          <div className="bg-white rounded-lg shadow-md p-3 border border-gray-50">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2 pb-2 border-b border-gray-100">
              <Calendar size={18} className="text-blue-600" />
              <span>Upcoming Events</span>
              <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{mockEvents.length}</span>
            </h3>
            
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-100 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
              {mockEvents.map(event => (
                <div 
                  key={event.id}
                  className="flex items-center gap-4 p-3 border border-gray-100 rounded-lg hover:shadow-sm transition-all group hover:border-blue-100"
                >
                  <div className="min-w-[50px] h-[50px] bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-md flex flex-col items-center justify-center shadow-sm">
                    <span className="text-xs font-medium">MAY</span>
                    <span className="font-bold text-lg">{event.date.split('/')[0]}</span>
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 group-hover:text-blue-700 transition-colors">{event.title}</h4>
                    <p className="text-sm text-gray-500">{event.description}</p>
                  </div>
                  
                  <button className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-md text-sm transition-colors border border-gray-100 hover:border-gray-200 cursor-pointer">
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};