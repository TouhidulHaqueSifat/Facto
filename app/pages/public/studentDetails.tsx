{/*import React from 'react'
import StudentInformationComp from '~/components/atoms/studentInformationComp'
import UserPicture from "~/assets/brand/placeholder/user-placeholder.jpg";
import Icon from "~/assets/icon/Icon.png";
import { CalendarRange, ChevronDown } from 'lucide-react';
const studentDetails = () => {
  return (
    <div className='max-w-[1390px] ml-[338px] mt-[108px] mr-[24px]'>
      <div className=' flex items-center justify-between'>
        <p className='font-[600] font-semibold text-[26px] leading-[36px]'>Student Management</p>
        <button type='button' className='max-w-[141px] bg-[#144B8A] px-[15px]
        py-[12px] cursor-pointer text-[white] rounded-[50px] font-[600] font-semibold text-[16px] leadding-[24px]'>
          Edit Student
        </button>
      </div>

      <div className=' max-w-[1366px] h-[922px] bg-white mt-[26px] rounded-[16px] p-[24px]'>
        <div className=' p-[24px] max-w-[1318px] max-h-[634px] bg-[#F5F7FB] rounded-[16px]'>
          <p className='font-[500] font-medium text-[20px] leading-[26px] text-[#081E37]'>General Information</p>

          <div className='relative w-[96px] h-[96px]'>
            <img src={UserPicture} alt="" className=' w-[96px] h-[96px] mt-[22px] rounded-[100px]' />
            <img src={Icon} alt="" className='absolute bottom-0 right-0' />
          </div>
          {/* Full Name and Email Start*/}
          {/*<div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Full Name</p>
              <input type="text" placeholder='Md Forhad Alam' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
            </div>

            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Email Address</p>
              <input type="email" placeholder='forhad@potentialai.com' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
            </div>

          </div>
          {/* Full Name and Email End*/}


          {/* Phone Number and DOB Start*/}

          {/*<div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Phone Number</p>
              <input type="text" placeholder='+82 01815790063' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
            </div>

            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Date of Birth</p>
              <div className='relative w-[527.4px] '>
                <input type="text" placeholder='2000/05/12' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                {/*<CalendarRange className='absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-[#A4A7AE] w-[20px] h-[20px]' />
              </div>
            </div>

          </div>
          {/* Phone Number and DOB End*/}

          {/* Nationality and Join date Start*/}
          {/*<div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Nationality</p>
              <div className='relative w-[527.4px] '>
                <input type="text" placeholder='South Korea' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                {/*<ChevronDown className='absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-[#A4A7AE] w-[20px] h-[20px]' />
              </div>

            </div>

            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Class Number</p>
              <input type="text" placeholder='23-001' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
            </div>

          </div>
          {/* Nationality and Join date End*/}

          {/* Status and Subscribed Start*/}
          {/*<div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Status</p>
              <div className='relative w-[527.4px] '>
                <input type="text" placeholder='Active' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                {/*<ChevronDown className='absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-[#535862] w-[20px] h-[20px]' />
              </div>}

            </div>

            {/*<div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Subscribed</p>
              <input type="text" placeholder='Yes' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
            </div>





          </div>
          {/* Status and Subscribed end*/}
         {/* <div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
            <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
              <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Joining Date</p>
              <input type="text" placeholder='2025/01/03' className='w-[527.4px] rounded-[8px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
            </div>

          </div>


        </div>
      </div>


    </div>
  )
}

export default studentDetails*/}



import React from 'react'
import UserPicture from "~/assets/brand/placeholder/user-placeholder.jpg";
import Icon from "~/assets/icon/Icon.png";
import { CalendarRange, ChevronDown } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
// Assuming StudentInformationComp is a component that doesn't need changes here, 
// but it's not used in the provided JSX.

const StudentDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  console.log('Location state:', location.state);
  const student = location.state?.student;

  if (!student) {
    return (
      <div className='lg:ml-[338px] mt-[108px] mr-[24px] p-6'>
        <p className='text-gray-500'>No student data found.</p>
        <button
          onClick={() => navigate(-1)}
          className='mt-4 bg-[#144B8A] text-white px-4 py-2 rounded-full'
        >
          Go Back
        </button>
      </div>
    );
  }
  return (
    // Main container: Use w-full, apply left margin only on large screens (lg)
    // to account for the sidebar, and use padding for the right side.
    <div className='max-w-[1390px] px-4 lg:ml-[338px] lg:px-6 pt-28 pb-8'>

      {/* Header Section: Title and Edit Button */}
      <div className='flex items-center justify-between'>
        <p className='font-semibold text-xl sm:text-2xl lg:text-[26px] leading-tight'>
          Student Management
        </p>
        <button
          type='button'
          className='bg-[#144B8A] px-4 py-3 cursor-pointer text-white rounded-full font-semibold text-base transition-colors hover:bg-blue-800'
        >
          Edit Student
        </button>
      </div>

      {/* Main Content Card */}
      <div className='w-full bg-white mt-6 rounded-xl shadow-lg p-4 sm:p-6 lg:p-8 overflow-hidden w-full max-h-[calc(100vh-220px)] overflow-y-auto gap-2  '>
        
        {/* General Information Section */}
        <div className='p-4 sm:p-6 bg-[#F5F7FB] rounded-xl'>
          <p className='font-medium text-lg sm:text-xl text-[#081E37] mb-6'>
            General Information
          </p>

          {/* Profile Picture */}
          <div className='relative w-24 h-24 mb-6'>
            <img 
              src={UserPicture} 
              alt="User Profile" 
              className='w-24 h-24 rounded-full' 
            />
            {/* The small edit/icon overlay on the picture */}
            <img src={Icon} alt="Edit Icon" className='absolute bottom-0 right-0 w-6 h-6' />
          </div>

          {/* Form Fields Container: Use flex-col on mobile, flex-row (wrap) on desktop */}
          <div className='flex flex-col lg:flex-row lg:flex-wrap gap-6'>
            
            {/* Field Pair (Full Name and Email) */}
            <div className='flex flex-col lg:flex-row gap-6 w-full'>
              {/* Full Name */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Full Name</p>
                <input 
                  type="text" 
                  defaultValue={student.fullName}
                  className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                />
              </div>

              {/* Email Address */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Email Address</p>
                <input 
                  type="email" 
                  defaultValue={student.email} 
                  className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                />
              </div>
            </div>

            {/* Field Pair (Phone Number and DOB) */}
            <div className='flex flex-col lg:flex-row gap-6 w-full'>
              {/* Phone Number */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Phone Number</p>
                <input 
                  type="text" 
                  defaultValue={student.phone}  
                  className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                />
              </div>

              {/* Date of Birth */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Date of Birth</p>
                <div className='relative w-full'>
                  <input 
                    type="text" 
                    placeholder='2000/05/12' 
                    className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                  />
                  <CalendarRange 
                    className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 w-5 h-5' 
                  />
                </div>
              </div>
            </div>

            {/* Field Pair (Nationality and Class Number) */}
            <div className='flex flex-col lg:flex-row gap-6 w-full'>
              {/* Nationality */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Nationality</p>
                <div className='relative w-full'>
                  <input 
                    type="text" 
                    defaultValue={student.nationality} 
                    className='w-full rounded-lg py-3 text-[#081E37] text-base border border-gray-300' 
                  />
                  <ChevronDown 
                    className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 w-5 h-5' 
                  />
                </div>
              </div>

              {/* Class Number */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Class Number</p>
                <input 
                  type="text" 
                  placeholder='23-001' 
                  className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                />
              </div>
            </div>

            {/* Field Pair (Status and Subscribed) */}
            <div className='flex flex-col lg:flex-row gap-6 w-full'>
              {/* Status */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Status</p>
                <div className='relative w-full'>
                  <input 
                    type="text" 
                    defaultValue={student.status}  
                    className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                  />
                  <ChevronDown 
                    className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 w-5 h-5' 
                  />
                </div>
              </div>

              {/* Subscribed */}
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Subscribed</p>
                <input 
                  type="text" 
                  defaultValue={student.subscribed}
                  className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                />
              </div>
            </div>

            {/* Joining Date (Single Field in a row) */}
            <div className='flex flex-col lg:flex-row gap-6 w-full'>
              <div className='flex flex-col gap-2 w-full lg:w-1/2'>
                <p className='font-medium text-sm sm:text-base text-[#081E37]'>Joining Date</p>
                <input 
                  type="text" 
                  defaultValue={student.joinDate}  
                  className='w-full rounded-lg py-3  text-[#081E37] text-base border border-gray-300' 
                />
              </div>
            </div>

          </div> {/* End of Form Fields Container */}
        </div> {/* End of General Information Section */}
      </div> {/* End of Main Content Card */}
    </div>
  )
}

export default StudentDetails;