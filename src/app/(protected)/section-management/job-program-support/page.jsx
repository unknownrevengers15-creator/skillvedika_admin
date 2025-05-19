"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
import LoadingSvg from "../../../_components/LoadingSvg";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  {
    ssr: false,
  }
);
import useFormHandlers from "@/app/hooks/useFormHandlers";
const JobProgramSupport = () => {
  const jobProgramSupportArr = [1, 2, 3];
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [isLoading, setIsLoading] = useState(false);
  const [jobProgramSupportData, setJobProgramSupportData] = useState({
    title: "",
    desc: "",
    lebel1: "",
    lebel2: "",
    lebel3: "",
    image: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setJobProgramSupportData, jobProgramSupportData);
  };

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/section/job-program-support/details",
      setJobProgramSupportData
    );

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;
  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-8">
          Job Program Support Section
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== Job Program Support Section =================== */}
          <form
            action="#"
            onSubmit={(e) =>
              handleFormDataSubmit({
                event: e,
                API_PATH: "/admin/section/job-program-support/details/update",
                FORM_OBJECT: jobProgramSupportData,
                LOADING_MSG: "Updating Job Program Support...",
                isRefetchRequired: true,
                fetchUpdatedDataFromAPI: fetchDataFromAPI,
              })
            }
          >
            {/* ===================== Job Program Support Title Section =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">
                Job Program Support Hero Section
              </h2>
              <div className="mt-4">
                <InputComponent
                  name={`title`}
                  value={jobProgramSupportData?.title}
                  onChange={handleChange}
                  placeholder="Enter Title Heading..."
                  label="Title Heading*"
                  required
                  className="w-full mb-4"
                />

                <TextAreaComponent
                  name={`desc`}
                  value={jobProgramSupportData?.desc}
                  onChange={handleChange}
                  placeholder="Enter description"
                  label="Title Description*"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
                <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Job Program Support Banner Image
                  </label>
                  <ImageUploadButton
                    imageFile={jobProgramSupportData?.image}
                    onImageSelect={(url) =>
                      setJobProgramSupportData((prev) => ({
                        ...prev,
                        image: url,
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* ====================== Payment Types  ========================= */}
            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl mb-6 font-semibold">Payment Types</h2>
              {jobProgramSupportArr?.map((_, index) => {
                const boxLebelTitle = `lebel${index + 1}`;
                return (
                  <div
                    key={"paymentBox" + index}
                    className="mb-6 p-4 border rounded-lg shadow-sm bg-white"
                  >
                    <div className="accordion-body mt-2">
                      <InputComponent
                        value={jobProgramSupportData[boxLebelTitle]}
                        onChange={handleChange}
                        name={boxLebelTitle}
                        placeholder="enter payment type..."
                        label={`Payment Type ${index + 1}*`}
                        required
                        className="w-full mb-2"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            {/* ================= Job Program Support Submit Button ================ */}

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

export default JobProgramSupport;
