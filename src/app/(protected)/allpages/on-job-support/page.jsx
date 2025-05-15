"use client";
import React, { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config"; // Import the fetch method
import { toast } from "react-hot-toast";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const TextEditorComponent = dynamic(() =>
  import("../../../_components/Input/TextEditorComponent")
);
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);

const CorporateTraining = () => {
  const [formNewData, setFormNewData] = useState({
    sec1_title: "sec1_title",
    sec1_desc: "sec1_desc",
    sec1_img: "uploads/CMS/17464439799402_download1.jpg",
    sec2_title: "",
    sec2_content: "sec2_content",
    sec2_img: "uploads/CMS/17464439795806_free_webinar2.jpg",
    sec3_title: "",
    sec3_content: "sec3_content",
    sec3_img: "uploads/CMS/17464439796068_laravel3.jpg",
    sec4_heading: "sec4_heading",
    sec4_point1_lebel: "sec4_point1_lebel",
    sec4_point1_desc: "sec4_point1_desc",
    sec4_point1_img: "uploads/CMS/17464439796277_download1.jpg",
    sec4_point2_lebel: "sec4_point2_lebel",
    sec4_point2_desc: "sec4_point2_desc",
    sec4_point2_img: "uploads/CMS/17464439796777_free_webinar2.jpg",
    sec4_point3_lebel: "sec4_point3_lebel",
    sec4_point3_desc: "sec4_point3_desc",
    sec4_point3_img: "uploads/CMS/17464439793940_laravel3.jpg",
    sec4_point4_lebel: "sec4_point4_lebel",
    sec4_point4_desc: "sec4_point4_desc",
    sec4_point4_img: "uploads/CMS/17464439798188_graduate4.jpg",
    sec4_point5_lebel: "sec4_point5_lebel",
    sec4_point5_desc: "sec4_point5_desc",
    sec4_point5_img: "uploads/CMS/17464439797677_laravel5.jpg",
    sec5_heading: "sec5_heading",
    sec5_point1_lebel: "sec5_point1_lebel",
    sec5_point1_desc: "sec5_point1_desc",
    sec5_point2_lebel: "sec5_point2_lebel",
    sec5_point2_desc: "sec5_point2_desc",
    sec5_point3_lebel: "sec5_point3_lebel",
    sec5_point3_desc: "sec5_point3_desc",
    sec5_point4_lebel: "sec5_point4_lebel",
    sec5_point4_desc: "sec5_point4_desc",
    sec6_title: "",
    sec6_content: "sec6_content",
    sec6_img: "uploads/CMS/17464439793834_snowflake.jpg",
    sec_ready_to_empower_workforce_title:
      "sec_ready_to_empower_workforce_title",
    sec_ready_to_empower_workforce_desc: "sec_ready_to_empower_workforce_desc",
    sec_ready_to_empower_workforce_img:
      "uploads/CMS/17464439799469_php image.jpg",
    sec_ready_to_empower_workforce_button_text: "Contact Us Today",
    created_at: "2025-05-05T10:24:06.000000Z",
    updated_at: "2025-05-05T11:19:39.000000Z",
  });
  const [isLoading, setIsLoading] = useState(false);

  // ==================== fetch data from api ======================

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        "/admin/page/on-job-support/details",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        setFormNewData(response?.data);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormNewData({
      ...formNewData,
      [name]: value,
    });
  };

  const handleEditorChange = (content, label) => {
    setFormNewData((prev) => ({
      ...prev,
      [label]: content,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const { id, updated_at, created_at, ...rest } = formNewData;
    Object.entries(rest).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const loadingToast = toast.loading("New Course Added...");
    try {
      const response = await fetchWithAuthFormdata(
        "/admin/page/on-job-support/details/update",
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
        <h1 className="text-3xl font-semibold mb-6">On Job Support</h1>
        <form action={"#"} onSubmit={handleSubmit}>
          {/* ==================== On Job Support Hero Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Hero Section</h2>
            <div className="w-full mt-4 ">
              {/* ==========================  Title & Description ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec1_title"
                  value={formNewData?.sec1_title}
                  onChange={handleChange}
                  placeholder="page title"
                  label="Page Title*"
                  className="mb-6"
                  required={true}
                />
                <TextAreaComponent
                  name={`sec1_desc`}
                  value={formNewData?.sec1_desc}
                  onChange={handleChange}
                  placeholder="Enter description"
                  label="Page Description*"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
              </div>
              {/* ========================== HeroSection Banner ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={formNewData?.sec1_img}
                  onImageSelect={(url) =>
                    setFormNewData((prev) => ({
                      ...prev,
                      sec1_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>
          {/* ====================  Real Time Industry Experts Section =================== */}

          <div className="mb-6 bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">
              Real Time Industry Experts Section
            </h2>
            <div className="w-full mt-4 ">
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec2_title"
                  value={formNewData?.sec2_title}
                  onChange={handleChange}
                  placeholder="title"
                  label="Title*"
                  className="mb-6"
                  required={true}
                />
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description*
                  </label>
                  <TextEditorComponent
                    content={formNewData?.sec2_content}
                    onChange={(value) => {
                      handleEditorChange(value, "sec2_content");
                    }}
                  />
                </div>
              </div>
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={formNewData?.sec2_img}
                  onImageSelect={(url) =>
                    setFormNewData((prev) => ({
                      ...prev,
                      sec2_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>
          {/* ==================== What is this For Section =================== */}

          <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
            <h2 className="text-xl font-semibold">What is this For Section</h2>
            <InputComponent
              type="text"
              name="sec3_title"
              value={formNewData?.sec3_title}
              onChange={handleChange}
              placeholder="content"
              label="Title*"
              className="mb-6"
              required={true}
            />
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content*
              </label>
              <TextEditorComponent
                content={formNewData?.sec3_content}
                onChange={(value) => {
                  handleEditorChange(value, "sec3_content");
                }}
              />
            </div>
            <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Banner Image
              </label>
              <ImageUploadButton
                imageFile={formNewData?.sec3_img}
                onImageSelect={(url) =>
                  setFormNewData((prev) => ({
                    ...prev,
                    sec3_img: url,
                  }))
                }
              />
            </div>
          </div>

          {/* ==================== How we Help Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">How we Help Section</h2>
            <div className="w-full mt-4 ">
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec4_heading"
                  value={formNewData?.sec4_heading}
                  onChange={handleChange}
                  placeholder="title"
                  label="Title*"
                  className="mb-6"
                  required={true}
                />

                {Array.from({ length: 5 }).map((_, index) => {
                  const lebel = `sec4_point${index + 1}_lebel`;
                  const desc = `sec4_point${index + 1}_desc`;
                  const img = `sec4_point${index + 1}_img`;
                  return (
                    <div
                      key={`sec4_point${index + 1}_div`}
                      className="w-full mt-4 p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4"
                    >
                      <h2 className="text-xl font-semibold">
                        Point {index + 1}
                      </h2>
                      <InputComponent
                        type="text"
                        name={`${lebel}`}
                        value={formNewData[`${lebel}`]}
                        onChange={handleChange}
                        placeholder="lebel"
                        label={`Lebel*`}
                        className="mb-6"
                        required={true}
                      />
                      <TextAreaComponent
                        name={`${desc}`}
                        placeholder="enter  content..."
                        value={formNewData[`${desc}`]}
                        onChange={handleChange}
                        label={`Description*`}
                        required
                        rows={8}
                        className="w-full mb-4"
                      />
                      <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Select Icon Image
                        </label>
                        <ImageUploadButton
                          imageFile={formNewData[`${img}`]}
                          onImageSelect={(url) =>
                            setFormNewData((prev) => ({
                              ...prev,
                              [img]: url,
                            }))
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== Our Process Section =================== */}

          <div className="bg-white mt-6 mb-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Our Process Section</h2>
            <div className="w-full mt-4 ">
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec5_heading"
                  value={formNewData?.sec5_heading}
                  onChange={handleChange}
                  placeholder="title"
                  label="Title*"
                  className="mb-6"
                  required={true}
                />
                {Array.from({ length: 4 }).map((_, index) => {
                  const lebel = `sec5_point${index + 1}_lebel`;
                  const desc = `sec5_point${index + 1}_desc`;
                  return (
                    <div
                      key={`sec5_point${index + 1}_div`}
                      className="w-full mt-4 p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4"
                    >
                      <h2 className="text-xl font-semibold">
                        Process {index + 1}
                      </h2>
                      <InputComponent
                        type="text"
                        name={`${lebel}`}
                        value={formNewData[`${lebel}`]}
                        onChange={handleChange}
                        placeholder="lebel"
                        label={`Lebel*`}
                        className="mb-6"
                        required={true}
                      />
                      <TextAreaComponent
                        name={`${desc}`}
                        placeholder="enter content..."
                        value={formNewData[`${desc}`]}
                        onChange={handleChange}
                        label={`Description*`}
                        required
                        rows={8}
                        className="w-full mb-4"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== Why Choose SkillVedika Section =================== */}

          <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
            <h2 className="text-xl font-semibold">
              Why Choose SkillVedika Section
            </h2>
            <InputComponent
              type="text"
              name="sec6_title"
              value={formNewData?.sec6_title}
              onChange={handleChange}
              placeholder="title"
              label="Title*"
              className="mb-6"
              required={true}
            />

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content*
              </label>
              <TextEditorComponent
                content={formNewData?.sec6_content}
                onChange={(value) => {
                  handleEditorChange(value, "sec6_content");
                }}
              />
            </div>
            <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Banner Image
              </label>
              <ImageUploadButton
                imageFile={formNewData?.sec6_img}
                onImageSelect={(url) =>
                  setFormNewData((prev) => ({
                    ...prev,
                    sec6_img: url,
                  }))
                }
              />
            </div>
          </div>

          {/* ==================== Ready To Empower You WorkForce Section =================== */}

          <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Ready to Empower Section</h2>
            <div className="p-6 mb-6 mt-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <InputComponent
                type="text"
                name="sec_ready_to_empower_workforce_title"
                value={formNewData?.sec_ready_to_empower_workforce_title}
                onChange={handleChange}
                placeholder="empower workforce title...."
                label="Title*"
                className="mb-6"
                required={true}
              />
              <InputComponent
                type="text"
                name="sec_ready_to_empower_workforce_button_text"
                value={formNewData?.sec_ready_to_empower_workforce_button_text}
                onChange={handleChange}
                placeholder="button text...."
                label="Button Text*"
                className="mb-6"
                required={true}
              />
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description*
                </label>
                <TextEditorComponent
                  content={formNewData?.sec_ready_to_empower_workforce_desc}
                  onChange={(value) => {
                    handleEditorChange(
                      value,
                      "sec_ready_to_empower_workforce_desc"
                    );
                  }}
                />
              </div>
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={formNewData?.sec_ready_to_empower_workforce_img}
                  onImageSelect={(url) =>
                    setFormNewData((prev) => ({
                      ...prev,
                      sec_ready_to_empower_workforce_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ====================== Submit Button =====================*/}

          <div className="mb-6 bg-white mt-6 p-4 border rounded-lg shadow-md">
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
    </>
  );
};

export default CorporateTraining;
