import React, { use } from 'react'
import Header from "~/components/layout/header";
import SideBar from "~/components/layout/sidebar";
import { Search, ChevronDown, Eye, Edit, Trash2, Plus } from 'lucide-react';
import { Link, useNavigate } from "react-router";

interface Student {
  id: number;
  joinDate: string;
  fullName: string;
  email: string;
  phone: string;
  nationality: string;
  subscribed: 'Yes' | 'No';
  status: 'Active' | 'Inactive';
}


const mockStudents: Student[] = [
  { id: 1, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 2, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 3, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'No', status: 'Active' },
  { id: 4, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 5, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'No', status: 'Inactive' },
  { id: 6, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 7, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 8, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 9, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 10, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 11, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 12, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 13, joinDate: '2025-01-03', fullName: 'Md Forhad Alam', email: 'forhad@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
  { id: 14, joinDate: '2025-01-03', fullName: 'Kazi Md. Touhidul Haque Sifat', email: 'touhidul@potentialai.com', phone: '+8201815790063', nationality: 'S. Korea', subscribed: 'Yes', status: 'Active' },
];




const SubscribedBadge: React.FC<{ status: Student['subscribed'] }> = ({ status }) => {
  const isSubscribed = status === 'Yes';
  const colorClasses = isSubscribed
    ? 'bg-green-100 text-green-700'
    : 'bg-red-100 text-red-700';

  return (
    <div className={`py-1 px-3 text-xs font-medium rounded-full inline-flex justify-center items-center ${colorClasses}`}>
      {status}
    </div>
  );
};

const StatusBadge: React.FC<{ status: Student['status'] }> = ({ status }) => {
  const isActive = status === 'Active';
  const colorClasses = isActive
    ? 'bg-green-100 text-green-700'
    : 'bg-red-100 text-red-700';

  return (
    <div className={`py-1 px-3 text-xs font-medium rounded-full inline-flex justify-center items-center ${colorClasses}`}>
      {status}
    </div>
  );
};

const ActionButtons: React.FC<{ student: Student }> = ({ student }) => {
  // Handlers are kept as empty functions for visual design
  const navigate = useNavigate();
  

  return (
    <div className="flex space-x-2">
      
        <button
          onClick={() => navigate(`/student-details`, { state: { student } })}
          className="p-1.5 text-gray-500 hover:text-blue-600 transition duration-150 rounded-[8px] bg-[#E9EAEB] hover:bg-blue-50"
          title="View Details"
        >
          <Eye className="w-4 h-4" />
        </button>
      

      <button
        onClick={() => navigate(`/student-details`, { state: { student } })}
        className="p-1.5 text-green-500 hover:text-green-600 transition duration-150 rounded-[8px] bg-[#D4FFE9] hover:bg-green-50"
        title="Edit Record"
      >
        <Edit className="w-4 h-4" />
      </button>
      <button
        onClick={() =>  navigate(`/student-details`, { state: { student } })}
        className="p-1.5 text-red-500 hover:text-red-600 transition duration-150 rounded-[8px] bg-[#FFEBEB] hover:bg-red-50"
        title="Delete Record"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};



const studentManagement: React.FC = () => {
  const studentList = mockStudents || [];
  console.log('Students received:', studentList.length, studentList);
  return (

    <div>
      
      <div className=' lg:max-w-[1390px] lg:ml-[338px] mt-[108px] mr-[24px]'>
        <div className='max-w-[261px] max-h-[36px]'>
          <p className='font-[600] text-[26px] leading-[36px]'>Student Management</p>
        </div>
        <div className='max-w-[1366px] max-h-[922px] rounded-[16px] mt-[26px] bg-white border-2  overflow-hidden w-full max-h-[calc(100vh-220px)] overflow-y-auto gap-2'>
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
            <Link to={"/student-information"}>
              <button

                className="flex items-center justify-center max-w-[147px] max-h-[48px] rounded-[50px] px-[15px] py-[12px] gap-[4px] bg-[#144B8A] text-[white] shadow-md hover:bg-blue-700 transition duration-150 w-full md:w-auto cursor-pointer"
              >
                <Plus className="w-5 h-5" />
                <span className='max-w-[93px] max-h-[24px] font-[600] text-[16px] leading-[24px]'>Add Student</span>
              </button>

            </Link>

          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-100 mt-[24px] px-[24px]">
            <table className="min-w-full divide-y table-auto">
              <thead className="bg-transparent px-6">
                {/* We'll apply bg to each th so rounded corners on first/last th show */}
                <tr>
                  <th className="bg-[#F3F6F8] px-6 py-3 text-left text-sm font-semibold text-slate-700 rounded-tl-lg">Join Date</th>
                  <th className="bg-[#F3F6F8]  py-3 text-left text-sm font-semibold text-slate-700">Full Name</th>
                  <th className="bg-[#F3F6F8] px-6 py-3 text-left text-sm font-semibold text-slate-700 hidden sm:table-cell">Email</th>
                  <th className="bg-[#F3F6F8] px-6 py-3 text-left text-sm font-semibold text-slate-700 hidden md:table-cell">Phone</th>
                  <th className="bg-[#F3F6F8] px-6 py-3 text-left text-sm font-semibold text-slate-700 hidden lg:table-cell">Nationality</th>
                  <th className="bg-[#F3F6F8]  py-3 text-center text-sm font-semibold text-slate-700">Subscribed</th>
                  <th className="bg-[#F3F6F8]  py-3 text-center text-sm font-semibold text-slate-700">Status</th>
                  <th className="bg-[#F3F6F8] py-3 text-center text-sm font-semibold text-slate-700 rounded-tr-lg">Action</th>
                </tr>
              </thead>

              <tbody>
                {/* Rows are rendered using the provided student data */}
                {studentList.map((student) => (
                  <tr key={student.id} className="bg-white border-b hover:bg-gray-50 transition duration-100">
                    <td className="px-6 py-3 font-medium text-gray-900 whitespace-nowrap text-[#535862] text-[16px] leading-[24px]">{student.joinDate}</td>
                    <td className=" text-[#535862]">{student.fullName}</td>
                    <td className="px-6 py-3 hidden sm:table-cell text-[#535862] ">{student.email}</td>
                    <td className="px-6 py-3 hidden md:table-cell text-[#535862]">{student.phone}</td>
                    <td className="px-6 py-3 hidden lg:table-cell text-[#535862]">{student.nationality}</td>
                    <td className="px-6 py-3 text-center">
                      <SubscribedBadge status={student.subscribed} />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <StatusBadge status={student.status} />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <ActionButtons student={student} />
                    </td>
                  </tr>
                ))}
                {studentList.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-gray-500">
                      No student records found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  )
}

export default studentManagement