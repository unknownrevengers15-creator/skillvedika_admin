"use client";

import { toast } from "react-hot-toast";
import { useState, useEffect, useCallback } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import GlobalAddFieldModal from "../../../_components/Modal/GlobalAddFeildModal";
import LoadingSvg from "../../../_components/LoadingSvg";
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "../../../_components/Pagination/Pagination";

const AllCoursePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPageFromURL = parseInt(searchParams.get("page") || "1");
  const [currentPage, setCurrentPage] = useState(currentPageFromURL);
  const [TOTAL_PAGE, SET_TOTAL_PAGE] = useState(1);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/category/listing?page=${currentPage}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.status) {
        setCategories(response?.data?.data || []);
        SET_TOTAL_PAGE(response?.data?.last_page);
      } else {
        toast.error(response?.message || "Failed to fetch categories");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchCategories, currentPage]);
  useEffect(() => {
    setCurrentPage(currentPageFromURL);
  }, [currentPageFromURL]);

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setEditModalOpen(true);
  };

  const handleDelete = (category) => {
    setSelectedCategory(category);
    setConfirmModalOpen(true);
  };

  const handlePageChange = (page) => {
    router.push(`/master-data/all-category?page=${page}`);
  };

  const handlePrevPage = () => {
    const newPage = Math.max(currentPage - 1, 1);
    router.push(`/master-data/all-category?page=${newPage}`);
  };

  const handleNextPage = () => {
    const newPage = Math.min(currentPage + 1, TOTAL_PAGE);
    router.push(`/master-data/all-category?page=${newPage}`);
  };

  const handleConfirmDelete = async () => {
    if (!selectedCategory) return;

    const loadingToast = toast.loading("Deleting category...");
    try {
      const response = await fetchWithAuth(
        `/admin/category/delete/${selectedCategory.id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        toast.success(response.message, { id: loadingToast });
        fetchCategories();
      } else {
        toast.error(response.message || "Failed to delete category", {
          id: loadingToast,
        });
      }
    } catch (error) {
      toast.error("Something went wrong", { id: loadingToast });
      console.log(error);
    } finally {
      setConfirmModalOpen(false);
    }
  };

  if (isLoading) return <LoadingSvg />;
  return (
    <div className="w-full min-h-screen bg-gray-100 ">
      <Table
        heading="All Categories"
        columns={[
          { key: "id", label: "Category ID" },
          { key: "name", label: "Category Name" },
          { key: "created_at", label: "Created Date" },
          { key: "updated_at", label: "Last Updated Date" },
        ]}
        data={categories?.map((cat) => ({
          id: cat?.id,
          name: cat?.name || "",
          created_at: formatedDate(cat?.created_at) || "N/A",
          updated_at: formatedDate(cat?.updated_at) || "N/A",
        }))}
        searchPlaceholder="Search category..."
        onEdit={handleEdit}
        onDelete={handleDelete}
        isButton
        buttonLabel="Add New Category"
        onButtonClick={() => setAddModalOpen(true)}
      />

      <Pagination
        totalPages={TOTAL_PAGE}
        currentPage={currentPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onPageChange={handlePageChange}
      />

      {/* Modals */}
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        message="Are you sure you want to delete this category?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmModalOpen(false)}
      />

      {(isEditModalOpen || isAddModalOpen) && (
        <GlobalAddFieldModal
          isOpen={isEditModalOpen || isAddModalOpen}
          title={isEditModalOpen ? "Edit Category" : "Add New Category"}
          label="Category Name"
          apiPath={
            isEditModalOpen
              ? `/admin/category/update/${selectedCategory?.id}`
              : `/admin/category/add`
          }
          onCancel={() => {
            setEditModalOpen(false);
            setAddModalOpen(false);
          }}
          fieldName="name"
          reFetchListingPage={fetchCategories}
          isFetchDataActive={isEditModalOpen}
        />
      )}
    </div>
  );
};

export default AllCoursePage;
