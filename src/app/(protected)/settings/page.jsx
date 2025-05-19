"use client";

import { useState, useEffect } from "react";
import { fetchWithAuthFormdata } from "../../_services/config";
import { toast } from "react-hot-toast";
import InputComponent from "../../_components/Input/InputComponent";
import { getCookie, setCookie } from "cookies-next";
import TextAreaComponent from "../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
import { FaEyeSlash, FaRegEye } from "react-icons/fa6";
import LoadingSvg from "../../_components/LoadingSvg";
const ImageUploadButton = dynamic(
  () => import("../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
import useFormHandlers from "@/app/hooks/useFormHandlers";
const SettingsPage = () => {
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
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
    handleFormChange(e, setSettingFormData, settingFormData);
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

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/setting/details",
      setSettingFormData
    );

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;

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

      <form
        onSubmit={(e) =>
          handleFormDataSubmit({
            event: e,
            API_PATH: "/admin/setting/details/update",
            FORM_OBJECT: settingFormData,
            LOADING_MSG: "Updating Settings...",
            isRefetchRequired: true,
            fetchUpdatedDataFromAPI: fetchDataFromAPI,
          })
        }
      >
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
