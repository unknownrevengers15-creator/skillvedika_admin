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

const JobAssistanceProgram = () => {
  const jobAssistanceProgramArr = [1, 2, 3, 4, 5, 6];
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [jobAssistanceProgramData, setjobAssistanceProgramData] = useState({
    title: "",
    short_desc: "",
    lebel1: "",
    content1: "",
    icon1: "",
    lebel2: "",
    content2: "",
    icon2: "",
    lebel3: "",
    content3: "",
    icon3: "",
    lebel4: "",
    content4: "",
    icon4: "",
    lebel5: "",
    content5: "",
    icon5: "",
    lebel6: "",
    content6: "",
    icon6: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setjobAssistanceProgramData, jobAssistanceProgramData);
  };

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/section/job-assistance-program/details",
      setjobAssistanceProgramData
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
          Job Assistance Program Section
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== Job Assistance Program Section =================== */}
          <form
            action="#"
            onSubmit={(e) =>
              handleFormDataSubmit({
                event: e,
                API_PATH:
                  "/admin/section/job-assistance-program/details/update",
                FORM_OBJECT: jobAssistanceProgramData,
                LOADING_MSG: "Updating Job Assitance Program...",
                isRefetchRequired: true,
                fetchUpdatedDataFromAPI: fetchDataFromAPI,
              })
            }
          >
            {/* ===================== Job Assistance ProgramTitle Section =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">
                Job Assistance Program Hero Section
              </h2>
              <div className="mt-4">
                <InputComponent
                  name={`title`}
                  value={jobAssistanceProgramData?.title}
                  onChange={handleChange}
                  placeholder="Enter Heading"
                  label="Title Heading"
                  required
                  className="w-full mb-4"
                />

                <TextAreaComponent
                  name={`short_desc`}
                  value={jobAssistanceProgramData?.short_desc}
                  onChange={handleChange}
                  placeholder="Enter description"
                  label="Title Description"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
              </div>
            </div>

            {/* ====================== Program Boxes ========================= */}

            {jobAssistanceProgramArr?.map((_, index) => {
              const boxLebelTitle = `lebel${index + 1}`;
              const boxLebelContent = `content${index + 1}`;
              return (
                <div
                  key={index}
                  className="mb-6 p-4 border rounded-lg shadow-sm bg-white"
                >
                  <h2 className="text-xl font-semibold">
                    Job Assistance Program {index + 1}
                  </h2>
                  <div className="accordion-body mt-4">
                    <InputComponent
                      value={jobAssistanceProgramData[boxLebelTitle]}
                      onChange={handleChange}
                      name={boxLebelTitle}
                      placeholder="Enter Program Title..."
                      label={`Program  Title`}
                      required
                      className="w-full mb-4"
                    />

                    <TextAreaComponent
                      name={boxLebelContent}
                      value={jobAssistanceProgramData[boxLebelContent]}
                      onChange={handleChange}
                      placeholder="Enter content"
                      label="Program Descriptions"
                      required
                      rows={4}
                      className="w-full mb-4"
                    />

                    <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Icon Image
                      </label>
                      <ImageUploadButton
                        imageFile={`${
                          jobAssistanceProgramData[`icon${index + 1}`]
                        }`}
                        onImageSelect={(url) =>
                          setjobAssistanceProgramData((prev) => ({
                            ...prev,
                            [`icon${index + 1}`]: url,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* ================= Job Assistance Program Submit Button ================ */}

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

export default JobAssistanceProgram;
