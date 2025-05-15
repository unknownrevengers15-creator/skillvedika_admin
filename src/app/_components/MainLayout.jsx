"use client";
import React, { useState } from "react";
import Sidebar from "../_components/leftNav";
import Header from "../_components/Header";

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed); // Toggle the sidebar collapsed state
  };

  return (
    <div className="dashboard_wrapper flex min-h-screen">
      {/* Sidebar - Fixed on the left */}
      <div
        className={`w-64 bg-gray-800 fixed top-0 left-0 h-full z-20 transition-all duration-300 ${
          collapsed ? "-translate-x-full" : ""
        }`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 mt-16 overflow-auto bg-gray-100 transition-all duration-300 ${
          collapsed ? "ml-0" : "ml-64"
        }`}
      >
        {/* Header - Fixed at the top */}
        <div
          className={`fixed top-0 ${
            collapsed ? "left-0" : "left-64"
          } right-0 bg-white z-30 shadow-md transition-all duration-300`}
        >
          <Header onClick={toggleSidebar} collapsed={collapsed} />
        </div>

        {/* Content below the fixed Header */}
        <div className="pt-6 p-6">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
