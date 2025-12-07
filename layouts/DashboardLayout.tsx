import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components";

export default function DashboardLayout() {
  return (
    <div className="bg-[#FFFBF2] lg:p-6">
      <div className="min-h-[calc(100vh-3rem)]">
        <div className="flex">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex flex-col flex-1">
            {/* Page Content */}
            <main className="flex-1">
              <div className="px-10 pb-6">
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
