"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import TableCheck from "../../_components/TableCheck";
import { fetchWithAuth } from "../../_services/config";
import { formatedDate } from "../../_utils/utils";
import ConfirmationModal from "../../_components/Modal/ConfirmationModal";
import StudentDetailsModal from "../../_components/Modal/StudentDetailsModal";
import LoadingSvg from "../../_components/LoadingSvg";

const CourseLead = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [itemPerPage, setItemPerPage] = useState(10);
  const [totalItem, setTotalItem] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [studentID, setStudentID] = useState("");
  const [isCofirmaSelectDeletModelOpen, setIsCofirmaSelectDeletModelOpen] =
    useState(false);

  const fetchDataFromAPI = async (page = 1) => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/course/student-contact/listing?page=${page}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        const resData = response.data;
        setData(resData.data || []);
        setItemPerPage(resData.per_page || 10);
        setTotalItem(resData.total || 0);
        setCurrentPage(page);
      } else {
        toast.error(response.message || "Failed to fetch data");
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDeleteClick = (student) => {
    setConfirmModalOpen(true);
    setItemToDelete(student);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;

    const toastId = toast.loading("Deleting student...");
    try {
      const response = await fetchWithAuth(
        `/admin/course/student-contact/delete/${itemToDelete.id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        toast.success(response.message, { id: toastId });
        fetchDataFromAPI(currentPage);
        setConfirmModalOpen(false);
      } else {
        toast.error(response.message || "Failed to delete", { id: toastId });
      }
    } catch (error) {
      toast.error("Server error", { id: toastId });
      console.log(error);
    }
  };

  const handleViewClick = (student) => {
    setStudentID(student?.id);
    setIsViewModalOpen(true);
  };

  const handlePagination = (page) => {
    if (page === currentPage) return;
    setCurrentPage(page);
    fetchDataFromAPI(page);
  };

  const [selectedStudents, setSelectedStudents] = useState([]);

  const handleSelectionChange = (selectedRows) => {
    setSelectedStudents(selectedRows);
    console.log(selectedStudents, "selected");
  };
  const handleBulkDelete = (selectedItems) => {
    console.log("Deleting selected items:", selectedItems);
    setIsCofirmaSelectDeletModelOpen(true);
  };
  const handleConfirmBulkDelete = async () => {
    // handleConfirmBulkDelete(selectedItems);
    const itemsListID = selectedStudents?.map((item) => {
      return item?.id;
    });

    if (!itemsListID) return;

    const toastId = toast.loading("Deleting student...");
    try {
      const response = await fetchWithAuth(
        `/admin/course/student-contact/bulk-delete`,
        {
          method: "POST",
          body: { id_list: JSON.stringify(itemsListID) },
        }
      );

      if (response.status) {
        toast.success(response.message, { id: toastId });
        fetchDataFromAPI(currentPage);
        setConfirmModalOpen(false);
      } else {
        toast.error(response.message || "Failed to delete", { id: toastId });
      }
    } catch (error) {
      toast.error("Server error", { id: toastId });
      console.log(error);
    }
  };

  if (isLoading) return <LoadingSvg />;

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* <Table
        heading="Course Leads"
        searchPlaceholder="Search student..."
        isButton={false}
        columns={[
          { key: "id", label: "ID" },
          { key: "student_name", label: "Student Name" },
          { key: "student_email", label: "Student Email" },
          { key: "phone", label: "Student Phone" },
          { key: "course_name", label: "Course Name" },
          { key: "created_at", label: "Contacted On" },
        ]}
        data={data?.map((item) => ({
          id: item?.id,
          student_name: item?.student_name || "",
          student_email: item?.student_email || "",
          phone: `${item?.calling_code}-${item?.phone}` || "N/A",
          course_name: item?.course_dtls?.course_name || "N/A",
          created_at: formatedDate(item?.created_at) || "",
        }))}
        onView={handleViewClick}
        onDelete={handleDeleteClick}
      /> */}

      <TableCheck
        heading="Course Leads"
        searchPlaceholder="Search student..."
        isButton={false}
        columns={[
          { key: "id", label: "ID" },
          { key: "student_name", label: "Student Name" },
          { key: "student_email", label: "Student Email" },
          { key: "phone", label: "Student Phone" },
          { key: "course_name", label: "Course Name" },
          { key: "created_at", label: "Contacted On" },
        ]}
        data={data?.map((item) => ({
          id: item?.id,
          student_name: item?.student_name || "",
          student_email: item?.student_email || "",
          phone: `${item?.calling_code}-${item?.phone}` || "N/A",
          course_name: item?.course_dtls?.course_name || "N/A",
          created_at: formatedDate(item?.created_at) || "",
        }))}
        onView={handleViewClick}
        onDelete={handleDeleteClick}
        onSelectionChange={handleSelectionChange} // ✅ To track selection
        handleSelectDelete={handleBulkDelete} // ✅ To trigger delete selected
      />

      {/* Pagination */}
      <div className="mt-5 flex items-center justify-center flex-wrap gap-3">
        {Array.from({ length: Math.ceil(totalItem / itemPerPage) }, (_, i) => (
          <button
            key={"pagination-" + (i + 1)}
            className={`py-2 px-3 rounded-lg border text-white ${
              currentPage === i + 1 ? "bg-slate-900" : "bg-gray-400"
            }`}
            onClick={() => handlePagination(i + 1)}
            disabled={isLoading}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* View Modal */}
      {isViewModalOpen && (
        <StudentDetailsModal
          isOpen={isViewModalOpen}
          title="Student Details"
          apiPath={`/admin/course/student-contact/view/${studentID}`}
          isFetchDataActive={true}
          onCancel={() => setIsViewModalOpen(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isConfirmModalOpen && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          message="Are you sure you want to delete this Course Lead?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmModalOpen(false)}
        />
      )}
      {isCofirmaSelectDeletModelOpen && (
        <ConfirmationModal
          isOpen={isCofirmaSelectDeletModelOpen}
          message="Are you sure you want to delete this Course Lead?"
          onConfirm={handleConfirmBulkDelete}
          onCancel={() => setIsCofirmaSelectDeletModelOpen(false)}
        />
      )}
    </div>
  );
};

export default CourseLead;
