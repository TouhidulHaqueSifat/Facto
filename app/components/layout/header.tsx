/*import { useState } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/utils";
import { CasaLogo } from "~/utils/images/logo.image";

const Header: React.FC = () => {
  const [isToggle, setIsToggle] = useState(false);

  const navLinkStyle =
    "font-roboto text-heading text-[16px] sm:text-[18px] xl:text-[17px] 2xl:text-[18px] px-[3px] leading-[30px] font-normal";

  const buttonToggle = () => {
    setIsToggle(!isToggle);
  };

  return (
    <header className="py-[14px] sm:py-[20px]">
      <div className="container container-pad">
        <div className="flex items-center justify-between gap-[18px] xl:gap-[24px]">
          <div
            aria-label="left"
            className="flex items-center justify-start gap-[13px] sm:gap-[16px]"
          >
            <Link
              to={"#"}
              className="max-w-[100px] sm:max-w-[128px] xl:max-w-[140px] 2xl:max-w-[151px] w-full"
            >
              <img
                src={CasaLogo}
                className="max-w-[100px] sm:max-w-[128px] xl:max-w-[140px] 2xl:max-w-[151px] w-full"
                alt="logo"
              />
            </Link>
          </div>

          <div
            className={cn(
              "bg-white z-50 transition-all xl:transition-none duration-150 xl:duration-[0] w-[320px] sm:w-[340px] xl:w-auto xl:bg-transparent xl:flex fixed top-0 h-[100vh] xl:h-auto  xl:relative",
              isToggle ? "left-0 xl:left-0" : "-left-full xl:left-0"
            )}
            aria-label="center"
          >
            <div className="flex items-center justify-between gap-[24px] p-[13px] sm:p-[16px] xl:hidden">
              <Link to={"#"} className="max-w-[112px] sm:max-w-[130px] w-full">
                <img
                  src={CasaLogo}
                  className="max-w-[112px] sm:max-w-[130px] w-full"
                  alt="logo"
                />
              </Link>

              <button
                type="button"
                className="underline font-roboto text-heading text-[15px] sm:text-[16px]"
                onClick={buttonToggle}
              >
                Close
              </button>
            </div>

            <div
              className={cn(
                "p-[13px] sm:p-[16px] h-[calc(91vh-28px)] sm:h-[calc(87vh)] xl:h-auto xl:p-0 flex flex-col xl:flex-row items-start xl:items-center justify-start xl:justify-center gap-[22px] sm:gap-[28px] xl:gap-[40px] 2xl:gap-[48px] overflow-auto"
              )}
            >
              <Link to={"/about"} className={cn(navLinkStyle)}>
                Services
              </Link>
              <Link to={"#"} className={cn(navLinkStyle)}>
                How it works
              </Link>
              <Link to={"#"} className={cn(navLinkStyle)}>
                Why is different
              </Link>
              <Link to={"#"} className={cn(navLinkStyle)}>
                Reviews
              </Link>
              <Link to={"#"} className={cn(navLinkStyle)}>
                Pricing
              </Link>
              <Link to={"#"} className={cn(navLinkStyle)}>
                Contact
              </Link>
            </div>

            <div className="block p-[16px] xl:hidden">
              <button
                type="button"
                className="block xl:hidden text-[14px] sm:text-[16px] xl:text-[18px] leading-[22px] sm:leading-[26px] text-white font-manrope py-[8px] sm:py-[12px] px-[20px] sm:px-[26px] xl:py-[14px] xl:px-[34px] rounded-[999px] w-full bg-[#141414] font-semibold"
              >
                Sign Up
              </button>
            </div>
          </div>

          <div
            className={cn(
              "block xl:hidden opacity-0 invisible transition-all duration-300 ease-linear fixed top-0 left-0 w-full h-screen z-40 bg-[#98969665]",
              isToggle && "opacity-100 visible xl:opacity-0 xl:invisible"
            )}
            role="overlay"
            onClick={buttonToggle}
          ></div>

          <div
            aria-label="right"
            className="max-w-[148px] sm:max-w-[181px] xl:max-w-[323px] w-full flex items-center justify-end gap-[12px] sm:gap-[14px] xl:gap-[20px] 2xl:gap-[24px]"
          >
            <button
              type="button"
              className="text-[14px] sm:text-[16px] xl:text-[18px] 2xl:text-[20px] leading-[22px] sm:leading-[26px] text-primary font-manrope py-[7px] sm:py-[12px] px-[20px] sm:px-[26px] xl:py-[14px] xl:px-[34px] 2xl:py-[16px] 2xl:px-[40px] rounded-[999px] max-w-[100px] sm:max-w-[135px] xl:max-w-[145px] w-full block bg-[#DFEDE3] font-semibold"
            >
              Sign In
            </button>

            <button
              type="button"
              className="hidden xl:block text-[16px] xl:text-[18px] 2xl:text-[20px] leading-[26px] text-white font-manrope py-[12px] px-[26px] xl:py-[14px] xl:px-[34px] 2xl:py-[16px] 2xl:px-[40px] rounded-[999px] max-w-[144px] xl:max-w-[154px] w-full block bg-[#141414] font-semibold"
            >
              Sign Up
            </button>

            <button
              className="flex items-center justify-center xl:hidden h-[36px] min-w-[36px] max-w-[36px] sm:h-[50px] sm:min-w-[50px] sm:max-w-[50px] rounded-full bg-[#141414]"
              type="button"
              onClick={buttonToggle}
            >
              <div className="min-w-[19px] max-w-[19px] h-[14px] sm:min-w-[24px] sm:max-w-[24px] sm:h-[17px] md:min-w-[26px] md:max-w-[26px] md:h-[18px] justify-between flex flex-col gap-[3px] cursor-pointer">
                <span className="bg-white w-full h-[2px] rounded-[10px]"></span>
                <span className="bg-white w-full h-[2px] rounded-[10px]"></span>
                <span className="bg-white w-full h-[2px] rounded-[10px]"></span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;*/

