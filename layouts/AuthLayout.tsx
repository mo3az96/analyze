import { Outlet } from "react-router-dom";
import { bgAuth, logo } from "@/assets/images/index";

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-natural">
      <div className="flex items-center justify-center bg-white px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
          <div className="bg-info-8 rounded-[16px] p-6 sm:p-10 md:p-14 lg:p-16 xl:p-20 w-full">
            <Outlet />
          </div>
        </div>
      </div>
      <div
        className="hidden lg:grid relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgAuth})`,
        }}
      >
        <div className="flex items-center justify-center">
          <img src={logo} alt="Logo" />
        </div>
      </div>
    </div>
  );
}
