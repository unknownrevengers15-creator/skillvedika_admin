"use client";

import { toast } from "react-hot-toast";
import { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import LoadingSvg from "../../../_components/LoadingSvg";
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "@/app/_components/Pagination/Pagination";

const AllCoursesPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  // const [itemsPerPage, setItemsPerPage] = useState(10);
  // const [totalItems, setTotalItems] = useState(0);

  const searchParams = useSearchParams();
  const currentPageFromURL = parseInt(searchParams.get("page") || "1");
  const [currentPage, setCurrentPage] = useState(currentPageFromURL);
  const [TOTAL_PAGE, SET_TOTAL_PAGE] = useState(1);

  const fetchDataFromAPI = async (page = 1) => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/course/listing?page=${page}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        setData(response.data.data);
        SET_TOTAL_PAGE(response?.data?.last_page);
        // setItemsPerPage(response.data.per_page);
        // setTotalItems(response.data.total);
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
    fetchDataFromAPI(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(currentPageFromURL);
  }, [currentPageFromURL]);

  const handleEdit = (course) => {
    router.push(`/course-management/edit-course/${course.id}`);
  };

  const handleDelete = (course) => {
    setConfirmModalOpen(true);
    setItemToDelete(course);
  };

  const handlePageChange = (page) => {
    router.push(`/course-management/all-courses?page=${page}`);
  };

  const handlePrevPage = () => {
    const newPage = Math.max(currentPage - 1, 1);
    router.push(`/course-management/all-courses?page=${newPage}`);
  };

  const handleNextPage = () => {
    const newPage = Math.min(currentPage + 1, TOTAL_PAGE);
    router.push(`/course-management/all-courses?page=${newPage}`);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    const toastId = toast.loading("Deleting Course...");
    try {
      const response = await fetchWithAuth(
        `/admin/course/delete/${itemToDelete.id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.status) {
        toast.success(response.message, { id: toastId });
        setConfirmModalOpen(false);
        fetchDataFromAPI(currentPage);
      } else {
        toast.error(response.message, { id: toastId });
      }
    } catch (error) {
      toast.error("Failed to delete course", { id: toastId });
      console.log(error);
    }
  };

  // const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (isLoading) return <LoadingSvg />;

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Table
        heading="All Courses"
        columns={[
          { key: "id", label: "ID" },
          { key: "course_name", label: "Course Name" },
          { key: "total_students_contacted", label: "Student Enroll" },
          { key: "created_at", label: "Created Date" },
          { key: "updatedAt", label: "Last Updated Date" },
          { key: "status", label: "Status" },
        ]}
        data={data?.map((item) => ({
          id: item?.id,
          course_name: item?.course_name || "",
          total_students_contacted: item?.total_students_contacted || "",
          priceRegular: item?.priceRegular || "N/A",
          created_at: formatedDate(item?.created_at),
          updatedAt: formatedDate(item?.updated_at),
          status: item?.status ? "Active" : "Inactive",
        }))}
        searchPlaceholder="Search Course..."
        onEdit={handleEdit}
        onDelete={handleDelete}
        isButton={true}
        buttonLabel="Add New Course"
        onButtonClick={() => router.push(`/course-management/add-new-course`)}
      />

      {/* {totalPages > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={`pagination-${i + 1}`}
              className={`py-2 px-3 rounded-lg border text-white ${
                currentPage === i + 1 ? "bg-slate-900" : "bg-gray-400"
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )} */}
      <Pagination
        totalPages={TOTAL_PAGE}
        currentPage={currentPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onPageChange={handlePageChange}
      />

      {isConfirmModalOpen && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          message="Are you sure you want to delete this Course?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmModalOpen(false)}
        />
      )}
    </div>
  );
};

export default AllCoursesPage;
