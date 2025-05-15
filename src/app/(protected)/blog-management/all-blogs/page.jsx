"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import { useRouter } from "next/navigation";

const allBlogPage = () => {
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
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI(1);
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

  const handlePagination = (tabIndex, page) => {
    setPageActive(tabIndex);
    fetchDataFromAPI(page);
    // setPageNumber(page);
  };

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Table
        heading="All products"
        columns={[
          { key: "id", label: "ID" },
          // { key: "category_id", label: "Category ID" },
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
export default allBlogPage;
