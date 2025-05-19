"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../_components/Input/InputComponent";
import Image from "next/image";

const AddCategoryModal = ({
  isOpen,
  onSubmit,
  onUpdate,
  onCancel,
  onGalleryOpen,
  initialData = null,
  title = "Add Category",
  submitText = "Add",
  cancelText = "Close",
  onAddCategory = null,
  onUplodedImage = "",
}) => {
  const [formData, setFormData] = useState({
    categoryName: "",
    categoryImage: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData((prevData) => ({
        ...prevData, // Preserve any user modifications
        ...initialData, // Ensure existing data is set initially
      }));
    }
  }, [initialData]); // Runs only when initialData changes

  useEffect(() => {
    if (onAddCategory?.path) {
      setFormData((prevData) => ({
        ...prevData, // Keep the existing categoryName and other fields
        categoryImage: onAddCategory.path, // Only update the categoryImage
      }));
    }
  }, [onAddCategory]); // Runs only when onAddCategory changes

  useEffect(() => {
    if (onUplodedImage) {
      setFormData((prevData) => ({
        ...prevData, // Keep the existing categoryName and other fields
        categoryImage: onUplodedImage, // Only update the categoryImage
      }));
    }
  }, [onUplodedImage]); // Runs only when onAddCategory changes

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.categoryName) {
      alert("Please fill out all fields");
      return;
    }

    if (initialData) {
      onUpdate(formData); // Call onUpdate for editing
    } else {
      onSubmit(formData); // Call onSubmit for adding
    }

    // Reset form after submission
    setFormData({ categoryName: "", categoryImage: "" });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">
          {initialData ? "Edit Category" : title}
        </h2>
        <div className="space-y-4">
          <InputComponent
            type="text"
            name="categoryName"
            value={formData.categoryName}
            onChange={handleChange}
            placeholder="Category Name"
            label="Category Name"
          />
          <div className="flex justify-between items-center">
            <InputComponent
              type="text"
              name="categoryImage"
              value={formData.categoryImage}
              placeholder="Add Category Image URL"
              label="Category Image"
              className="w-full"
              readOnly={true}
            />
            {formData.categoryImage && (
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + formData.categoryImage}
                width={60}
                height={60}
                alt="Picture of the author"
                className="ml-2 rounded-md"
              />
            )}
          </div>
          <button
            onClick={onGalleryOpen}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Choose Image
          </button>
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
          >
            {cancelText}
          </button>

          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            {initialData ? "Update" : submitText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCategoryModal;
