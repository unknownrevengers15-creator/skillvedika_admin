"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect, useCallback } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import GlobalAddFieldModal from "../../../_components/Modal/GlobalAddFeildModal";

const AllCoursePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/category/listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (response.status) {
        setCategories(response?.data?.data || []);
      } else {
        toast.error(response?.message || "Failed to fetch categories");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setEditModalOpen(true);
  };

  const handleDelete = (category) => {
    setSelectedCategory(category);
    setConfirmModalOpen(true);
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
    } finally {
      setConfirmModalOpen(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen w-full">
        <div className="flex flex-col items-center">
          <svg
            aria-hidden="true"
            className="w-8 h-8 text-gray-300 animate-spin fill-blue-600"
            viewBox="0 0 100 101"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.59C100 78.205 77.614 100.591 50 100.591S0 78.205 0 50.591C0 22.977 22.386 0.591 50 0.591S100 22.977 100 50.59ZM9.08 50.59c0 22.599 18.32 40.919 40.92 40.919s40.919-18.32 40.919-40.919c0-22.599-18.319-40.919-40.919-40.919S9.08 27.991 9.08 50.59Z"
              fill="currentColor"
            />
            <path
              d="M93.968 39.04c2.425-.637 3.895-3.13 3.04-5.487-1.715-4.731-4.137-9.185-7.191-13.206-3.972-5.229-8.935-9.624-14.605-12.935-5.67-3.311-11.937-5.472-18.442-6.361-5.003-.684-10.072-.604-15.035.228-2.473.415-3.921 2.919-3.284 5.344.637 2.425 3.119 3.848 5.6 3.483 3.801-.559 7.669-.537 11.49-.015 5.324.728 10.453 2.497 15.093 5.206 4.64 2.709 8.702 6.306 11.952 10.585 2.333 3.071 4.215 6.45 5.596 10.035 0.902 2.34 3.361 3.802 5.787 3.165Z"
              fill="currentFill"
            />
          </svg>
          <span className="text-sm text-gray-500 mt-2">Loading...</span>
        </div>
      </div>
    );
  }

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
