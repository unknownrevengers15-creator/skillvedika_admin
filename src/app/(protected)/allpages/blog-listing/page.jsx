"use client";
import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
import useFormHandlers from "../../../hooks/useFormHandlers";
import LoadingSvg from "../../../_components/LoadingSvg/index";

const BlogPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [blogFormData, setBlogFormData] = useState({
    id: 1,
    header_title: "",
    header_desc: "",
    header_img: "",
  });
  const handleChange = (e) => {
    handleFormChange(e, setBlogFormData, blogFormData);
  };

  const fetchDataFromAPI = () => {
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/page/blog-listing/details",
      setBlogFormData
    );
  };
  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;

  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-6">Blog Page</h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Blog Hero Section</h2>
          <div className="w-full mt-4">
            <form
              onSubmit={(e) =>
                handleFormDataSubmit({
                  event: e,
                  API_PATH: "/admin/page/blog-listing/details/update",
                  FORM_OBJECT: blogFormData,
                  LOADING_MSG: "Updating About Us...",
                  isRefetchRequired: true,
                  fetchUpdatedDataFromAPI: fetchDataFromAPI,
                })
              }
              className="space-y-4"
            >
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="header_title"
                  value={blogFormData?.header_title}
                  onChange={handleChange}
                  placeholder="Page Heading"
                  label="Page Heading*"
                  className="mb-6"
                  required={true}
                />
              </div>
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <TextAreaComponent
                  name={`header_desc`}
                  value={blogFormData?.header_desc}
                  onChange={handleChange}
                  placeholder="Enter content"
                  label="Page Content*"
                  required
                  rows={4}
                  className="w-full mb-4"
                />
              </div>

              {/* ========================== Blog Banner ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={blogFormData?.header_img}
                  onImageSelect={(url) =>
                    setBlogFormData((prev) => ({
                      ...prev,
                      header_img: url,
                    }))
                  }
                />
              </div>

              {/* Submit Button */}
              <div className="mb-6 mt-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <button
                  type="submit"
                  className={`bg-blue-500 text-white py-3 px-10 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    isLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  disabled={isLoading} // Disable button if loading
                >
                  {isLoading ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;
