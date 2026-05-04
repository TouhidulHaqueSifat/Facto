import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, Eye, Edit, Trash2, Plus } from 'lucide-react';

// --- INTERFACES & MOCK DATA (Consolidated) ---

/** Defines the structure for a single student record. */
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
  { id: 2, joinDate: '2025-01-03', fullName: 'Jane Doe', email: 'jane.doe@example.com', phone: '+15551234567', nationality: 'USA', subscribed: 'Yes', status: 'Active' },
  { id: 3, joinDate: '2025-01-03', fullName: 'Kenji Tanaka', email: 'kenji.t@corp.jp', phone: '+81908887776', nationality: 'Japan', subscribed: 'No', status: 'Active' },
  { id: 4, joinDate: '2025-01-03', fullName: 'Aisha Khan', email: 'aisha.k@asia.com', phone: '+923001112233', nationality: 'Pakistan', subscribed: 'Yes', status: 'Active' },
  { id: 5, joinDate: '2025-01-03', fullName: 'Luisa Costa', email: 'luisa.c@brazil.br', phone: '+552199988877', nationality: 'Brazil', subscribed: 'No', status: 'Inactive' },
  { id: 6, joinDate: '2025-01-03', fullName: 'Sasha Ivanov', email: 'sasha.i@europe.ru', phone: '+79034561234', nationality: 'Russia', subscribed: 'Yes', status: 'Active' },
  { id: 7, joinDate: '2025-01-03', fullName: 'Chen Wei', email: 'chen.w@china.cn', phone: '+861055556666', nationality: 'China', subscribed: 'Yes', status: 'Active' },
];

// --- REUSABLE BADGES & BUTTONS (Helper Components) ---

/** Renders the Yes/No badge for the 'Subscribed' column. */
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

/** Renders the Active/Inactive badge for the 'Status' column. */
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

