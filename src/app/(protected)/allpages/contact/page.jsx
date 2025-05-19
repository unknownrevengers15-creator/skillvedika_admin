"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
import useFormHandlers from "../../../hooks/useFormHandlers";
import LoadingSvg from "../../../_components/LoadingSvg/index";
const ContactPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [contactFormData, setContactFormData] = useState({
    title1: "",
    desc: "",
    desc_img: "",
    title2: "",
    email_label: "",
    email_address: "",
    phone_label: "",
    phone_no: "",
    location1_label: "",
    location1_address: "",
    location2_label: "",
    location2_address: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setContactFormData, contactFormData);
  };

  const fetchDataFromAPI = () => {
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/page/contact-us/details",
      setContactFormData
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
        <h1 className="text-3xl font-semibold mb-6">Contact Page</h1>
        <form
          action={"#"}
          onSubmit={(e) =>
            handleFormDataSubmit({
              event: e,
              API_PATH: "/admin/page/contact-us/details/update",
              FORM_OBJECT: contactFormData,
              LOADING_MSG: "Updating Contact Details...",
              isRefetchRequired: true,
              fetchUpdatedDataFromAPI: fetchDataFromAPI,
            })
          }
        >
          {/* ========================== Contact Hero Section ========================= */}

          <div className="bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Contact Hero Section</h2>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title1"
                value={contactFormData?.title1}
                onChange={handleChange}
                placeholder="Banner Heading"
                label="Banner Heading*"
                className="mb-6"
                required={true}
              />
              <TextAreaComponent
                name={`desc`}
                value={contactFormData?.desc}
                onChange={handleChange}
                placeholder="Banner description"
                label="Banner Description*"
                required
                rows={8}
                className="w-full mb-4"
              />

              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={contactFormData?.desc_img}
                  onImageSelect={(url) =>
                    setContactFormData((prev) => ({
                      ...prev,
                      desc_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ========================== Get In Touch Section ========================= */}

          <div className=" mt-6 bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">
              Get In Touch Heading Section
            </h2>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title2"
                value={contactFormData?.title2}
                onChange={handleChange}
                placeholder="section Heading"
                label="Section Heading*"
                className="mb-6"
                required={true}
              />
            </div>
          </div>

          {/* ========================== Contact Info Section ========================= */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <div className="w-full">
              <h2 className="text-xl font-semibold">Contact Details Section</h2>
            </div>
            <div className="w-full mt-4">
              <div className=" grid lg:grid-cols-2 items-center gap-4 ">
                <InputComponent
                  type="text"
                  name="phone_label"
                  value={contactFormData?.phone_label}
                  onChange={handleChange}
                  placeholder="phone label"
                  label="Phone Label*"
                  className="mb-6 lg:col-span-1"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="email_label"
                  value={contactFormData?.email_label}
                  onChange={handleChange}
                  placeholder="email label"
                  label="Email Label*"
                  className="mb-6 lg:col-span-1"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="phone_no"
                  value={contactFormData?.phone_no}
                  onChange={handleChange}
                  placeholder="phone number"
                  label="Phone Number*"
                  className="mb-6 lg:col-span-1"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="email_address"
                  value={contactFormData?.email_address}
                  onChange={handleChange}
                  placeholder="email"
                  label="Email ID*"
                  className="mb-6 lg:col-span-1"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="location1_label"
                  value={contactFormData?.location1_label}
                  onChange={handleChange}
                  placeholder="location1 label"
                  label="Location1 Label*"
                  className="mb-6 lg:col-span-2"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="location1_address"
                  value={contactFormData?.location1_address}
                  onChange={handleChange}
                  placeholder="location1 address"
                  label="Location1 Address*"
                  className="mb-6 lg:col-span-2"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="location2_label"
                  value={contactFormData?.location2_label}
                  onChange={handleChange}
                  placeholder="location2 address label"
                  label="Location2 Label*"
                  className="mb-6 lg:col-span-2"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="location2_address"
                  value={contactFormData?.location2_address}
                  onChange={handleChange}
                  placeholder="location2 address"
                  label="Location2 Address*"
                  className="mb-6 lg:col-span-2"
                  required={true}
                />
              </div>
            </div>
          </div>

          {/* ====================== Contact Submit Button =================== */}

          <div className=" bg-white mt-6 mb-6 p-4 border rounded-lg shadow-sm">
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

export default ContactPage;
