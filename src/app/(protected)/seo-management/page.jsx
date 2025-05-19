"use client";

import { toast } from "react-hot-toast";
import { useState, useEffect } from "react";
import Table from "../../_components/Table";
import { fetchWithAuth } from "../../_services/config";
import { formatedDate } from "../../_utils/utils";
import { useRouter } from "next/navigation";
import LoadingSvg from "../../_components/LoadingSvg";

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
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEdit = (page) => {
    router.push(`/seo-management/edit-seo/${page.page_type}`);
  };

  if (isLoading) return <LoadingSvg />;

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