import React from 'react'
import {Notification} from "~/utils/images/icon.image";
import UserPicture from "~/assets/brand/placeholder/user-placeholder.jpg";
import {Reactangle} from "~/utils/images/icon.image";

{/*export const Header = () => {
  return (
    <div className='fixed top-0 left-0 right-0 mx-auto max-h-[82px] rounded-b-[16px] max-w-[1390px] 2xl:ml-[338px] bg-white flex justify-end'>
      <div className='flex items-center  max-w-[279px] items-center justify-center pt-[18px] pb-[21px] pr-[24px] gap-[32px]'>
        <img src={Notification} alt="" className='max-w-[41px] bg-[#EAECF0] p-[11px] rounded-[27.33px] border border-[0.85px]'/>
        <div className='flex items-center justify-center gap-[8px] max-w-[187px]'>
          <img src={UserPicture} alt="" className='max-w-[40px] max-h-[40px]'/>
          <div className='max-w-[135px] gap-[1px]'>
            <button type='button' className='cursor-pointer'>
              <p className='font-[600] bold-semibold text-[14px] leading-[22px]'>User Name</p>
            </button>
            <p className='font-[400] text-[12px] leading-[20px]'>user@.com</p>
          </div>
         
        </div>
         <button type='button' className='cursor-pointer'>
          <img src={Reactangle} alt="" />
         </button>
      </div>
    </div>
  )
}

export default Header;*/}

export const Header = () => {
  return (
    // 1. Main container: Remove fixed max-width and use padding. 
    //    Add 'lg:ml-[338px]' to simulate a large sidebar being present on wider screens.
    //    Use 'p-4' for general padding and 'lg:p-0' to revert for the desktop alignment.
    //    The overall height remains relatively fixed by the content's padding.
    <div className='fixed top-0 left-0 right-0 mx-auto rounded-b-[16px] w-full bg-white flex justify-end lg:ml-[338px] lg:max-w-[calc(100%-338px)] z-10 shadow-md'>
      
      {/* Content wrapper: Controls the alignment and padding of the elements */}
      <div className='flex items-center w-full justify-between sm:justify-end px-4 py-3 sm:py-[18px] sm:pb-[21px] sm:pr-[24px]'>

        {/* This is a simple placeholder for a potential mobile logo/title */}
        <h1 className='text-lg font-bold sm:hidden'></h1> 

        {/* The right-side elements container */}
        <div className='flex items-center gap-4 sm:gap-[32px]'>
          
          {/* Notification Icon */}
          <img 
            src={Notification} 
            alt="Notifications" 
            className='w-10 h-10 bg-[#EAECF0] p-[11px] rounded-full border border-[0.85px] cursor-pointer'
          />
          
          {/* User Info (Hidden on small screens for cleaner mobile header) */}
          <div className='hidden sm:flex items-center justify-center gap-[8px]'>
            <img src={UserPicture} alt="User Picture" className='w-10 h-10 rounded-full'/>
            <div className='flex flex-col gap-[1px]'>
              <button type='button' className='cursor-pointer text-left'>
                <p className='font-semibold text-sm leading-tight'>User Name</p>
              </button>
              <p className='text-xs leading-snug text-gray-500'>user@.com</p>
            </div>
          </div>
          
          {/* Dropdown/Menu Icon */}
          <button type='button' className='cursor-pointer p-1'>
            <img src={Reactangle} alt="Menu" className='w-2.5 h-2.5'/> {/* Adjust size if necessary */}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header;

