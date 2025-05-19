"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
import LoadingSvg from "../../../_components/LoadingSvg";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);

import useFormHandlers from "@/app/hooks/useFormHandlers";

const KeyFeatures = () => {
  const featureBoxArr = [1, 2, 3, 4];
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [isLoading, setIsLoading] = useState(false);
  const [keyFeaturesData, setKeyFeaturesData] = useState({
    title: "",
    desc: "",
    desc_image: "",
    lebel1: "",
    content1: "",
    lebel2: "",
    content2: "",
    lebel3: "",
    content3: "",
    lebel4: "",
    content4: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setKeyFeaturesData, keyFeaturesData);
  };

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/section/key-feature/details",
      setKeyFeaturesData
    );

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;

  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-8">Key Features Section</h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== Feature Section =================== */}
          <form
            action="#"
            onSubmit={(e) =>
              handleFormDataSubmit({
                event: e,
                API_PATH: "/admin/section/key-feature/details/update",
                FORM_OBJECT: keyFeaturesData,
                LOADING_MSG: "Updating Key Features...",
                isRefetchRequired: true,
                fetchUpdatedDataFromAPI: fetchDataFromAPI,
              })
            }
          >
            {/* ===================== Key Feature Title Section =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">
                Key Feature Hero Section
              </h2>
              <div className="mt-4">
                <InputComponent
                  name={`title`}
                  value={keyFeaturesData?.title}
                  onChange={handleChange}
                  placeholder="Enter Heading"
                  label="Title Heading"
                  required
                  className="w-full mb-4"
                />

                <TextAreaComponent
                  name={`desc`}
                  value={keyFeaturesData?.desc}
                  onChange={handleChange}
                  placeholder="Enter description"
                  label="Title Description"
                  required
                  rows={8}
                  className="w-full mb-4"
                />

                <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Banner
                  </label>
                  <ImageUploadButton
                    imageFile={keyFeaturesData?.desc_image}
                    onImageSelect={(url) =>
                      setKeyFeaturesData((prev) => ({
                        ...prev,
                        desc_image: url,
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* ====================== Feature Boxes ========================= */}

            {featureBoxArr?.map((_, index) => {
              const boxLebelTitle = `lebel${index + 1}`;
              const boxLebelContent = `content${index + 1}`;
              return (
                <div
                  key={index}
                  className="mb-6 p-4 border rounded-lg shadow-sm bg-white"
                >
                  <h2 className="text-xl font-semibold">
                    Key Feature Box {index + 1}
                  </h2>
                  <div className="accordion-body mt-4">
                    <InputComponent
                      value={keyFeaturesData[boxLebelTitle]}
                      onChange={handleChange}
                      name={boxLebelTitle}
                      placeholder="Enter Feature Title..."
                      label={`Feature  Title`}
                      required
                      className="w-full mb-4"
                    />

                    <TextAreaComponent
                      name={boxLebelContent}
                      value={keyFeaturesData[boxLebelContent]}
                      onChange={handleChange}
                      placeholder="Enter content"
                      label="Feature Descriptions"
                      required
                      rows={4}
                      className="w-full mb-4"
                    />

                    <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Key Feateure icon
                      </label>
                      <ImageUploadButton
                        imageFile={keyFeaturesData[`lebel${index + 1}_image`]}
                        onImageSelect={(url) =>
                          setKeyFeaturesData((prev) => ({
                            ...prev,
                            [`lebel${index + 1}_image`]: url,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* ================= Key Features Submit Button ================ */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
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

export default KeyFeatures;
