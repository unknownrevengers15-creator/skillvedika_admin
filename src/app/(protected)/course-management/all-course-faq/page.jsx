"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import { useRouter } from "next/navigation";
import LoadingSvg from "@/app/_components/LoadingSvg";

const AllCoursePage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/course/faq/listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setData(response?.data?.data);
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

  const handleEdit = (course) => {
    router.push(`/course-management/edit-course-faq/${course.course_id}`);
  };

  const handelDelete = (course) => {
    setConfirmModalOpen(true);
    setItemToDelete(course);
  };

  const handelConfirmDelete = async () => {
    if (!itemToDelete) return;
    const deleteLoadingToast = toast.loading("Deleting Course...");
    try {
      const response = await fetchWithAuth(
        `/admin/course/faq/delete/${itemToDelete.course_id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );
      console.log(response);

      if (response.status === true) {
        toast.success(response.message, { id: deleteLoadingToast });
        fetchDataFromAPI();
        setConfirmModalOpen(false);
        fetchDataFromAPI();
      } else {
        toast.error(response.message, { id: deleteLoadingToast });
      }
    } catch (error) {
      toast.error(error, { id: deleteLoadingToast });
    }
  };

  if (isLoading) return <LoadingSvg />;

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Table
        heading="All Course FAQs"
        columns={[
          { key: "course_id", label: "Course ID" },
          { key: "course_name", label: "Course Name" },
        ]}
        data={data?.map((item) => ({
          course_id: item?.course_id,
          course_name: item?.course?.course_name || "",
        }))}
        searchPlaceholder="search course faq..."
        onEdit={handleEdit}
        onDelete={handelDelete}
        isButton={true}
        buttonLabel="Add New FAQ"
        onButtonClick={() => {
          router.push(`/course-management/add-new-faq`);
        }}
      />

      {isConfirmModalOpen && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          message="Are you sure you want to delete this Course FAQ?"
          onConfirm={() => handelConfirmDelete()}
          onCancel={() => setConfirmModalOpen(false)}
        />
      )}
    </div>
  );
};
export default AllCoursePage;
