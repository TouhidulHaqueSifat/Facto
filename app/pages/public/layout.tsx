import { Outlet } from "react-router";
import Header from "~/components/layout/header";
import SideBar from "~/components/layout/sidebar";
import StudentTable from "~/components/layout/studentTable";
import StudentManagement from "~/pages/public/studentManagement";
import { ClassManagementCard } from "~/components/atoms/ClassManagementCard";





export default function BaseLayout() {
  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <SideBar />
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
