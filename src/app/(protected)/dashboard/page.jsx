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
import LoadingSvg from "@/app/_components/LoadingSvg";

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
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  if (isLoading) return <LoadingSvg />;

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
          isClickable={true}
          link="/course-management/all-courses"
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
          isClickable={false}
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
          isClickable={false}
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
          isClickable={true}
          link="/blog-management/all-blogs"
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
