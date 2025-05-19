"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
import useFormHandlers from "../../../hooks/useFormHandlers";
import LoadingSvg from "../../../_components/LoadingSvg/index";
const CourseListingPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [formNewData, setFormNewData] = useState({
    header_title: "",
    header_img: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setFormNewData, formNewData);
  };

  const fetchDataFromAPI = () => {
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/page/course-listing/details",
      setFormNewData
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
        <h1 className="text-3xl font-semibold mb-6">Course Listing Page</h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Course Listing Hero Section</h2>
          <div className="w-full mt-4">
            <form
              action={"#"}
              onSubmit={(e) =>
                handleFormDataSubmit({
                  event: e,
                  API_PATH: "/admin/page/course-listing/details/update",
                  FORM_OBJECT: formNewData,
                  LOADING_MSG: "Updating Course Listing...",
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
                  value={formNewData?.header_title}
                  onChange={handleChange}
                  placeholder="Banner Heading"
                  label="Banner Heading*"
                  className="mb-6"
                  required={true}
                />
              </div>
              {/* ========================== Course Banner ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={formNewData?.header_img}
                  onImageSelect={(url) =>
                    setFormNewData((prev) => ({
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
                  disabled={isLoading}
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

export default CourseListingPage;
