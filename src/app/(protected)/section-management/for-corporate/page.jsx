"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import dynamic from "next/dynamic";
import LoadingSvg from "../../../_components/LoadingSvg";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  {
    ssr: false,
  }
);
const TextEditorComponent = dynamic(
  () => import("../../../_components/Input/TextEditorComponent"),
  {
    ssr: false,
  }
);

import useFormHandlers from "@/app/hooks/useFormHandlers";

const ForCorporate = () => {
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [isLoading, setIsLoading] = useState(false);
  const [forCorporateData, setforCorporateData] = useState({
    title: "",
    content: "",
    image: "",
  });
  const handleChange = (e) => {
    handleFormChange(e, setforCorporateData, forCorporateData);
  };

  const handleEditorChange = (content, label) => {
    setforCorporateData((prev) => ({
      ...prev,
      [label]: content,
    }));
  };

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/section/for-corporates/details",
      setforCorporateData
    );

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;

  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-8">For Corporate Section</h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== For Corporate Section =================== */}
          <form
            action="#"
            onSubmit={(e) =>
              handleFormDataSubmit({
                event: e,
                API_PATH: "/admin/section/for-corporates/details/update",
                FORM_OBJECT: forCorporateData,
                LOADING_MSG: "Updating For Corporate...",
                isRefetchRequired: true,
                fetchUpdatedDataFromAPI: fetchDataFromAPI,
              })
            }
          >
            {/* ===================== For Corporate Title Section =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">
                For Corporate Hero Section
              </h2>
              <div className="mt-4">
                <InputComponent
                  name={`title`}
                  value={forCorporateData?.title}
                  onChange={handleChange}
                  placeholder="Enter Title Heading..."
                  label="Title Heading*"
                  required
                  className="w-full mb-4"
                />
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description*
                </label>
                <TextEditorComponent
                  content={`${forCorporateData?.content}`}
                  onChange={(value) => {
                    handleEditorChange(value, "content");
                  }}
                />

                <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Banner Image
                  </label>
                  <ImageUploadButton
                    imageFile={forCorporateData?.image}
                    onImageSelect={(url) =>
                      setforCorporateData((prev) => ({
                        ...prev,
                        image: url,
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* ================= For Corporate Submit Button ================ */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm">
              <button
                type="submit"
                className="border rounded bg-blue-600 text-white px-5 py-2"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForCorporate;
