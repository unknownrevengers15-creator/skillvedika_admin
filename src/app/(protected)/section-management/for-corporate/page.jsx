"use client";

import React, { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config";
import { toast } from "react-hot-toast";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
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

const forCorporate = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [forCorporateData, setforCorporateData] = useState({
    title: "",
    content: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setforCorporateData({
      ...forCorporateData,
      [name]: value,
    });
  };

  const handleEditorChange = (content, label) => {
    setforCorporateData((prev) => ({
      ...prev,
      [label]: content,
    }));
  };

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        "/admin/section/for-corporates/details",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        setforCorporateData(response.data);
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
    formData.append("title", forCorporateData?.title);
    formData.append("content", forCorporateData?.content);
    formData.append("image", forCorporateData?.image);

    const loadingToast = toast.loading("For Corporate Section...");
    try {
      const response = await fetchWithAuthFormdata(
        "/admin/section/for-corporates/details/update",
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
        <h1 className="text-3xl font-semibold mb-8">For Corporate Section</h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== For Corporate Section =================== */}
          <form action="#" onSubmit={handleSubmit}>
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

                <TextAreaComponent
                  name={`content`}
                  value={forCorporateData?.content}
                  onChange={handleChange}
                  placeholder="Enter description"
                  label="Title Description*"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Content*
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

export default forCorporate;
