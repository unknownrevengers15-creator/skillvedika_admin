"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../../_services/config";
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

  const [courseOptions, setCourseOptions] = useState([
    { id: 1, value: "Javascript", label: "Javascript" },
    { id: 2, value: "React", label: "React" },
    { id: 3, value: "NextJS", label: "NextJS" },
    { id: 4, value: "Html", label: "Html" },
    { id: 5, value: "Css", label: "Css" },
    { id: 6, value: "Figma", label: "Figma" },
  ]);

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
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseFAQDetails();
    fetchCourseNameDataFromAPI();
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
    const { id, created_at, updated_at, ...rest } = formNewData;
    Object.entries(rest).forEach(([key, value]) => {
      if (key === "faqs") {
        const newFAQData = faqData.map((faqObj) => {
          const { id, isOpen, ...rest } = faqObj;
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
