"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
const TextEditorComponent = dynamic(
  () => import("../../../_components/Input/TextEditorComponent"),
  { ssr: false }
);

import useFormHandlers from "../../../hooks/useFormHandlers";
import LoadingSvg from "../../../_components/LoadingSvg/index";

const TermsAndConditionsPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [termsConditionData, setTermsConditionData] = useState({
    id: 1,
    title1: "",
    small_desc: "",
    title2: "",
    image: "",
    content: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setTermsConditionData, termsConditionData);
  };

  const handleEditorChange = (content) => {
    setTermsConditionData((prev) => ({
      ...prev,
      content: content,
    }));
  };

  const fetchDataFromAPI = () => {
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/page/terms-and-condition/details",
      setTermsConditionData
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
          Terms And Conditions Page
        </h1>
        <form
          onSubmit={(e) =>
            handleFormDataSubmit({
              event: e,
              API_PATH: "/admin/page/terms-and-condition/details/update",
              FORM_OBJECT: termsConditionData,
              LOADING_MSG: "Updating Terms & Conditions...",
              isRefetchRequired: true,
              fetchUpdatedDataFromAPI: fetchDataFromAPI,
            })
          }
        >
          {/* ================ Terms Condition Hero Section ================ */}

          <div className="bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">
              Terms And Conditions Hero Section
            </h2>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title1"
                value={termsConditionData?.title1}
                onChange={handleChange}
                placeholder="Page Heading"
                label="Page Heading*"
                className="mb-6"
                required={true}
              />
              <TextAreaComponent
                name={`small_desc`}
                value={termsConditionData?.small_desc}
                onChange={handleChange}
                placeholder="enter description"
                label="Page Description*"
                required
                rows={4}
                className="w-full mb-4"
              />

              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={termsConditionData?.image}
                  onImageSelect={(url) =>
                    setTermsConditionData((prev) => ({
                      ...prev,
                      image: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ================ Terms Of Use Section ================ */}

          <div className="bg-white mt-4 p-6 rounded-lg shadow-md w-full">
            <div className="w-full">
              <h2 className="text-xl font-semibold">Terms Of Use Section</h2>
            </div>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title2"
                value={termsConditionData?.title2}
                onChange={handleChange}
                placeholder="Page Heading"
                label="Page Heading*"
                className="mb-6"
                required={true}
              />

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Page Content*
                </label>
                <TextEditorComponent
                  content={termsConditionData?.content}
                  onChange={(value) => {
                    handleEditorChange(value);
                  }}
                />
              </div>
            </div>
          </div>

          {/* ====================== Terms Submit Button =================== */}

          <div className="bg-white mt-6 mb-6 p-4 border rounded-lg shadow-sm">
            <button
              type="submit"
              className="border rounded bg-blue-600 text-white px-5 py-2"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default TermsAndConditionsPage;
