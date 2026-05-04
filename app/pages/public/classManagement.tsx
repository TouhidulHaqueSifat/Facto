import React from 'react'
import { ClassManagementCard } from '~/components/atoms/ClassManagementCard'
import { Search, ChevronDown, Eye, Edit, Trash2, Plus } from 'lucide-react';

const ClassManagement: React.FC = () => {
  return (
    <div>
      <div className='max-w-[1390px]  ml-[338px] mt-[108px] mr-[24px]'>
        <div className='max-w-[261px] max-h-[36px]'>
          <p className='font-[600] text-[26px] leading-[36px]'>Class Management</p>
        </div>

        <div className='max-w-[1366px] max-h-[922px] rounded-[16px] mt-[26px] bg-white border-2'>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-[29px] pt-[24px] px-[23px]">

            {/* Filters Group */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full md:w-auto">

              {/* Search Input */}
              <div className="relative w-full sm:w-60 border-solid rounded-[50px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Course"
                  className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm transition   text-[#A4A7AE] "
                  value=""

                />
              </div>

              {/* Static Dropdown Designs for visual completeness */}
              <div className="relative hidden sm:block">
                <input type="text" placeholder="Date range" readOnly className="w-full sm:w-36 py-2 pl-4 pr-8 border border-gray-300 rounded-lg bg-white cursor-pointer text-sm text-gray-500" />
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <div className="relative hidden sm:block">
                <input type="text" placeholder="Sort by" readOnly className="w-full sm:w-36 py-2 pl-4 pr-8 border border-gray-300 rounded-lg bg-white cursor-pointer text-sm text-gray-500" />
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Action Button */}
            <button

              className="flex items-center justify-center max-w-[197px] max-h-[48px] rounded-[50px] px-[15px] py-[12px] gap-[4px] bg-[#144B8A] text-[white] shadow-md hover:bg-blue-700 transition duration-150 w-full md:w-auto"
            >
              <Plus className="w-5 h-5" />
              <span className='max-w-[147px] max-h-[24px] font-[600] text-[16px] leading-[24px]'>Create a new Class</span>
            </button>
          </div>
          <div className='grid grid-cols-4 gap-[16px] '>
            {/* ADD THESE CURLY BRACES */}
            {
              [...Array(8)].map((_, index) => (
                // The map function returns the component for each iteration
                <ClassManagementCard
                  key={index}
                />
              ))
            }
          </div>

        </div>

      </div>

    </div>
  )
}

export default ClassManagement