"use client";
import React, { useState } from "react";
import { MdSettings } from "react-icons/md";
import { AiOutlineLogout, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import Image from "next/image";
import Man from "../../../../public/man.png";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";
import toast from "react-hot-toast";

const Header = ({ collapsed, onClick }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Toggle dropdown
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const router = useRouter();
  const handleLogout = () => {
    try {
      // Clear user data from localStorage
      localStorage.removeItem("userData");
      localStorage.removeItem("token"); // Clear any stored token in localStorage

      // Clear user data and auth token from cookies
      deleteCookie("userData");
      deleteCookie("authToken");

      // Redirect to login page
      router.push("/");
      window.location.reload();
      window.location.href = "/";

      // Provide optional success feedback
      console.log("User logged out successfully.");
      toast.success("Logged Out Successfully");

      // Optional: Show a success message to the user
      //alert("You have been logged out.");
    } catch (error) {
      console.error("Error while logging out:", error);
      toast.error("Error while logging out");

      // Optional: Show an error message to the user
      alert("An error occurred while logging out. Please try again.");
    }
  };

  return (
    <div className="bg-gray-800 text-white p-3 shadow-md flex justify-between items-center">
      {/* Left side: Title or Logo */}
      <div className="flex items-center space-x-4">
        {collapsed ? (
          <AiOutlineClose
            className="text-3xl cursor-pointer"
            onClick={onClick} // Use the onClick passed as prop to toggle sidebar
          />
        ) : (
          <AiOutlineMenu
            className="text-3xl cursor-pointer"
            onClick={onClick} // Use the onClick passed as prop to toggle sidebar
          />
        )}
        <div className="text-xl font-semibold">
          {process.env.NEXT_PUBLIC_ADMIN_NAME}
        </div>
      </div>

      {/* Right side: Notifications, User Info */}
      <div className="flex items-center space-x-6">
        {/* User Icon */}
        <div className="relative">
          <div onClick={toggleDropdown} className="cursor-pointer">
            <Image
              src={Man} // Replace with actual image path
              alt="User Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
          </div>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-200">
              <div
                className="p-2 text-gray-700 cursor-pointer hover:bg-gray-100 hover:rounded-lg flex items-center space-x-2"
                onClick={() => {
                  router.push("/settings");
                }}
              >
                <MdSettings />
                <span>Settings</span>
              </div>
              <div
                className="p-2 text-gray-700 cursor-pointer hover:bg-gray-100 hover:rounded-lg flex items-center space-x-2"
                onClick={handleLogout}
              >
                <AiOutlineLogout />
                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
