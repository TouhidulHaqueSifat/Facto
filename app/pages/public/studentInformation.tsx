import React from 'react'
import UserPicture from "~/assets/brand/placeholder/user-placeholder.jpg";
import Icon from "~/assets/icon/Icon.png";
import { CalendarRange, ChevronDown } from 'lucide-react';
import StudentInformationComp from '~/components/atoms/studentInformationComp';
const studentInformation = () => {
    return (
        <div className='max-w-[1390px] px-4 lg:ml-[338px] lg:px-6 pt-28 pb-8'>
            <div className='max-w-[261px] max-h[36px]'>
                <p className='font-[600] font-semibold text-[26px] leading-[36px]'>Student Management</p>
            </div>

            <StudentInformationComp />
            
        </div>
    )
}

export default studentInformation