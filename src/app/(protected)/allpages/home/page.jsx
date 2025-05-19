"use client";
import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config";
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
const RepeatableFieldGroup = dynamic(
  () =>
    import("../../../_components/RepeatableFieldGroup/RepeatableFieldGroup"),
  { ssr: false }
);
const HomePage = () => {
  const [homepageData, setHomepageData] = useState({
    title1: "",
    desc1: "",
    img1: "",
    title2: "",
    desc2: "",
    start_building_your_carrer_title: "",
    start_building_your_carrer_img: "",
    blog_list_title: "",
    review_heading: "",
    reviews: [],
  });

  const [isLoading, setIsLoading] = useState(true);

  // =============== Reviews Add Logic ====================

  const [reviewsData, setReviewsData] = useState([
    {
      id: Date.now(),
      review: "",
      isOpen: true,
    },
  ]);

  const handleAddFeatures = () => {
    setReviewsData([
      ...reviewsData,
      {
        id: Date.now(),
        review: "",
        isOpen: true,
      },
    ]);
  };

  const handleFeatureChange = (index, value, name, setter) => {
    setter((prev) =>
      prev?.map((item, i) => (i === index ? { ...item, [name]: value } : item))
    );
  };

  const handleRemoveSlide = (id) => {
    setReviewsData(reviewsData.filter((feature) => feature.id !== id));
  };

  // ================== fetching Data from API =================

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/page/home/details", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (response.status) {
        setHomepageData(response.data);
        setReviewsData(response.data.reviews);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  // ===================== calling api =======================
  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ==================== submit data =================

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    if (homepageData) {
      const {
        id: _id,
        updated_at: _updated_at,
        created_at: _created_at,
        ...homeDataRest
      } = homepageData;
      Object.entries(homeDataRest).forEach(([key, value]) => {
        if (key === "reviews") {
          const newARR = reviewsData.map((obj) => {
            const {
              id: _id,
              updated_at: _updated_at,
              created_at: _created_at,
              isOpen: _isOpen,
              ...reviewsDataRest
            } = obj;

            return reviewsDataRest.review;
          });
          formData.append(key, JSON.stringify(newARR));
        } else {
          formData.append(key, value);
        }
      });
    }
    const loadingToast = toast.loading("HomePage...");
    try {
      const response = await fetchWithAuthFormdata(
        "/admin/page/home/details/update",
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error("Network request error", { id: loadingToast });
    }
  };

  const handleChange = (e, setter, state) => {
    const { name, value } = e.target;
    setter({
      ...state,
      [name]: value,
    });
    console.log(homepageData);
  };

  if (isLoading) return <LoadingSvg />;
  return (
    <>
      <div className="w-full">
        <h1 className="text-3xl font-semibold mb-6">Homepage Details</h1>

        <form onSubmit={handleSubmit}>
          {/* ===================== Hero Section =================== */}

          <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
            <h2 className="text-xl font-semibold">Hero Section</h2>
            <div className="mt-4">
              <InputComponent
                name={`title1`}
                value={homepageData?.title1}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter Heading"
                label="Title Heading"
                required
                className="w-full mb-4"
              />

              <TextAreaComponent
                name={`desc1`}
                value={homepageData?.desc1}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter content"
                label="Title Content"
                required
                rows={8}
                className="w-full mb-4"
              />
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner
                </label>
                <ImageUploadButton
                  imageFile={homepageData?.img1}
                  onImageSelect={(url) =>
                    setHomepageData((prev) => ({
                      ...prev,
                      img1: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ===================== Home Explore =================== */}

          <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
            <h2 className="text-xl font-semibold">Home Explore Section</h2>
            <div className="mt-4">
              <InputComponent
                name={`title2`}
                value={homepageData?.title2}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter heading"
                label="Title Heading"
                required
                className="w-full mb-4"
              />

              <TextAreaComponent
                name={`desc2`}
                value={homepageData?.desc2}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter content"
                label="Content"
                required
                rows={8}
                className="w-full mb-4"
              />

              <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
                <h2 className="text-xl font-semibold">
                  Home Explore Tabs Name
                </h2>
                <div className="mt-4">
                  <InputComponent
                    name={`course_type_tag1`}
                    value={homepageData?.course_type_tag1}
                    onChange={(e) =>
                      handleChange(e, setHomepageData, homepageData)
                    }
                    placeholder="Enter heading"
                    label="Tab 1"
                    required
                    className="w-full mb-4"
                  />
                  <InputComponent
                    name={`course_type_tag2`}
                    value={homepageData?.course_type_tag2}
                    onChange={(e) =>
                      handleChange(e, setHomepageData, homepageData)
                    }
                    placeholder="Enter heading"
                    label="Tab 2"
                    required
                    className="w-full mb-4"
                  />
                  <InputComponent
                    name={`course_type_tag3`}
                    value={homepageData?.course_type_tag3}
                    onChange={(e) =>
                      handleChange(e, setHomepageData, homepageData)
                    }
                    placeholder="Enter heading"
                    label="Tab 3"
                    required
                    className="w-full mb-4"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ==================== Get Started =================== */}

          <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
            <h2 className="text-xl font-semibold">Get Started Section</h2>
            <div className="mt-4">
              <InputComponent
                name={`start_building_your_carrer_title`}
                value={homepageData?.start_building_your_carrer_title}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter heading"
                label="Get Started Heading"
                required
                className="w-full mb-4"
              />
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner
                </label>
                <ImageUploadButton
                  imageFile={homepageData?.start_building_your_carrer_img}
                  onImageSelect={(url) =>
                    setHomepageData((prev) => ({
                      ...prev,
                      start_building_your_carrer_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ===================== Blog Section =================== */}

          <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
            <h2 className="text-xl font-semibold">Blog Section</h2>
            <div className="mt-4">
              <InputComponent
                name={`blog_list_title`}
                value={homepageData?.blog_list_title}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter Heading"
                label="Title Heading"
                required
                className="w-full mb-4"
              />
            </div>
          </div>

          {/* ===================== HomePage Review Section =================== */}

          <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
            <h2 className="text-xl font-semibold">Hear From Our Learners</h2>
            <div className="mt-4">
              <InputComponent
                name={`review_heading`}
                value={homepageData?.review_heading}
                onChange={(e) => handleChange(e, setHomepageData, homepageData)}
                placeholder="Enter Heading"
                label="Title Heading"
                required
                className="w-full mb-4"
              />
            </div>
          </div>

          {/* ================ Homepage Reviews Repeaters ============ */}
          <RepeatableFieldGroup
            sectionName={"Hear From Our Learners All Reviews"}
            featuresData={reviewsData}
            handleAddFeatures={handleAddFeatures}
            handleRemoveSlide={handleRemoveSlide}
            setFeaturesData={setReviewsData}
            handleFeatureChange={handleFeatureChange}
            isTextAreaComponentActive={true}
            isImageUploadButtonActive={false}
            textAreaName="review"
            inputLabel={["Review"]}
          />

          {/* ================= Homepage Submit Button ================ */}

          <div className="mb-6 p-4 border rounded-lg shadow-sm">
            <button
              type="submit"
              className="border rounded bg-blue-600 text-white px-5 py-2"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default HomePage;
