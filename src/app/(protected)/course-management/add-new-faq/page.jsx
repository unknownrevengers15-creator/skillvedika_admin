"use client";

import { useState } from "react";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config"; // Import the fetch method
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import RepeatableFieldGroup from "../../../_components/RepeatableFieldGroup/RepeatableFieldGroup";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoadingSvg from "../../../_components/LoadingSvg";
const Select = dynamic(() => import("react-select"), { ssr: false });

const NewBlogPage = () => {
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
        console.log(courseNameFromAPI);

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
    fetchCourseNameDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [selectedCourse, setSelectedCourse] = useState([]);

  const handleSelect = (selectedCourse) => {
    setSelectedCourse(selectedCourse);
    const courseValues = (selectedCourse || []).map((s) => s.id);
    setFormNewData({
      ...formNewData,
      course_id: courseValues,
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
        formData.append(key, JSON.stringify(value));
      }
    });

    const loadingToast = toast.loading("FAQ Section...");
    try {
      const response = await fetchWithAuthFormdata("/admin/course/faq/add", {
        method: "POST",
        body: formData,
      });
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
                    isMulti
                    options={courseOptions}
                    value={selectedCourse}
                    onChange={handleSelect}
                    placeholder="Search and select..."
                    classNamePrefix="react-select"
                    isSearchable
                    required
                  />
                </div>
                {selectedCourse.length > 0 && (
                  <div className="mt-4 text-sm text-gray-600 flex gap-2 items-center">
                    <strong>Selected Course:</strong>
                    <ul className="flex gap-2">
                      {selectedCourse.map((course, i) => (
                        <li className="font-bold" key={course.id}>
                          {course.label}
                          {i == selectedCourse.length - 1 ? "" : ","}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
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

export default NewBlogPage;
