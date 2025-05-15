"use client";

import React, { useState, useEffect } from "react";
import { fetchWithAuth, fetchWithAuthFormdata } from "../../_services/config";
import { toast } from "react-hot-toast";
import InputComponent from "../../_components/Input/InputComponent";
import { getCookie, setCookie } from "cookies-next";
import TextAreaComponent from "../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
import { FaEyeSlash, FaRegEye } from "react-icons/fa6";
const ImageUploadButton = dynamic(
  () => import("../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);

const SettingsPage = () => {
  const [isLoading, setIsLoading] = useState(true); // Loading state for fetching data
  const [settingFormData, setSettingFormData] = useState({});
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [userFormData, setUserFormData] = useState({
    name: "",
    email: "",
    new_password: "",
  });

  // Fetch user data from cookies when the component mounts
  useEffect(() => {
    const userData = getCookie("userData");
    if (userData) {
      try {
        const parsedData = JSON.parse(userData);
        setUserFormData({
          user_id: parsedData.user_id || 1,
          name: parsedData.name || "",
          email: parsedData.email || "",
          new_password: "",
        });
      } catch (error) {
        console.error("Error parsing user data from cookie:", error);
      }
    }
  }, []);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettingFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleAdminChange = (e) => {
    const { name, value } = e.target;
    setUserFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validateForm = () => {
    let formErrors = {};
    let isValid = true;
    if (
      userFormData.new_password.length > 0 &&
      userFormData.new_password.length < 6
    ) {
      formErrors.password = "Password must be at least 6 characters.";
      isValid = false;
    }
    setErrors(formErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingAdminToast = toast.loading("Saving Details...");
    const formData = new FormData();
    Object.entries(userFormData).forEach(([key, value]) => {
      formData.append(key, value);
    });
    if (validateForm()) {
      try {
        const response = await fetchWithAuthFormdata("/admin/change-profile", {
          method: "POST",
          body: formData,
        });
        if (response.status) {
          toast.success(response.message, { id: loadingAdminToast });

          // Update the cookie with new user data
          const updatedUserData = {
            id: userFormData.user_id,
            name: userFormData.name,
            email: userFormData.email,
            userType: "admin",
          };
          setCookie("userData", JSON.stringify(updatedUserData), {
            maxAge: 60 * 60 * 24 * 7,
          });
        } else {
          toast.error(response.message || "Failed to update profile.", {
            id: loadingAdminToast,
          });
        }
      } catch (error) {
        toast.error("An error occurred. Please try again.", {
          id: loadingAdminToast,
        });
        console.error("Error:", error);
      }
    } else {
      toast.error("Please fix the errors in the form.", {
        id: loadingAdminToast,
      });
    }
  };

  const fetchData = async () => {
    try {
      const response = await fetchWithAuth("/admin/setting/details");
      if (response.status) {
        setSettingFormData(response.data);
        setIsLoading(false);
      } else {
        toast.error(response.message);
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching data.");
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleSettingFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const { id, created_at, updated_at, ...rest } = settingFormData;

    Object.entries(rest).forEach(([key, value]) => {
      formData.append(key, value);
    });
    const loadingToast = toast.loading("Course Listing Section...");
    try {
      const response = await fetchWithAuthFormdata(
        "/admin/setting/details/update",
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
    <div>
      <h1 className="text-3xl font-semibold mb-8">Settings</h1>
      <div className="p-4 border rounded-lg shadow-md bg-white">
        <h2 className="text-lg font-medium mb-2">Admin Profile Update</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-4">
            <InputComponent
              type="text"
              name="name"
              value={userFormData?.name}
              onChange={handleAdminChange}
              placeholder="enter your name"
              label="Name*"
              required={true}
            />
            <InputComponent
              type="email"
              name="email"
              value={userFormData?.email}
              onChange={handleAdminChange}
              placeholder="Email"
              label="Email*"
              required={true}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-4">
            <div>
              <div className="flex items-center text-sm font-medium border text-gray-700 mb-1 border-gray-300  rounded-lg shadow-sm focus:outline-none py-1 px-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent ">
                <input
                  type={isPasswordVisible ? "text" : "password"}
                  name="new_password"
                  value={userFormData?.new_password}
                  onChange={handleAdminChange}
                  placeholder="Password"
                  required={true}
                  className="w-full py-1.5 outline-none "
                />
                {isPasswordVisible ? (
                  <FaRegEye
                    size={20}
                    onClick={() => setPasswordVisible(!isPasswordVisible)}
                  />
                ) : (
                  <FaEyeSlash
                    size={20}
                    onClick={() => setPasswordVisible(!isPasswordVisible)}
                  />
                )}
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mb-2">{errors?.password}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2 text-white rounded-lg bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Save
          </button>
        </form>
      </div>

      <form onSubmit={handleSettingFormSubmit}>
        {/* =========================== Website Controlls ========================== */}
        <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Website Controls</h2>
          <div className="w-full mt-4">
            <div className=" grid lg:grid-cols-2 items-center gap-4 ">
              <InputComponent
                type="text"
                name="title"
                value={settingFormData?.title}
                onChange={handleChange}
                placeholder="website title"
                label="Website Title*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="site_url"
                value={settingFormData?.site_url}
                onChange={handleChange}
                placeholder="website url"
                label="Website URL*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="google_analytics"
                value={settingFormData?.google_analytics}
                onChange={handleChange}
                placeholder="google analytics"
                label="Google Analytics*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="default_demo_video_url"
                value={settingFormData?.default_demo_video_url}
                onChange={handleChange}
                placeholder="default demo video url"
                label="Video URL*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="phone_no"
                value={settingFormData?.phone_no}
                onChange={handleChange}
                placeholder="phone number"
                label="Phone Number*"
                className="mb-6 lg:col-span-1"
                required={true}
              />
              <InputComponent
                type="text"
                name="email"
                value={settingFormData?.email}
                onChange={handleChange}
                placeholder="email"
                label="Email ID*"
                className="mb-6 lg:col-span-1"
                required={true}
              />
              <InputComponent
                type="text"
                name="location_1_address"
                value={settingFormData?.location_1_address}
                onChange={handleChange}
                placeholder="location1 address"
                label="Location1 Address*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="location_2_address"
                value={settingFormData?.location_2_address}
                onChange={handleChange}
                placeholder="location2 address"
                label="Location2 Address*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
            </div>
          </div>
        </div>

        {/* =============================== Footer Controlls ====================== */}

        <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
          <div className="w-full">
            <h2 className="text-xl font-semibold">Controls</h2>
          </div>
          <div className="w-full mt-4">
            <div className=" grid lg:grid-cols-2 items-center gap-4 ">
              <div className="lg:col-span-2">
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 border rounded-lg shadow-md bg-white">
                    <h2 className="text-lg font-medium mb-2">Select Logo</h2>
                    <div className="mb-6  py-5 ">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Header Logo
                      </label>
                      <ImageUploadButton
                        imageFile={settingFormData?.header_logo}
                        onImageSelect={(url) =>
                          setSettingFormData((prev) => ({
                            ...prev,
                            header_logo: url,
                          }))
                        }
                      />
                    </div>
                    <div className="mb-6  py-5 ">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Footer Logo
                      </label>
                      <ImageUploadButton
                        imageFile={settingFormData?.footer_logo}
                        onImageSelect={(url) =>
                          setSettingFormData((prev) => ({
                            ...prev,
                            footer_logo: url,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg shadow-md bg-white">
                    <h2 className="text-lg font-medium mb-2">Select Banner</h2>
                    <div className="mb-6  py-5 ">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Default Course Banner
                      </label>
                      <ImageUploadButton
                        imageFile={settingFormData?.default_course_image}
                        onImageSelect={(url) =>
                          setSettingFormData((prev) => ({
                            ...prev,
                            default_course_image: url,
                          }))
                        }
                      />
                    </div>
                    <div className="mb-6  py-5 ">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Select Default Blog Banner
                      </label>
                      <ImageUploadButton
                        imageFile={settingFormData?.default_blog_image}
                        onImageSelect={(url) =>
                          setSettingFormData((prev) => ({
                            ...prev,
                            default_blog_image: url,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
              <TextAreaComponent
                name={`footer_short_description`}
                value={settingFormData?.footer_short_description}
                onChange={handleChange}
                placeholder="footer short description"
                label="Footer Short Description*"
                required
                rows={4}
                className="lg:col-span-2 mb-4"
              />
              <InputComponent
                type="text"
                name="footer_copy_right"
                value={settingFormData?.footer_copy_right}
                onChange={handleChange}
                placeholder="copyright"
                label="CopyRight*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="facebook_url"
                value={settingFormData?.facebook_url}
                onChange={handleChange}
                placeholder="facebook url"
                label="Facebook URL*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="instagram_url"
                value={settingFormData?.instagram_url}
                onChange={handleChange}
                placeholder="instagram url"
                label="Instagram URL*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="linkedIn_url"
                value={settingFormData?.linkedIn_url}
                onChange={handleChange}
                placeholder="linkedin url"
                label="Linkedin URL*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
              <InputComponent
                type="text"
                name="youtube_url"
                value={settingFormData?.youtube_url}
                onChange={handleChange}
                placeholder="youtube url"
                label="Youtube URL*"
                className="mb-6 lg:col-span-2"
                required={true}
              />
            </div>
          </div>
        </div>

        {/* ====================== Setting Submit Button =================== */}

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
  );
};

export default SettingsPage;
