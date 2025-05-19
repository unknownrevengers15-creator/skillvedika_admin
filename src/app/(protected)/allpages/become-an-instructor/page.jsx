"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
import useFormHandlers from "@/app/hooks/useFormHandlers";
import LoadingSvg from "../../../_components/LoadingSvg/index";

const BecomeAnInstructor = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [becomeAnInstructor, setbecomeAnInstructor] = useState({
    id: 1,
    title1: "",
    small_desc: "",
    iamge: "",
    form_title: "",
  });
  const handleChange = (e) => {
    handleFormChange(e, setbecomeAnInstructor, becomeAnInstructor);
  };

  const fetchDataFromAPI = () => {
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/page/become-instructor/details",
      setbecomeAnInstructor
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
        <h1 className="text-3xl font-semibold mb-6">
          Become An Instructor Page
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">
            Become Instructor Hero Section
          </h2>
          <div className="w-full mt-4">
            <form
              onSubmit={(e) =>
                handleFormDataSubmit({
                  event: e,
                  API_PATH: "/admin/page/become-instructor/details/update",
                  FORM_OBJECT: becomeAnInstructor,
                  LOADING_MSG: "Updating Become An Instructor...",
                  isRefetchRequired: true,
                  fetchUpdatedDataFromAPI: fetchDataFromAPI,
                })
              }
              className="space-y-4"
            >
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="title1"
                  value={becomeAnInstructor?.title1}
                  onChange={handleChange}
                  placeholder="Page Heading"
                  label="Page Heading*"
                  className="mb-6"
                  required={true}
                />
              </div>
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <TextAreaComponent
                  name={`small_desc`}
                  value={becomeAnInstructor?.small_desc}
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
                  imageFile={becomeAnInstructor?.iamge}
                  onImageSelect={(url) =>
                    setbecomeAnInstructor((prev) => ({
                      ...prev,
                      iamge: url,
                    }))
                  }
                />
              </div>
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="form_title"
                  value={becomeAnInstructor?.form_title}
                  onChange={handleChange}
                  placeholder="join our team"
                  label="Form Section Title*"
                  className="mb-6"
                  required={true}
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

export default BecomeAnInstructor;
