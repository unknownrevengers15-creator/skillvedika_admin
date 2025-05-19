"use client";

import { useState, useEffect } from "react";
import { Dialog, Tab } from "@headlessui/react";
import toast from "react-hot-toast";
import { fetchWithAuth, fetchWithAuthFormdata } from "../../_services/config";
import Image from "next/image";

const GalleryModal = ({ isOpen, onClose, onSelectImage, onUploadImage }) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    try {
      const response = await fetchWithAuth("/images/get-images", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (response.success) {
        setImages(response.result);
        setLoading(false);
      } else {
        setImages([]);
        setLoading(false);
        toast.error(response.message);
      }
    } catch (error) {
      setLoading(false);
      toast.error(error);
    }
  };

  // Fetch images from API on component mount
  useEffect(() => {
    fetchImages();
  }, []);

  const handelSelectImage = (item) => {
    onSelectImage(item);
  };

  // Handle Image Upload
  const handleImageUpload = async (event) => {
    const loadingUploadToast = toast.loading("Uploading image...");
    const imageFiles = event.target.files;

    if (!imageFiles.length) return; // Ensure files exist

    const imageFile = imageFiles[0]; // Only handling single file upload

    // Allowed image types
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    const maxSize = 5 * 1024 * 1024; // 2MB size limit

    // Check file type
    if (!allowedTypes.includes(imageFile.type)) {
      toast.error("Invalid file type. Only JPG, PNG, GIF, and WEBP allowed.", {
        id: loadingUploadToast,
      });
      return;
    }

    // Check file size
    if (imageFile.size > maxSize) {
      toast.error("File size exceeds 5MB limit.", { id: loadingUploadToast });
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const response = await fetchWithAuthFormdata("/images/upload", {
        method: "POST",
        body: formData,
      });

      if (response.success) {
        toast.success(response.message, { id: loadingUploadToast });
        fetchImages();
        onUploadImage(response.result);
      } else {
        toast.error(response.message, { id: loadingUploadToast });
      }
    } catch (error) {
      toast.error("Error uploading image.", { id: loadingUploadToast });
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
    >
      <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full p-6">
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-xl font-semibold text-gray-800">Image Gallery</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-red-500 focus:outline-none text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Tabs */}
        <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
          <Tab.List className="flex space-x-4 mt-4 border-b pb-2">
            <Tab
              className={({ selected }) =>
                selected
                  ? "font-semibold text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "text-gray-500 hover:text-blue-600 pb-1"
              }
            >
              Upload Image
            </Tab>
            <Tab
              className={({ selected }) =>
                selected
                  ? "font-semibold text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "text-gray-500 hover:text-blue-600 pb-1"
              }
            >
              Gallery
            </Tab>
          </Tab.List>

          <Tab.Panels className="mt-4">
            {/* Upload Image Tab */}
            <Tab.Panel>
              <div className="flex flex-col space-y-4">
                <p className="text-gray-600">Upload your image here.</p>
                <input
                  onChange={handleImageUpload}
                  type="file"
                  className="border border-gray-300 p-2 rounded-md"
                />
                {/* You can add the upload functionality here */}
              </div>
            </Tab.Panel>

            {/* Gallery Tab */}
            <Tab.Panel>
              {loading ? (
                <div className="flex justify-center items-center h-60 w-full">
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
              ) : images.length > 0 ? (
                <div className="grid grid-cols-4 gap-4 mt-6 max-h-96 overflow-y-auto">
                  {images.map((item) => (
                    <div
                      key={item.id}
                      className="relative group cursor-pointer"
                      onClick={() => handelSelectImage(item)}
                    >
                      <Image
                        src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${item.path}`}
                        alt={`Uploaded ${item.id}`}
                        width={40}
                        height={40}
                        className="w-full h-40 object-cover rounded-lg shadow-lg"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center text-lg mt-10">
                  No images found.
                </p>
              )}
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </Dialog>
  );
};

export default GalleryModal;
