{/*import React from 'react';
import { Link } from "react-router";
import { TalkLiveLogo } from "~/utils/images/logo.image";
import { DashBoardIcon, MySchedulIcon, StudentManagement, TutorManagemet, ClassManagement, TextBookManagement, PaymentManagement, ForumManagement, SubscriptionManagement, Promotion, Setting} from '~/utils/images/icon.image';

const navLink = 'flex max-w-[274px] max-h-[56px] items-center justify-arround gap-[8px] py-[16px] px-[12px] hover:bg-[#D7E9FF] rounded-[16px] ease-in';
const SideBar: React.FC = () => {
    return (
        <div>
            <aside className='max-w-[314px]  bg-white rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] top-0 absolute'>
                {/* Add content, padding, or a fixed height */}
{/*<div className='pt-[44px] pl-[20px]' >
                    <img src={TalkLiveLogo} alt="Logo" className='max-w-[173px]' />
                </div>
                <div className ='flex flex-col mt-[48px] px-[20px] gap-[8px]'>
                    <div className={navLink}>
                        <img src={DashBoardIcon} alt="" />
                        <Link to={"/dashboard"} className='font-[500] text-[#717680] leading-[24px]'>
                            DashBoard
                        </Link>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={MySchedulIcon} alt="" />
                            <Link to={'/my-schedule'} className='font-[500] text-[#717680] leading-[24px]'>
                                My Schedule
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={StudentManagement} alt="" />
                            <Link to={'/student-management'} className='font-[500] text-[#717680] leading-[24px]'>
                                Student Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={TutorManagemet} alt="" />
                            <Link to={'/tutor-management'} className='font-[500] text-[#717680] leading-[24px]'>
                                Tutor Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={ClassManagement} alt="" />
                            <Link to={'/class-management'} className='font-[500] text-[#717680] leading-[24px]'>
                                Class Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={TextBookManagement} alt="" />
                            <Link to={'/text-book-management'} className='font-[500] text-[#717680] leading-[24px]'>
                                Text Book Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={PaymentManagement} alt="" />
                            <Link to={'/payment'} className='font-[500] text-[#717680] leading-[24px]'>
                                Payment Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={ForumManagement} alt="" />
                            <Link to={'/forum'} className='font-[500] text-[#717680] leading-[24px]'>
                                Forum Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={SubscriptionManagement} alt="" />
                            <Link to={'/subscription'} className='font-[500] text-[#717680] leading-[24px]'>
                                Subscription Management
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={Promotion} alt="" />
                            <Link to={'/promotion'} className='font-[500] text-[#717680] leading-[24px]'>
                                Promotion
                            </Link>
                        </div>
                    </div>
                    <div>
                        <div className={navLink}>
                            <img src={Setting} alt="" />
                            <Link to={'/setting'} className='font-[500] text-[#717680] leading-[24px]'>
                                Site Setting
                            </Link>
                        </div>
                    </div>
                </div>

            </aside>
        </div>
    );
}

export default SideBar;*/}


import React, { useState } from 'react';
import { Link, NavLink } from "react-router";
// Assuming you are using an icon for the toggle button, e.g., a "Menu" icon. 
// I'll create a simple one below, but you can use an imported icon.
import { TalkLiveLogo } from "~/utils/images/logo.image";
import { DashBoardIcon, MySchedulIcon, StudentManagement, TutorManagemet, ClassManagement, TextBookManagement, PaymentManagement, ForumManagement, SubscriptionManagement, Promotion, Setting} from '~/utils/images/icon.image';

// Helper function to render the Link item
const NavItem: React.FC<{ to: string, icon: string, label: string }> = ({ to, icon, label }) => {
    
    
    // Note: max-w-[274px] and max-h-[56px] are removed from the main div for flexibility
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center gap-2 py-4 px-3 rounded-xl transition-colors duration-200 
                ${isActive 
                    ? 'bg-[#D7E9FF] text-[#144B8A] font-semibold' 
                    : 'text-gray-700 hover:bg-[#D7E9FF] font-medium'
                }`
            }
        >
            <img src={icon} alt={`${label} Icon`} className="w-6 h-6" />
            <span className="leading-6">{label}</span>
        </NavLink>
    );
};

// Simple Menu/Close Icon component (Replace with your actual icon if needed)
const MenuToggleIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <div className='w-6 h-6 flex flex-col justify-around'>
        <span className={`block w-6 h-0.5 bg-gray-600 transition duration-300 ease-in-out ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-gray-600 transition duration-300 ease-in-out ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
        <span className={`block w-6 h-0.5 bg-gray-600 transition duration-300 ease-in-out ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
    </div>
);


const SideBar: React.FC = () => {
    // State to manage the sidebar visibility on mobile (small screens)
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    // Tailwind classes for responsiveness:
    // 1. lg:fixed lg:block: Make it permanently visible on large screens (desktop).
    // 2. fixed: Keeps it fixed in the viewport on all screens.
    // 3. transition-transform: Allows the slide-in/slide-out animation.
    // 4. -translate-x-full: Hides it off-screen to the left on small screens.
    // 5. lg:translate-x-0: Forces it open on large screens.
    // 6. ${isOpen ? 'translate-x-0' : ''}: Opens it when toggled on mobile.

    const sidebarClasses = `
        overflow-hidden overflow-y-auto fixed top-0 left-0 h-screen w-80 max-w-[314px] bg-white z-50
        rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] shadow-lg
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:absolute
    `;

    return (
        <div>
            {/* 1. Mobile Menu/Toggle Button (Visible only on small screens) */}
            <button 
                onClick={toggleSidebar} 
                className='fixed top-4 left-4 p-2 z-[60] lg:hidden bg-gray-100 rounded-lg shadow-md'
            >
                <MenuToggleIcon isOpen={isOpen} />
            </button>
            
            {/* 2. Overlay (Clicking outside closes the sidebar on mobile) */}
            {isOpen && (
                <div 
                    className='fixed inset-0  bg-opacity-50 z-40 lg:hidden'
                    onClick={toggleSidebar}
                ></div>
            )}

            {/* 3. Sidebar Container */}
            <aside className={sidebarClasses}>
                <div className='py-8 px-5'>
                    {/* Logo Section */}
                    <div className='pb-8 pl-1'>
                        <img src={TalkLiveLogo} alt="Logo" className='max-w-[173px]' />
                    </div>

                    {/* Navigation Links */}
                    <nav className='flex flex-col gap-2'>
                        <NavItem to="/dashboard" icon={DashBoardIcon} label="DashBoard" />
                        <NavItem to="/my-schedule" icon={MySchedulIcon} label="My Schedule" />
                        <NavItem to="/student-management" icon={StudentManagement} label="Student Management" />
                        <NavItem to="/tutor-management" icon={TutorManagemet} label="Tutor Management" />
                        <NavItem to="/class-management" icon={ClassManagement} label="Class Management" />
                        <NavItem to="/text-book-management" icon={TextBookManagement} label="Text Book Management" />
                        <NavItem to="/payment" icon={PaymentManagement} label="Payment Management" />
                        <NavItem to="/forum" icon={ForumManagement} label="Forum Management" />
                        <NavItem to="/subscription" icon={SubscriptionManagement} label="Subscription Management" />
                        <NavItem to="/promotion" icon={Promotion} label="Promotion" />
                        <NavItem to="/setting" icon={Setting} label="Site Setting" />
                    </nav>
                </div>
            </aside>
            
            {/* 4. A dummy div to reserve space on large screens so content doesn't jump */}
            <div className='hidden lg:block w-80 max-w-[314px] h-screen absolute'></div>
        </div>
    );
}

export default SideBar;