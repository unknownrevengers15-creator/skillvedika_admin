"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect } from "react";
import Table from "../../_components/Table";
import { fetchWithAuth } from "../../_services/config";
import { formatedDate } from "../../_utils/utils";
import { useRouter } from "next/navigation";

const AllSeo = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/seo/listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setData(response.data.data);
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
    fetchDataFromAPI();
  }, []);

  const handleEdit = (page) => {
    router.push(`/seo-management/edit-seo/${page.page_type}`);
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

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Table
        heading="All SEO"
        columns={[
          { key: "id", label: "ID" },
          { key: "page", label: "Page" },
          { key: "mete_title", label: "Meta Title" },
          { key: "meta_description", label: "Meta Description" },
          { key: "updatedAt", label: "Last Updated Date" },
        ]}
        data={data?.map((item) => ({
          id: item?.id,
          page_type: item?.page_type,
          page: item?.page || "",
          mete_title: item?.mete_title || "",
          meta_description: item?.meta_description.slice(0, 50) || "N/A",
          created_at: formatedDate(item?.created_at) || "N/A",
          updatedAt: formatedDate(item?.updated_at) || "",
          status: item?.status ? "Active" : "Inactive",
        }))}
        searchPlaceholder="search page..."
        onEdit={handleEdit}
        isButton={false}
      />
    </div>
  );
};
export default AllSeo;
