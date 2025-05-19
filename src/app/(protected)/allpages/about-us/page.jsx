"use client";
import { useState, useEffect } from "react";
import InputComponent from "@/app/_components/Input/InputComponent";
import TextAreaComponent from "@/app/_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("@/app/_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
const TextEditorComponent = dynamic(
  () => import("@/app/_components/Input/TextEditorComponent"),
  { ssr: false }
);

import useFormHandlers from "@/app/hooks/useFormHandlers";
import LoadingSvg from "@/app/_components/LoadingSvg/index";
const AboutPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [aboutFormData, setAboutFormData] = useState({
    title1: "",
    small_desc: "",
    small_desc_img: "",
    title2: "",
    content: "",
    content_image: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setAboutFormData, aboutFormData);
  };

  const handleEditorChange = (content) => {
    setAboutFormData((prev) => ({
      ...prev,
      content: content,
    }));
  };

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/page/about-us/details",
      setAboutFormData
    );

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;

  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-6">About Page</h1>
        <form
          action={"#"}
          onSubmit={(e) =>
            handleFormDataSubmit({
              event: e,
              API_PATH: "/admin/page/about-us/details/update",
              FORM_OBJECT: aboutFormData,
              LOADING_MSG: "Updating About Us...",
              isRefetchRequired: true,
              fetchUpdatedDataFromAPI: fetchDataFromAPI,
            })
          }
        >
          {/* ======================== About Hero Section ===================== */}

          <div className="bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">About Hero Section</h2>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title1"
                value={aboutFormData?.title1}
                onChange={handleChange}
                placeholder="Banner Heading"
                label="Banner Heading*"
                className="mb-6"
                required={true}
              />
              <TextAreaComponent
                name={`small_desc`}
                value={aboutFormData?.small_desc}
                onChange={handleChange}
                placeholder="Banner Content"
                label="Banner Content*"
                required
                rows={4}
                className="w-full mb-4"
              />
              <div className="mb-6  py-5 ">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={aboutFormData?.small_desc_img}
                  onImageSelect={(url) =>
                    setAboutFormData((prev) => ({
                      ...prev,
                      small_desc_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ======================== About Section ======================= */}

          <div className="bg-white mt-4 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">About Section</h2>

            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title2"
                value={aboutFormData?.title2}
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
                  content={aboutFormData?.content}
                  onChange={handleEditorChange}
                />
              </div>

              <div className="mb-6 py-5 ">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={aboutFormData?.content_image}
                  onImageSelect={(url) =>
                    setAboutFormData((prev) => ({
                      ...prev,
                      content_image: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ====================== About Submit Button =================== */}

          <div className="mb-6 px-6 mt-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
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

export default AboutPage;
