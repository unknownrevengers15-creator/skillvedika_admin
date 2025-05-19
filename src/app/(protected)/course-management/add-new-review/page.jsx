"use client";

import { useEffect, useState } from "react";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config"; // Import the fetch method
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import RepeatableFieldGroup from "../../../_components/RepeatableFieldGroup/RepeatableFieldGroup";
import { useRouter } from "next/navigation";
import LoadingSvg from "../../../_components/LoadingSvg";
const Select = dynamic(() => import("react-select"), { ssr: false });

const NewCourseReview = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [formNewData, setFormNewData] = useState({
    id: 1,
    course_id: 1,
    reviews: [],
  });

  const [courseOptions, setCourseOptions] = useState([]);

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
    fetchCourseNameDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =============== FAQ Add Logic ====================

  const [reviewData, setReviewData] = useState([
    {
      id: Date.now(),
      review: "",
      isOpen: true,
    },
  ]);

  const handleAddFeatures = () => {
    setReviewData([
      ...reviewData,
      {
        id: Date.now(),
        review: "",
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
    setReviewData(reviewData.filter((feature) => feature.id !== id));
  };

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
      if (key === "reviews") {
        const newreviewData = reviewData.map((reviewObj) => {
          const { review } = reviewObj;
          return review;
        });
        formData.append("review", JSON.stringify(newreviewData));
      } else {
        formData.append(key, JSON.stringify(value));
      }
    });

    const loadingToast = toast.loading("Review Section...");
    try {
      const response = await fetchWithAuthFormdata("/admin/course/review/add", {
        method: "POST",
        body: formData,
      });
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
        router.push("/course-management/all-course-reviews");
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
        <h1 className="text-3xl font-semibold mb-6">Add New Course Review</h1>
        {/* ==================== Hear From Our Learners Section =================== */}

        <div className="mt-6 p-4 border rounded-lg shadow-sm bg-white">
          <form action="#" onSubmit={handleSubmit}>
            <h2 className="text-xl font-semibold">
              Hear From Our Learners Section
            </h2>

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

            {/* ==================== Write Review  =================== */}
            <RepeatableFieldGroup
              sectionName={"Course Review"}
              featuresData={reviewData}
              handleAddFeatures={handleAddFeatures}
              handleRemoveSlide={handleRemoveSlide}
              setFeaturesData={setReviewData}
              handleFeatureChange={handleFeatureChange}
              textAreaName={"review"}
              isTextAreaComponentActive={true}
              inputLabel={["Review"]}
            />

            {/* ==================== Submit Review  =================== */}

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

export default NewCourseReview;
