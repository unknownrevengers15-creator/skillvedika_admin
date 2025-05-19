"use client";
import { useState, useEffect } from "react";
import InputComponent from "../../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../../_services/config";
import { toast } from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";
import TextAreaComponent from "../../../../_components/Input/TextAreaComponent";
import LoadingSvg from "../../../../_components/LoadingSvg";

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
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // =================  Fetch SEO details ===================
  useEffect(() => {
    fetchSEODetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageTYPE]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormNewData({
      ...formNewData,
      [name]: value || "",
    });
  };

  // ============== Handle form submission (Update SEO) ===============
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const {
      id: _id,
      page_type: _page_type,
      updated_at: _updated_at,
      created_at: _created_at,
      ...rest
    } = formNewData;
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
      console.log(error);
    }
  };

  if (isLoading) return <LoadingSvg />;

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
