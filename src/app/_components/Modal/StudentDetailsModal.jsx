"use client";

import React, { useEffect, useState } from "react";
import InputComponent from "../Input/InputComponent";
import TextAreaComponent from "../Input/TextAreaComponent";
import { fetchWithAuth } from "../../_services/config";
import { formatedDate } from "../../_utils/utils";
import { IoMdCloseCircle } from "react-icons/io";
import toast from "react-hot-toast";

const StudentDetailsModal = ({
  isOpen,
  onCancel,
  title,
  apiPath,
  isFetchDataActive,
}) => {
  const [formNewData, setFormNewData] = useState({});

  useEffect(() => {
    if (!isFetchDataActive) return;

    const fetchDataFromAPI = async () => {
      try {
        const response = await fetchWithAuth(apiPath, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (response.status) {
          setFormNewData(response.data);
        } else {
          toast.error(response.message || "Failed to fetch data");
        }
      } catch (err) {
        toast.error("Something went wrong");
        console.log(err);
      }
    };

    fetchDataFromAPI();
  }, [isFetchDataActive, apiPath]);

  if (!isOpen) return null;

  const sharedInputProps = {
    readOnly: true,
    className: "lg:col-span-1",
    type: "text",
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="relative bg-white p-6 rounded-lg shadow-lg w-3/4">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>

        <div className="grid lg:grid-cols-2 gap-4">
          <InputComponent
            {...sharedInputProps}
            name="student_name"
            value={formNewData?.student_name || ""}
            label="Student Name"
            placeholder="Student name"
          />
          <InputComponent
            {...sharedInputProps}
            name="student_email"
            value={formNewData?.student_email || ""}
            label="Student Email"
            placeholder="Student email"
          />

          <InputComponent
            {...sharedInputProps}
            name="phone"
            value={`${formNewData?.calling_code}-${formNewData?.phone}` || ""}
            label="Phone Number"
            placeholder="Phone number"
          />

          <InputComponent
            {...sharedInputProps}
            name="created_at"
            value={formatedDate(formNewData?.created_at || "")}
            label="Contacted On"
            placeholder="Contacted on"
          />
          <InputComponent
            {...sharedInputProps}
            name="course_name"
            value={formNewData?.course_dtls?.course_name || ""}
            label="Course Name"
            placeholder="Course name"
            className="lg:col-span-2"
          />
          <TextAreaComponent
            name="message"
            value={formNewData?.message || ""}
            label="Message"
            placeholder="Banner description"
            rows={6}
            readOnly
            className="lg:col-span-2"
          />
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="absolute top-0 right-0 bg-red-600 text-white p-2 rounded hover:bg-red-700"
        >
          <IoMdCloseCircle size={30} />
        </button>
      </div>
    </div>
  );
};

export default StudentDetailsModal;
