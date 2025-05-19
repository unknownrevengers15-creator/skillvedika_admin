"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../../_services/config";
import LoadingSvg from "@/app/_components/LoadingSvg";
const Select = dynamic(() => import("react-select"), { ssr: false });
const RepeatableFieldGroup = dynamic(
  () =>
    import("../../../../_components/RepeatableFieldGroup/RepeatableFieldGroup"),
  { ssr: false }
);

const EditFAQPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [formNewData, setFormNewData] = useState({
    id: 1,
    course_id: 1,
    faqs: [],
  });

  const [courseOptions, setCourseOptions] = useState([]);

  const params = useParams();
  const courseFAQID = params["course-id"];

  const fetchCourseFAQDetails = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/course/faq/update/${courseFAQID}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.status === true) {
        setFormNewData(response.data);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to fetch course faq details.");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // ================== Fetching Course Name ===================

  const fetchCourseNameDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/course-listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        const courseNameFromAPI = response.data.map((courseNameObj) => {
          const courseNameObject = {
            id: courseNameObj.id,
            value: courseNameObj.course_name,
            label: courseNameObj.course_name,
          };
          return courseNameObject;
        });
        setCourseOptions(courseNameFromAPI);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseFAQDetails();
    fetchCourseNameDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const newFAQdata = formNewData.faqs.map((faqObj) => {
      faqObj.id = Math.random();
      faqObj.isOpen = true;
      return faqObj;
    });
    setFaqData(newFAQdata);
    setSelectedCourse(
      courseOptions.find((course) => course.id === formNewData.course_id)
    );
  }, [formNewData, courseOptions]);

  // =============== FAQ Add Logic ====================

  const [faqData, setFaqData] = useState([
    {
      id: Date.now(),
      question: "",
      answer: "",
      isOpen: true,
    },
  ]);

  const handleAddFeatures = () => {
    setFaqData([
      ...faqData,
      {
        id: Date.now(),
        question: "",
        answer: "",
        isOpen: true,
      },
    ]);
  };

  const handleFeatureChange = (index, value, name, setter) => {
    setter((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [name]: value } : item))
    );
  };

  const handleRemoveSlide = (id) => {
    setFaqData(faqData.filter((feature) => feature.id !== id));
  };

  const [selectedCourse, setSelectedCourse] = useState("");

  const handleSelect = (selectedCourse) => {
    setSelectedCourse(selectedCourse);
    setFormNewData({
      ...formNewData,
      course_id: selectedCourse.id,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const {
      id: _id,
      created_at: _created_at,
      updated_at: _updated_at,
      ...rest
    } = formNewData;
    Object.entries(rest).forEach(([key, value]) => {
      if (key === "faqs") {
        const newFAQData = faqData.map((faqObj) => {
          const { id: _id, isOpen: _isOpen, ...rest } = faqObj;
          return rest;
        });

        formData.append(key, JSON.stringify(newFAQData));
      } else {
        formData.append(key, value);
      }
    });

    const loadingToast = toast.loading("FAQ Section...");
    try {
      const response = await fetchWithAuthFormdata(
        `/admin/course/faq/update/${courseFAQID}`,
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
        router.push("/course-management/all-course-faq");
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error("Network request error", { id: loadingToast });
    }
  };

  if (isLoading) return <LoadingSvg />;

  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-6">Add New Course FAQ</h1>
        {/* ==================== FAQ Section =================== */}

        <div className="mt-6 p-4 border rounded-lg shadow-sm bg-white">
          <form action="#" onSubmit={handleSubmit}>
            <h2 className="text-xl font-semibold">FAQ Section</h2>

            {/* ==================== Select Course Name =================== */}

            <div className="mt-4">
              <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
                <h2 className="text-xl font-semibold mb-6">
                  Select Course Name
                </h2>
                <div className="w-full">
                  <Select
                    options={courseOptions}
                    value={selectedCourse}
                    onChange={handleSelect}
                    placeholder="Search and select..."
                    isSearchable
                    required
                  />
                </div>
              </div>
            </div>

            {/* ==================== Write FAQ  =================== */}
            <RepeatableFieldGroup
              sectionName={"Frequently Asked Questions"}
              featuresData={faqData}
              handleAddFeatures={handleAddFeatures}
              handleRemoveSlide={handleRemoveSlide}
              setFeaturesData={setFaqData}
              handleFeatureChange={handleFeatureChange}
              isInputComponentActive={true}
              isTextEditorComponentActive={true}
              textEditorInputFeild="answer"
              textEditorInputFeildLabel={"Answer*"}
              inputComponentLabel={"Question"}
              inputFeild1={"question"}
              inputLabel={["FAQ"]}
            />

            {/* ==================== Submit FAQ  =================== */}

            <div className="mb-6 mt-6 p-4 border rounded-lg shadow-sm">
              <button
                type="submit"
                className={`bg-blue-500 text-white py-3 px-10 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={isLoading} // Disable button if loading
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditFAQPage;
