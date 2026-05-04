import React from 'react'
import { Search, ChevronDown, Eye, Edit, Trash2, Plus } from 'lucide-react';
import UserPicture from "~/assets/brand/placeholder/user-placeholder.jpg";
export const ClassManagementCard = () => {
    return (
        <div className="flex flex-col max-w-[311.5px] max-h-[516px] rounded-[16px] outline-[0.8px] outline-[#E9EAEB] p-[20px] gap-[10px] bg-white ">

            {/* Start date */}
            <div className='flex items-center justify-between '>

                <div className='flex items-center max-w-[173px] max-h-[28px] w-full px-[12px] py-[4px] rounded-[50px] bg-[#EEF6FF]'>
                    <p className='text-[14px] font-[400] text-[#144B8A] leading-[19.6px] '>Start Date : 18-02-2025</p>
                </div>
                <div className='flex items-center gap-[8px]'>
                    <button
                        type='button'
                        className="p-1.5 text-green-500 hover:text-green-600 transition duration-150 rounded-[8px] bg-[#D4FFE9] hover:bg-green-50 cursor-pointer"
                        title="Edit Record"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                    <button
                        type='button'
                        className="p-1.5 text-red-500 hover:text-red-600 transition duration-150 rounded-[8px] bg-[#FFEBEB] hover:bg-red-50 cursor-pointer"
                        title="Delete Record"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
            {/* End Stat date and button */}

            {/* Time and date */}
            <div className='flex items-center justify-between max-w-[271.5px] max-h-[28px] w-full
            ' >
                <p className='max-w-[82.5px]  w-full bg-[#EEF6FF] px-[6px] py-[4px] rounded-[50px] text-[14px] leading-[19.6px] text-[#144B8A]'>Tue : 11:00</p>
                <p className='max-w-[82.5px]  w-full bg-[#EEF6FF] px-[6px] py-[4px] rounded-[50px] text-[14px] leading-[19.6px] text-[#144B8A]'>Tue : 11:00</p>
                <p className='max-w-[82.5px]  w-full bg-[#EEF6FF] px-[6px] py-[4px] rounded-[50px] text-[14px] leading-[19.6px] text-[#144B8A]'>Sat : 11:00</p>
            </div>
            {/* End Time and date*/}

            <div className='flex flex-col max-h-[306px] h-full gap-[4px]'>
                <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Class Number : 23-002</p>
                <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Class Type : K-talk Live G-6</p>
                <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Tutor: Kim Hwan-hee</p>
                <p className='font-[600] font-semibold text-[20px] text-[#081E37] leading-[30px]'>Level: ILK Volume 1, Lesson <br />6, Page 1</p>

                <div className='flex gap-[8px]'>
                    <img src={UserPicture} alt="" className='w-[24px] h-[24px]' />
                    <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Abdullah Al Noman</p>
                </div>
                <div className='flex gap-[8px]'>
                    <img src={UserPicture} alt="" className='w-[24px] h-[24px]' />
                    <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Shamim Hossain</p>
                </div>
                <div className='flex gap-[8px]'>
                    <img src={UserPicture} alt="" className='w-[24px] h-[24px]' />
                    <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Meherab Hossain</p>
                </div>
                <div className='flex gap-[8px]'>
                    <img src={UserPicture} alt="" className='w-[24px] h-[24px]' />
                    <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Foysal Alam</p>
                </div>
                <div className='flex gap-[8px]'>
                    <img src={UserPicture} alt="" className='w-[24px] h-[24px]' />
                    <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Rifat Hossain</p>
                </div>
                <div className='flex gap-[8px]'>
                    <img src={UserPicture} alt="" className='w-[24px] h-[24px]' />
                    <p className='font-[400] text-[16px] leading-[22px] text-[#535862]'>Saiful Islam</p>
                </div>
            </div>

            {/* Progress Bar start */}

            <div className="flex items-center gap-[10px] mt-2">

                {/* Progress Bar */}
                <div className="relative w-[237px] h-[10px] bg-[#DFDFDF] rounded-[50px] overflow-hidden">
                    <div
                        style={{ width: "66.67%" }}
                        className="h-full bg-[#144B8A] rounded-[50px]"
                    ></div>
                </div>

                {/* Progress text */}
                <span className="text-[16px] font-[500] text-[#081E37] leading-[24px]">
                    4/6
                </span>

            </div>

            {/* Button Start */}

            <button type='button' className='rounded-[50px] bg-[#F5F7FB] text-[#144B8A] border-[1px] border-solid border-[#144B8A] px-[24px] py-[12px]'>
                View Details
            </button>
            {/* Button End */}


            {/* Progress Bar end */}

        </div>
    )
}
export default ClassManagementCard