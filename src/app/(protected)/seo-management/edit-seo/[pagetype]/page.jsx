"use client";
import React, { useState, useEffect } from "react";
import InputComponent from "../../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../../_services/config";
import { toast } from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";
import TextAreaComponent from "../../../../_components/Input/TextAreaComponent";

const EditCourse = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formNewData, setFormNewData] = useState({});
  const router = useRouter();
  const params = useParams();
  const pageTYPE = params["pagetype"];

  // =============== Fetching SEO Details ==============

  const fetchSEODetails = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(`/admin/seo/update/${pageTYPE}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === true) {
        setFormNewData(response.data);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to fetch course details.");
    } finally {
      setIsLoading(false);
    }
  };

  // =================  Fetch SEO details ===================
  useEffect(() => {
    fetchSEODetails();
  }, [pageTYPE]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log("Input Value:", value);
    setFormNewData({
      ...formNewData,
      [name]: value || "",
    });
  };

  // ============== Handle form submission (Update SEO) ===============
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const { id, page_type, updated_at, created_at, ...rest } = formNewData;
    Object.entries(rest).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const loadingToast = toast.loading("SEO Updated...");
    try {
      const response = await fetchWithAuthFormdata(
        `/admin/seo/update/${pageTYPE}`,
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
        router.push(`/seo-management`);
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error("Failed to update course.", { id: loadingToast });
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

  return (
    <div className="w-full min-h-screen">
      <h1 className="text-3xl font-semibold mb-8">Edit {formNewData?.page}</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ==================== Meta Data Section =================== */}

        <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">
            {formNewData?.page} MetaData
          </h2>
          <div className="w-full mt-4">
            <InputComponent
              type="text"
              name="page"
              value={formNewData?.page}
              onChange={handleChange}
              placeholder="page name..."
              label="Page Name*"
              className="mb-6"
              required={true}
            />
            <InputComponent
              type="text"
              name="mete_title"
              value={formNewData?.mete_title}
              onChange={handleChange}
              placeholder="meta title"
              label="Meta Title*"
              className="mb-6"
              required={true}
            />
            <TextAreaComponent
              name={`meta_description`}
              placeholder="enter meta description"
              value={formNewData?.meta_description}
              onChange={handleChange}
              label="Meta Description*"
              required
              rows={8}
              className="w-full mb-4"
            />

            <TextAreaComponent
              name={`meta_keyword`}
              placeholder="keyword1 , keyword2 , keyword3"
              value={formNewData?.meta_keyword}
              onChange={handleChange}
              label="Meta Keywords*"
              required
              rows={8}
              className="w-full mb-4"
            />
          </div>
        </div>

        {/* ====================== Submit New Course =====================*/}

        <div className="mb-6 bg-white mt-6 p-4 border rounded-lg shadow-md">
          <button
            type="submit"
            className={`bg-blue-500 text-white py-3 px-10 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCourse;
