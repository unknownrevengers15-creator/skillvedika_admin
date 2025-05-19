"use client";

import React, { useEffect, useState } from "react";
import InputComponent from "../Input/InputComponent";
import { fetchWithAuth } from "../../_services/config";
import toast from "react-hot-toast";

const GlobalAddFeildModal = ({
  isOpen,
  title,
  label,
  cancelText = `Close`,
  onCancel,
  fieldName,
  apiPath,
  isFetchDataActive,
  reFetchListingPage,
}) => {
  const [formNewData, setFormNewData] = useState({
    [fieldName]: "",
  });

  const fetchDataFromAPI = async () => {
    try {
      const response = await fetchWithAuth(apiPath, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setFormNewData(response.data);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    }
  };

  useEffect(() => {
    if (isFetchDataActive) {
      fetchDataFromAPI();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormNewData({
      ...formNewData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("For Corporate Section...");
    try {
      const response = await fetchWithAuth(apiPath, {
        method: "POST",
        body: formNewData,
      });
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
        onCancel();
        reFetchListingPage();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error("Network request error", { id: loadingToast });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <form onSubmit={handleSubmit}>
          <InputComponent
            type="text"
            name={fieldName}
            value={formNewData?.[fieldName] ?? ""}
            onChange={handleChange}
            placeholder={`${label} `}
            label={`${label}* `}
            className="mb-6"
            required={true}
          />
          <div className="flex gap-3 items-center">
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              {cancelText}
            </button>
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
  );
};

export default GlobalAddFeildModal;