/** Renders the action buttons (View, Edit, Delete). */
const ActionButtons: React.FC<{ studentId: number }> = ({ studentId }) => {
  // Handlers are kept as empty functions for visual design
  const handleClick = (action: string) => {
    console.log(`${action} action triggered for student ID: ${studentId}`);
  };

  return (
    <div className="flex space-x-2">
      <button 
        onClick={() => handleClick('View')} 
        className="p-1.5 text-gray-500 hover:text-blue-600 transition duration-150 rounded-full bg-gray-50 hover:bg-blue-50"
        title="View Details"
      >
        <Eye className="w-4 h-4" />
      </button>
      <button 
        onClick={() => handleClick('Edit')} 
        className="p-1.5 text-gray-500 hover:text-green-600 transition duration-150 rounded-full bg-gray-50 hover:bg-green-50"
        title="Edit Record"
      >
        <Edit className="w-4 h-4" />
      </button>
      <button 
        onClick={() => handleClick('Delete')} 
        className="p-1.5 text-gray-500 hover:text-red-600 transition duration-150 rounded-full bg-gray-50 hover:bg-red-50"
        title="Delete Record"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};


// --- DATA TABLE COMPONENT (Presentation) ---

interface DataTableProps {
  students: Student[];
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddStudent: () => void;
}

const TableHeader: React.FC = () => (
  <thead className="">
    <tr>
      <th scope="col" className="px-6 py-3 font-semibold text-left">Join Date</th>
      <th scope="col" className="px-6 py-3 font-semibold text-left">Full Name</th>
      <th scope="col" className="px-6 py-3 font-semibold text-left hidden sm:table-cell">Email</th>
      <th scope="col" className="px-6 py-3 font-semibold text-left hidden md:table-cell">Phone</th>
      <th scope="col" className="px-6 py-3 font-semibold text-left hidden lg:table-cell">Nationality</th>
      <th scope="col" className="px-6 py-3 font-semibold text-center">Subscribed</th>
      <th scope="col" className="px-6 py-3 font-semibold text-center">Status</th>
      <th scope="col" className="px-6 py-3 font-semibold text-center">Action</th>
    </tr>
  </thead>
);

const DataTable: React.FC<DataTableProps> = ({ students, searchTerm, onSearchChange, onAddStudent }) => {
  
  // Safety check: Use an empty array if students is null or undefined
  const studentList = students || [];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
      
      {/* FILTER BAR & ACTION BUTTON ROW */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-3 md:space-y-0">
        
        {/* Filters Group */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
          
          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search Course" 
              className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm transition"
              value={searchTerm}
              onChange={onSearchChange}
            />
          </div>
          
          {/* Static Dropdown Designs for visual completeness */}
          <div className="relative hidden sm:block">
            <input type="text" placeholder="Date range" readOnly className="w-full sm:w-36 py-2 pl-4 pr-8 border border-gray-300 rounded-lg bg-white cursor-pointer text-sm text-gray-500"/>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative hidden sm:block">
            <input type="text" placeholder="Sort by" readOnly className="w-full sm:w-36 py-2 pl-4 pr-8 border border-gray-300 rounded-lg bg-white cursor-pointer text-sm text-gray-500"/>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        
        {/* Action Button */}
        <button 
          onClick={onAddStudent} 
          className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-150 w-full md:w-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Add Student</span>
        </button>
      </div>
      
      {/* DATA TABLE (Responsive container and table structure) */}
      <div className="overflow-x-auto relative shadow-md rounded-xl border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500 ">
          
          <TableHeader />

          <tbody>
            {/* Rows are rendered using the provided student data */}
            {studentList.map((student) => (
              <tr key={student.id} className="bg-white border-b hover:bg-gray-50 transition duration-100">
                <td className="px-6 py-3 font-medium text-gray-900 whitespace-nowrap">{student.joinDate}</td>
                <td className="">{student.fullName}</td>
                <td className="px-6 py-3 hidden sm:table-cell">{student.email}</td>
                <td className="px-6 py-3 hidden md:table-cell">{student.phone}</td>
                <td className="px-6 py-3 hidden lg:table-cell">{student.nationality}</td>
                <td className="px-6 py-3 text-center">
                  <SubscribedBadge status={student.subscribed} />
                </td>
                <td className="px-6 py-3 text-center">
                  <StatusBadge status={student.status} />
                </td>
                <td className="px-6 py-3 text-center">
                  <ActionButtons studentId={student.id} />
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
  );
};


// --- MAIN APP COMPONENT (Container/Logic) ---

const StudentTable: React.FC = () => {
  // State management for filtering lives in the Container
  const [searchTerm, setSearchTerm] = useState('');

  // Define logic handlers here
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  
  const handleAddStudent = () => {
    // In a real application, this would open a modal or navigate to a new form
    console.log("Add student button clicked: Ready to open form.");
  };

  // Filtering logic 
  const filteredStudents = useMemo(() => {
    if (!searchTerm) return mockStudents;
    
    const lowerCaseSearch = searchTerm.toLowerCase();
    
    return mockStudents.filter(student => 
      student.fullName.toLowerCase().includes(lowerCaseSearch) ||
      student.email.toLowerCase().includes(lowerCaseSearch) ||
      student.phone.toLowerCase().includes(lowerCaseSearch)
    );
  }, [searchTerm]);


  return (
    <div className="max-w-[1390px] ml-auto flex justify-end  sm:p-6 font-sans mt-">
      
      {/* PAGE HEADER */}
      <h1 className="max-w-[261px]max-h-[36px] font-[600] bold bold-semibold text-[26px] leading-[36px] text-[#081E37]">
        Student Management
      </h1>
      
      {/* CORE PRESENTATIONAL COMPONENT */}
      <DataTable 
        students={filteredStudents} 
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onAddStudent={handleAddStudent}
      />
      
      {/*<p className="text-sm text-gray-500 mt-6 text-center">
        Displaying {filteredStudents.length} of {mockStudents.length} total records.
      </p>*/}
    </div>
  );
};

export default StudentTable;