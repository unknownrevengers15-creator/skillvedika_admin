"use client";
import { useState } from "react";
import logo from "../../../../public/skillveda-logo.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdOutlineDashboard,
  MdOutlineSettings,
  MdKeyboardArrowDown,
} from "react-icons/md";
import { BsDatabaseDown } from "react-icons/bs";
import { TbSection, TbClipboardData } from "react-icons/tb";
import { deleteCookie } from "cookies-next";
import { IoSchool, IoPersonAdd } from "react-icons/io5";
import { FaBlog, FaGoogle } from "react-icons/fa6";

const LeftNav = () => {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (title, e) => {
    e.preventDefault();
    setActiveDropdown((prev) => (prev === title ? null : title));
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("userData");
      localStorage.removeItem("token");
      deleteCookie("userData");
      deleteCookie("authToken");
      window.location.reload();
      console.log("User logged out successfully.");
    } catch (error) {
      console.error("Error while logging out:", error);
      alert("An error occurred while logging out. Please try again.");
    }
  };

  const navItems = [
    { title: "Dashboard", icon: MdOutlineDashboard, url: "/dashboard" },
    { title: "Course Leads", icon: IoPersonAdd, url: "/course-lead" },
    {
      title: "Master Data",
      icon: TbClipboardData,
      children: [
        { title: "All Skills", url: "/master-data/all-skills" },
        { title: "All Categories", url: "/master-data/all-category" },
        { title: "Popular Tags", url: "/master-data/popular-tags" },
      ],
    },
    {
      title: "All Pages",
      icon: BsDatabaseDown,
      children: [
        { title: "Home", url: "/allpages/home" },
        { title: "Course Listing", url: "/allpages/course-listing" },
        { title: "Blog Listing", url: "/allpages/blog-listing" },
        { title: "Corporate Training", url: "/allpages/corporate-training" },
        { title: "On Job Support", url: "/allpages/on-job-support" },
        {
          title: "Become An Instructor",
          url: "/allpages/become-an-instructor",
        },
        { title: "About", url: "/allpages/about-us" },
        { title: "Contact", url: "/allpages/contact" },
        {
          title: "Terms and Conditions",
          url: "/allpages/terms-and-conditions",
        },
      ],
    },
    {
      title: "Course Management",
      icon: IoSchool,
      children: [
        { title: "Add New Course", url: "/course-management/add-new-course" },
        { title: "All Courses", url: "/course-management/all-courses" },
        { title: "Course FAQs", url: "/course-management/all-course-faq" },
        {
          title: "Course Reviews",
          url: "/course-management/all-course-reviews",
        },
      ],
    },
    {
      title: "Blog Management",
      icon: FaBlog,
      children: [
        { title: "Add New Blog", url: "/blog-management/add-new-blog" },
        { title: "All Blogs", url: "/blog-management/all-blogs" },
      ],
    },
    {
      title: "Common Section",
      icon: TbSection,
      children: [
        { title: "Key Features", url: "/section-management/key-features" },
        {
          title: "Job Assistance Program",
          url: "/section-management/job-assistance-program",
        },
        { title: "For Corporate", url: "/section-management/for-corporate" },
        { title: "Live Free Demo", url: "/section-management/live-free-demo" },
        {
          title: "Job Program Support",
          url: "/section-management/job-program-support",
        },
      ],
    },
    { title: "SEO Management", icon: FaGoogle, url: "/seo-management" },
    { title: "Settings", icon: MdOutlineSettings, url: "/settings" },
  ];

  return (
    <div className="bg-gray-800 h-full overflow-auto scrollbar-hide text-white w-64 min-h-screen shadow-xl flex flex-col">
      <div className="p-2.5 flex items-center justify-center">
        <Link href="/" prefetch={true}>
          <Image
            src={logo}
            alt="Logo"
            quality={100}
            priority
            className="w-[110px]"
          />
        </Link>
      </div>

      <div className="overflow-y-auto">
        <ul className="space-y-4">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isParentActive = item.url && pathname === item.url;

            return (
              <li key={index} className={isParentActive ? "bg-blue-700" : ""}>
                {item.children ? (
                  <button
                    onClick={(e) => toggleDropdown(item.title, e)}
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                  >
                    <div className="flex items-center">
                      <Icon className="mr-3 text-lg" />
                      <span className="text-sm font-medium">{item.title}</span>
                    </div>
                    <MdKeyboardArrowDown
                      className={`text-lg transform transition-transform duration-300 ${
                        activeDropdown === item.title ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.url}
                    className={`flex items-center p-4 hover:bg-gray-700 transition-colors duration-200 ${
                      pathname === item.url ? "bg-blue-700" : ""
                    }`}
                    prefetch={true}
                  >
                    <Icon className="mr-3 text-lg" />
                    <span className="text-sm font-medium">{item.title}</span>
                  </Link>
                )}

                {item.children && activeDropdown === item.title && (
                  <ul className="ml-0 space-y-2 bg-gray-700 px-4 py-2">
                    {item.children.map((child, childIndex) => (
                      <li key={childIndex}>
                        <Link
                          href={child.url}
                          className={`block p-2 text-sm text-gray-300 hover:bg-blue-600 rounded-sm transition-colors duration-200 ${
                            pathname === child.url ? "bg-blue-600" : ""
                          }`}
                          prefetch={true}
                        >
                          {child.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-4 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center p-3 text-gray-400 hover:bg-gray-700 rounded-lg transition-colors duration-200 w-full"
        >
          <MdOutlineDashboard className="mr-3 text-xl" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default LeftNav;
