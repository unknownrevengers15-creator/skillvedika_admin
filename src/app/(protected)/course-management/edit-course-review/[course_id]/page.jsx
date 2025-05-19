"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../../_services/config";
import RepeatableFieldGroup from "../../../../_components/RepeatableFieldGroup/RepeatableFieldGroup";
import LoadingSvg from "../../../../_components/LoadingSvg";
const Select = dynamic(() => import("react-select"), { ssr: false });

const EditFAQPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [formNewData, setFormNewData] = useState({
    course_id: 1,
    course_name: "Mastering HTML & CSS",
    reviews: [],
  });

  const [reviewData, setReviewData] = useState([]);

  const [courseOptions, setCourseOptions] = useState([]);

  const params = useParams();

  const courseReviewID = params["course_id"];

  // ================== Fetching Category ===================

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

  // ================== Fetching Reviews ===================

  const fetchCourseReviewDetails = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/course/review/update/${courseReviewID}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status === true) {
        setFormNewData(response.data);
        const allReviewsArr = response?.data?.reviews?.map((review) => {
          const allReviews = {
            id: Math.random(),
            review: review,
            isOpen: true,
          };
          return allReviews;
        });
        setReviewData(allReviewsArr);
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

  // =============== Review Add Logic ====================

  useEffect(() => {
    fetchCourseNameDataFromAPI();
    fetchCourseReviewDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    setSelectedCourse(
      courseOptions.find((course) => course.id === formNewData.course_id)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviewData, courseOptions]);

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
      if (key === "reviews") {
        const newReviewData = reviewData.map((reviewObj) => {
          const { id: _id, isOpen: _isOpen, ...rest } = reviewObj;
          const review = rest?.review;
          return review;
        });

        formData.append("review", JSON.stringify(newReviewData));
      } else {
        formData.append(key, value);
      }
    });

    const loadingToast = toast.loading("reviews Section...");
    try {
      const response = await fetchWithAuthFormdata(
        `/admin/course/review/update/${courseReviewID}`,
        {
          method: "POST",
          body: formData,
        }
      );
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
        <h1 className="text-3xl font-semibold mb-6">Edit Course Review</h1>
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

            {/* ==================== Submit reviews  =================== */}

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
