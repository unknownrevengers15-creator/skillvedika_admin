"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "../../../_components/Pagination/Pagination";
import LoadingSvg from "../../../_components/LoadingSvg/index";

const AllBlogPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const searchParams = useSearchParams();
  const currentPageFromURL = parseInt(searchParams.get("page") || "1");
  const [currentPage, setCurrentPage] = useState(currentPageFromURL);
  const [TOTAL_PAGE, SET_TOTAL_PAGE] = useState(1);

  const fetchDataFromAPI = async (page) => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/blog/listing?page=${currentPage}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        setData(response?.data?.data);
        SET_TOTAL_PAGE(response?.data?.last_page);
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
    fetchDataFromAPI(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(currentPageFromURL);
  }, [currentPageFromURL]);

  const handleEdit = (blog) => {
    router.push(`/blog-management/edit-blog/${blog.id}`);
  };

  const handelDelete = (blog) => {
    setConfirmModalOpen(true);
    setItemToDelete(blog);
  };

  const handlePageChange = (page) => {
    router.push(`/blog-management/all-blogs?page=${page}`);
  };

  const handlePrevPage = () => {
    const newPage = Math.max(currentPage - 1, 1);
    router.push(`/blog-management/all-blogs?page=${newPage}`);
  };

  const handleNextPage = () => {
    const newPage = Math.min(currentPage + 1, TOTAL_PAGE);
    router.push(`/blog-management/all-blogs?page=${newPage}`);
  };

  const handelConfirmDelete = async () => {
    if (!itemToDelete) return;
    const deleteLoadingToast = toast.loading("Deleting product...");
    try {
      const response = await fetchWithAuth(
        `/admin/blog/delete/${itemToDelete.id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.status) {
        toast.success(response.message, { id: deleteLoadingToast });
        fetchDataFromAPI();
        setConfirmModalOpen(false);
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
        heading="All products"
        columns={[
          { key: "id", label: "ID" },
          { key: "title", label: "Blog Title" },
          { key: "image", label: "Image" },
          { key: "createdAt", label: "Created Date" },
          { key: "updatedAt", label: "Last Updated Date" },
          { key: "status", label: "Status" },
        ]}
        data={data?.map((item) => ({
          id: item?.id,
          // category_id: item.category_id,
          title: item?.title || "",
          image: item?.image || "No Image Available",
          status: item?.status ? "Active" : "Inactive",
          createdAt: formatedDate(item?.created_at) || "",
          updatedAt: formatedDate(item?.updated_at) || "",
        }))}
        searchPlaceholder="Search products..."
        onEdit={handleEdit}
        onDelete={handelDelete}
        isButton={true}
        buttonLabel="Add New Blog"
        onButtonClick={() => {
          router.push(`/blog-management/add-new-blog`);
        }}
      />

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
          message="Are you sure you want to delete this Blog?"
          onConfirm={() => handelConfirmDelete()}
          onCancel={() => setConfirmModalOpen(false)}
        />
      )}
    </div>
  );
};
export default AllBlogPage;
