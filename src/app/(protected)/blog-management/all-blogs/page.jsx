"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import { useRouter } from "next/navigation";
import LoadingSvg from "../../../_components/LoadingSvg/index";

const AllBlogPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [itemPerPage, setItemPerPage] = useState(0);
  const [totalItem, setTotalItem] = useState(0);
  const [pageActive, setPageActive] = useState("page1");
  const fetchDataFromAPI = async (page) => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(`/admin/blog/listing?page=${page}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setData(response?.data?.data);
        setItemPerPage(response?.data?.per_page);
        setTotalItem(response?.data?.total);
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
  }, []);

  const handleEdit = (blog) => {
    router.push(`/blog-management/edit-blog/${blog.id}`);
  };

  const handelDelete = (blog) => {
    setConfirmModalOpen(true);
    setItemToDelete(blog);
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

  const handlePagination = (tabIndex, page) => {
    setPageActive(tabIndex);
    fetchDataFromAPI(page);
    // setPageNumber(page);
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

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {Array.from({ length: Math.ceil(totalItem / itemPerPage) }, (_, i) => {
          return (
            <button
              key={"paginatuiob" + i}
              tabIndex={`page${i + 1}`}
              className={`py-2 px-3 rounded-lg border  text-white ${
                pageActive === `page${i + 1}` ? "bg-slate-900" : "bg-gray-400"
              }`}
              onClick={() => handlePagination(`page${i + 1}`, i + 1)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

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
