"use client";

import { toast } from "react-hot-toast";
import { useState, useEffect, useCallback } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import GlobalAddFieldModal from "../../../_components/Modal/GlobalAddFeildModal";
import LoadingSvg from "../../../_components/LoadingSvg";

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
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
