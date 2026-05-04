import React from 'react'
import UserPicture from "~/assets/brand/placeholder/user-placeholder.jpg";
import Icon from "~/assets/icon/Icon.png";
import { CalendarRange, ChevronDown } from 'lucide-react';

const StudentInformationComp = () => {
    return (
        <div className=' max-w-[1366px] h-[922px] bg-white mt-[26px] rounded-[16px] p-[24px] overflow-hidden w-full max-h-[calc(100vh-220px)] overflow-y-auto gap-2'>
            <div className=' p-[24px] max-w-[1318px] max-h-[634px] bg-[#F5F7FB] rounded-[16px]'>
                <p className='font-[500] font-medium text-[20px] leading-[26px] text-[#081E37]'>General Information</p>

                <div className='relative w-[96px] h-[96px]'>
                    <img src={UserPicture} alt="" className=' w-[96px] h-[96px] mt-[22px] rounded-[100px]' />
                    <img src={Icon} alt="" className='absolute bottom-0 right-0' />
                </div>
                {/* Full Name and Email Start*/}
                <div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Full Name</p>
                        <input type="text" placeholder='Md Forhad Alam' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                    </div>

                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Email Address</p>
                        <input type="email" placeholder='forhad@potentialai.com' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[16px] font-[300] leading-[24px] text-[#A4A7AE]' />
                    </div>

                </div>
                {/* Full Name and Email End*/}


                {/* Phone Number and DOB Start*/}

                <div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Phone Number</p>
                        <input type="text" placeholder='+82 01815790063' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                    </div>

                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Date of Birth</p>
                        <div className='relative w-[527.4px] '>
                            <input type="text" placeholder='2000/05/12' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[16px] font-[300] leading-[24px] text-[#081E37]' />
                            <CalendarRange className='absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-[#A4A7AE] w-[20px] h-[20px]' />
                        </div>
                    </div>

                </div>
                {/* Phone Number and DOB End*/}

                {/* Nationality and Join date Start*/}
                <div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Nationality</p>
                        <div className='relative w-[527.4px] '>
                            <input type="text" placeholder='South Korea' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                            <ChevronDown className='absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-[#A4A7AE] w-[20px] h-[20px]' />
                        </div>

                    </div>

                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Join Date</p>
                        <input type="text" placeholder='2025/01/03' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[16px] font-[300] leading-[24px] text-[#A4A7AE]' />
                    </div>

                </div>
                {/* Nationality and Join date End*/}

                {/* Status and Subscribed Start*/}
                <div className='flex max-w-[1270px] max-h-[72px] gap-[24px] items-center justify-between mt-[22px]'>
                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Status</p>
                        <div className='relative w-[527.4px] '>
                            <input type="text" placeholder='Active' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[#081E37] text-[16px] font-[300] leading-[24px]' />
                            <ChevronDown className='absolute right-[12px] top-1/2 -translate-y-1/2 cursor-pointer text-[#A4A7AE] w-[20px] h-[20px]' />
                        </div>

                    </div>

                    <div className='flex flex-col max-w-[623px] max-h-[72px] gap-[8px] '>
                        <p className='font-[500] font-medium text-[18px] leading-[20px] text-[#081E37]'>Subscribed</p>
                        <input type="text" placeholder='Yes' className='w-[527.4px] bg-[#FFFFFF] rounded-[8px] border-[1px] border-solid border-[#E2E8F0] px-[16px] py-[10px] text-[16px] font-[300] leading-[24px] text-[#A4A7AE]' />
                    </div>

                </div>
                {/* Status and Subscribed Start*/}

                <div className='flex items-center justify-end mt-[22px] '>
                    <button type='button' className='max-w-[140px] max-h-[44px] h-full w-full rounded-[50px] bg-[#144B8A] py-[8px] px-[16px] text-[white] font-[700] font-bold text-[18px] leading-[24px]'>
                        Update
                    </button>
                </div>
            </div>
        </div>
    )
}

export default StudentInformationComp;