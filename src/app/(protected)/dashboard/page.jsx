"use client";

import React, { useState, useEffect } from "react";
import { FaClipboardList } from "react-icons/fa6";
import { TbSchool, TbSchoolOff } from "react-icons/tb";
import { IoPersonAdd, IoSchool } from "react-icons/io5";
import { LiaBlogSolid } from "react-icons/lia";

// Import the Card component and chart components
import Card from "../../_components/Card";
import BarChart from "../../_components/Charts/BarChart";
import Table from "../../_components/Table";
import { fetchWithAuth } from "../../_services/config";
import { formatedDate } from "../../_utils/utils";
import toast from "react-hot-toast";
import StudentDetailsModal from "../../_components/Modal/StudentDetailsModal";

const Dashboard = () => {
  const [monthlyLeads, setMonthlyLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState({});
  const [studentDetails, setStudentsDetails] = useState([]);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [studentID, setStudentID] = useState("");

  const fetchDataFromAPI = async () => {
    try {
      const response = await fetchWithAuth(`/admin/dashboard`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setDashboardData(response.data);
        setStudentsDetails(response.data.latestCourseContacts);
        setMonthlyLeads(response.data.monthlyLeads);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
  }, []);

  // Example data for the Bar Chart
  const userbarData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Monthly Leads",
        data: monthlyLeads,
        backgroundColor: "#4CAF50",
      },
    ],
  };

  // Example options for the Bar chart
  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      x: {
        beginAtZero: true,
      },
    },
  };

  const handleView = (student) => {
    setIsViewModalOpen(true);
    setStudentID(student.id);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen w-full">
        <svg
          aria-hidden="true"
          className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
          viewBox="0 0 100 101"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor"
          />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Dashboard Header */}
      <h1 className="text-3xl font-semibold mb-8">Dashboard</h1>

      {/* Dashboard Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card
          title="Total Courses"
          value={
            dashboardData ? (
              dashboardData?.totalCourses
            ) : (
              <div className="loader"></div>
            )
          }
          icon={IoSchool}
          bgColor="bg-blue-700"
        />
        <Card
          title="Courses Active"
          value={
            dashboardData ? (
              dashboardData?.totalActiveCourses
            ) : (
              <div className="loader"></div>
            )
          }
          icon={TbSchool}
          bgColor="bg-green-600"
          isClickable={true}
          link="/course-management/all-courses"
        />
        <Card
          title="Courses InActive"
          value={
            dashboardData ? (
              dashboardData?.totalInactiveCourses
            ) : (
              <div className="loader"></div>
            )
          }
          icon={TbSchoolOff}
          bgColor="bg-rose-500"
          isClickable={true}
          link="/course-management/all-courses"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          title="Total Blogs"
          value={
            dashboardData ? (
              dashboardData?.totalBlogs
            ) : (
              <div className="loader"></div>
            )
          }
          icon={LiaBlogSolid}
          bgColor="bg-orange-600"
        />
        <Card
          title="Total Leads "
          value={
            dashboardData ? (
              dashboardData?.totalCourseContacts
            ) : (
              <div className="loader"></div>
            )
          }
          icon={IoPersonAdd}
          bgColor="bg-orange-400"
          isClickable={true}
          link="/course-lead"
        />
        <Card
          title="Total Categories"
          value={
            dashboardData ? (
              dashboardData?.totalCategory
            ) : (
              <div className="loader"></div>
            )
          }
          icon={FaClipboardList}
          bgColor="bg-cyan-500"
          isClickable={true}
          link="/master-data/all-category"
        />
      </div>

      {/* Chart Layout */}
      <div className="w-full">
        <div className="bg-white w-full p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">
            Monthly Leads Of {new Date().getFullYear()}
          </h2>
          <BarChart data={userbarData} options={barOptions} />
        </div>
      </div>

      {/* Table Layout */}
      <div className="mt-8">
        <Table
          heading="Latest 10 Course Leads"
          columns={[
            { key: "id", label: "ID" },
            { key: "student_name", label: "Student Name" },
            { key: "student_email", label: "Student Email" },
            { key: "phone", label: "Studnet Phone" },
            { key: "course_name", label: "Course Name" },
            { key: "createdAt", label: "Contacted On" },
          ]}
          data={studentDetails?.map((item) => ({
            id: item?.id,
            student_name: item?.student_name,
            student_email: item?.student_email,
            phone: `${item?.calling_code}${item?.phone}`,
            course_name: item?.course_dtls?.course_name,
            createdAt: formatedDate(item?.created_at) || "N/A",
          }))}
          searchPlaceholder="search student..."
          onView={handleView}
        />
        {isViewModalOpen && (
          <StudentDetailsModal
            isOpen={isViewModalOpen}
            title={`Student Details`}
            apiPath={`/admin/course/student-contact/view/${studentID}`}
            isFetchDataActive={true}
            onCancel={() => setIsViewModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
