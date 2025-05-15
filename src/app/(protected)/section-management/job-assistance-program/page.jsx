"use client";

import React, { useState, useEffect, useRef } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config"; // Import the fetch method
import { toast } from "react-hot-toast";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  {
    ssr: false,
  }
);

const JobAssistanceProgram = () => {
  const jobAssistanceProgramArr = [1, 2, 3, 4, 5, 6];
  const [isLoading, setIsLoading] = useState(false);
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
    const { name, value } = e.target;
    setjobAssistanceProgramData({
      ...jobAssistanceProgramData,
      [name]: value,
    });
  };

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        "/admin/section/job-assistance-program/details",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        setjobAssistanceProgramData(response.data);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false); // <- Move here
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    const { id, updated_at, created_at, ...rest } = jobAssistanceProgramData;

    Object.entries(rest).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const loadingToast = toast.loading("For Corporate Section...");
    try {
      const response = await fetchWithAuthFormdata(
        "/admin/section/job-assistance-program/details/update",
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error("Network request error", { id: loadingToast });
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
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-8">
          Job Assistance Program Section
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== Job Assistance Program Section =================== */}
          <form action="#" onSubmit={handleSubmit}>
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
