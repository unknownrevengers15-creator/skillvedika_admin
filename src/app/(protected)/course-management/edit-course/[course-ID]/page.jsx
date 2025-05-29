"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../../_services/config";
import { toast } from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";
import TextAreaComponent from "../../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
import LoadingSvg from "../../../../_components/LoadingSvg";

const TextEditorComponent = dynamic(
  () => import("../../../../_components/Input/TextEditorComponent"),
  { ssr: false }
);
const Select = dynamic(() => import("react-select"), { ssr: false });

const ImageUploadButton = dynamic(
  () => import("../../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);
const RepeatableFieldGroup = dynamic(
  () =>
    import("../../../../_components/RepeatableFieldGroup/RepeatableFieldGroup"),
  { ssr: false }
);
const UploadMuliImageInputPage = dynamic(
  () =>
    import("../../../../_components/UploadMultiImage/uploadMuliImageInputPage"),
  { ssr: false }
);

const EditCourse = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [courseOptions, setCourseOption] = useState([]);
  const [skillOptions, setSkillOptions] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedRating, setSelectedRating] = useState("");
  const [selectedDurationValue, setSelectedDurationValue] = useState("");
  const [formNewData, setFormNewData] = useState({
    category_id: 1,
    course_name: "",
    skills: [],
    demo_video_url: "",
    course_desc: "",
    course_overview: "",
    course_content: "",
    course_logo: "",
    rating: "",
    total_students_contacted: "",
    course_small_icon: "",
    status: 0,
    is_trending: 0,
    is_popular: 0,
    is_free: 0,
    duration_value: null || "",
    duration_unit: null || "",
    mete_title: "",
    meta_description: "",
    meta_keyword: "",
    course_curriculums: [
      {
        curriculum: "",
        curriculum_image: "",
      },
    ],
    course_topics: [
      {
        label: "",
        desc: "",
      },
    ],
  });

  // =============== Fetching Course Details ==============

  const fetchCourseDetails = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(`/admin/course/update/${courseID}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === true) {
        setFormNewData(response?.data);
        setSelectedRating(
          courseRating.find((r) => r.id === +response?.data?.rating)
        );
        setSelectedDurationValue(
          durationValueObj.find((r) => r.id == response?.data?.duration_unit)
        );
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to fetch course details.");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // ================== Fetching Skills ===================

  const fetchSkillDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/skill/listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        const skillFromAPI = response?.data?.data?.map((skillObj) => {
          const skillObject = {
            id: skillObj?.id,
            value: skillObj?.name,
            label: skillObj?.name,
          };
          return skillObject;
        });
        setSkillOptions(skillFromAPI);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  // ================== Fetching Category ===================

  const fetchCategoryDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/category/listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        const categoryFromAPI = response?.data?.data?.map((categoryObj) => {
          const categoryObject = {
            id: categoryObj?.id,
            value: categoryObj?.name,
            label: categoryObj?.name,
          };
          return categoryObject;
        });
        setCourseOption(categoryFromAPI);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const courseRating = [
    { id: 1, value: "1", label: "⭐ 1" },
    { id: 2, value: "2", label: "⭐ 2" },
    { id: 3, value: "3", label: "⭐ 3" },
    { id: 4, value: "4", label: "⭐ 4" },
    { id: 5, value: "5", label: "⭐ 5" },
  ];
  const durationValueObj = [
    { id: "year", value: "year", label: "year" },
    { id: "month", value: "month", label: "month" },
    { id: "week", value: "week", label: "week" },
    { id: "day", value: "day", label: "day" },
    { id: "hour", value: "hour", label: "hour" },
  ];

  // =============== curriculum Add Logic ====================

  const [courseIncludeData, setCourseIncludeData] = useState([
    {
      id: Date.now(),
      curriculum: "",
      image: "",
      isOpen: true,
    },
  ]);

  const handleFeatureChange = (index, value, name, setter) => {
    setter((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [name]: value } : item))
    );
  };

  // =============== coursetopic add logic ==================
  const [courseTopicArr, setCourseTopicArr] = useState([
    {
      id: Date.now(),
      isOpen: true,
      label: "",
      desc: "",
    },
  ]);

  const handleAddCourseTopic = () => {
    setCourseTopicArr((prev) => [
      ...prev,
      {
        id: Date.now(),
        isOpen: true,
        label: "",
        desc: "",
      },
    ]);
  };

  const handleRemoveCourseTopic = (id) => {
    setCourseTopicArr(courseTopicArr.filter((feature) => feature.id !== id));
  };

  const router = useRouter();
  const params = useParams();
  const courseID = params["course-ID"];

  // =================== handle Editor ====================

  const handleEditorChange = (content, label) => {
    setFormNewData((prev) => ({
      ...prev,
      [label]: content,
    }));
  };

  useEffect(() => {
    fetchCourseDetails();
    fetchSkillDataFromAPI();
    fetchCategoryDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setSelectedSkills(
      skillOptions.filter((skill) => formNewData?.skills.includes(skill.id))
    );
    setSelectedCourse(
      courseOptions.filter(
        (courseOption) => courseOption.id === formNewData.category_id
      )
    );
    setCourseTopicArr(formNewData.course_topics);
    setCourseIncludeData(formNewData.course_curriculums);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skillOptions, courseOptions]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormNewData({
      ...formNewData,
      [name]: value || "",
    });
  };

  const handleSelectGlobal = (setter, selectedCourse, formKey) => {
    setter(selectedCourse);
    setFormNewData({
      ...formNewData,
      [formKey]: selectedCourse.id,
    });
  };
  const handleSelectGlobal2 = (setter, selectedCourse, formKey) => {
    setter(selectedCourse);
    setFormNewData({
      ...formNewData,
      [formKey]: selectedCourse.value,
    });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormNewData((prev) => ({
      ...prev,
      [name]: +checked,
    }));
  };
  const handleStatusChange = (e) => {
    const { name, value } = e.target;
    setFormNewData({
      ...formNewData,
      [name]: +value,
    });
  };
  const checkboxOptions = [
    { name: "is_trending", label: "Tab 1" },
    { name: "is_popular", label: "Tab 2" },
    { name: "is_free", label: "Tab 3" },
  ];

  const [selectedSkills, setSelectedSkills] = useState([]);

  const handleSkillChange = (selectedOptions) => {
    setSelectedSkills(selectedOptions || []);
  };

  const [curriculum, setCurriculum] = useState([]);
  const [curriculumImage, setCurriculumImage] = useState([]);

  const handleCurriculum = (curriculum, image) => {
    setCurriculum(curriculum);
    setCurriculumImage(image);
  };

  // Handle form submission (Update product)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    const {
      id: _id,
      updated_at: _updated_at,
      created_at: _created_at,
      ...rest
    } = formNewData;
    Object.entries(rest).forEach(([key, value]) => {
      if (key === "skills") {
        formData.append(key, JSON.stringify(value));
      } else if (key === "course_curriculums") {
        const newFeatureDataArr = curriculumImage.map((_, index) => {
          const newCObj = {
            curriculum: curriculum[index],
            image: curriculumImage[index],
          };
          return newCObj;
        });

        formData.append("course_curriculum", JSON.stringify(newFeatureDataArr));
      } else if (key === "course_topics") {
        const newCourseTopicArr = courseTopicArr.map((courseTopicObj) => {
          const {
            id: _id,
            isOpen: _isOpen,
            course_id: _course_id,
            created_at: _created_at,
            updated_at: _updated_at,
            ...rest
          } = courseTopicObj;
          return rest;
        });
        formData.append(key, JSON.stringify(newCourseTopicArr));
      } else {
        formData.append(key, value);
      }
    });

    const loadingToast = toast.loading("New Course Added...");
    try {
      const response = await fetchWithAuthFormdata(
        `/admin/course/update/${courseID}`,
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
        router.push("/course-management/all-courses");
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error("Failed to update course.", { id: loadingToast });
      console.log(error);
    }
  };

  if (isLoading) return <LoadingSvg />;

  return (
    <div className="w-full min-h-screen">
      <h1 className="text-3xl font-semibold mb-8">Edit Course</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ==================== Meta Data Section =================== */}

        <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Course MetaData</h2>
          <div className="w-full mt-4">
            <InputComponent
              type="text"
              name="mete_title"
              value={formNewData?.mete_title}
              onChange={handleChange}
              placeholder="meta title"
              label="Meta Title*"
              className="mb-6"
              required={true}
            />
            <TextAreaComponent
              name={`meta_description`}
              placeholder="enter meta description"
              value={formNewData?.meta_description}
              onChange={handleChange}
              label="Meta Description*"
              required
              rows={8}
              className="w-full mb-4"
            />

            <InputComponent
              type="text"
              name="meta_keyword"
              value={formNewData?.meta_keyword}
              onChange={handleChange}
              placeholder="keyword1 , keyword2 , keyword3"
              label="Meta Keywords*"
              className="mb-6"
              required={true}
            />
          </div>
        </div>

        {/* ==================== Course Hero Section =================== */}

        <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Course Hero Section</h2>
          <div className="w-full mt-4">
            <InputComponent
              type="text"
              name="course_name"
              value={formNewData?.course_name}
              onChange={handleChange}
              placeholder="course name"
              label="Course Name*"
              className="mb-6"
              required={true}
            />
            <TextAreaComponent
              name={`course_desc`}
              value={formNewData?.course_desc}
              onChange={handleChange}
              placeholder="Enter content"
              label="Course Description*"
              required
              rows={8}
              className="w-full mb-4"
            />
            {/* ========================== Course Banner ======================== */}
            <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Course Banner Image
              </label>
              <ImageUploadButton
                imageFile={formNewData?.course_logo}
                onImageSelect={(url) =>
                  setFormNewData((prev) => ({
                    ...prev,
                    course_logo: url,
                  }))
                }
              />
            </div>
            {/* ========================== Course short Image Banner ======================== */}
            <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Course Small Icon Image
              </label>
              <ImageUploadButton
                imageFile={formNewData?.course_small_icon}
                onImageSelect={(url) =>
                  setFormNewData((prev) => ({
                    ...prev,
                    course_small_icon: url,
                  }))
                }
              />
            </div>
            {/* ========================== Select Skills ======================== */}

            <div className=" mb-6  px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <div className="mt-4">
                <div className="mb-6">
                  <h2 className="block text-sm font-medium text-gray-700 mb-1">
                    Select Skills*
                  </h2>
                  <div className="w-full">
                    <Select
                      isMulti
                      options={skillOptions}
                      value={selectedSkills}
                      onChange={handleSkillChange}
                      placeholder="Select course skills..."
                      className="text-black"
                      classNamePrefix="react-select"
                      isSearchable
                      required
                    />
                  </div>
                  {selectedSkills?.length > 0 && (
                    <div className="mt-4 text-sm text-gray-600 flex gap-2 items-center">
                      <strong>Selected Skills:</strong>
                      <ul className="flex gap-2">
                        {selectedSkills?.map((skill, i) => (
                          <li className="font-bold" key={skill.id}>
                            {skill.label}
                            {i == selectedSkills.length - 1 ? "" : ","}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ====================== Select Course Category =================== */}
            <div className=" mb-6  px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <div className="mt-2">
                <div className="mb-4">
                  <h2 className="block text-sm font-medium text-gray-700 mb-1">
                    Select Course Category*
                  </h2>
                  <div className="w-full">
                    <Select
                      options={courseOptions}
                      value={selectedCourse}
                      onChange={(e) =>
                        handleSelectGlobal(setSelectedCourse, e, "category_id")
                      }
                      placeholder="Search and select..."
                      isSearchable
                      required
                    />
                  </div>
                </div>
              </div>
              {/* ==================== Select Course Rating =================== */}

              <div className="mt-4">
                <div className="mb-4">
                  <h2 className="block text-sm font-medium text-gray-700 mb-1">
                    Select Course Rating*
                  </h2>
                  <div className="w-full">
                    <Select
                      options={courseRating}
                      value={selectedRating}
                      onChange={(e) =>
                        handleSelectGlobal(setSelectedRating, e, "rating")
                      }
                      placeholder="Search and select..."
                      isSearchable
                      required
                    />
                  </div>
                </div>
              </div>

              {/* ==================== Student Connected  =================== */}
              <InputComponent
                type="number"
                name="total_students_contacted"
                value={formNewData?.total_students_contacted}
                onChange={handleChange}
                placeholder="student connected already..."
                label="Total Student Connected*"
                className="mb-6"
                required={true}
              />
              {/* ==================== Duration Value =================== */}
              <InputComponent
                type="number"
                name="duration_value"
                value={formNewData?.duration_value}
                onChange={handleChange}
                placeholder="student connected already..."
                label="Course Duration*"
                className="mb-6"
                required={true}
              />
              {/* ==================== Duration Unit =================== */}
              <div className="mt-4">
                <div className="mb-4">
                  <h2 className="block text-sm font-medium text-gray-700 mb-1">
                    Select Course Duration Unit*
                  </h2>
                  <div className="w-full">
                    <Select
                      options={durationValueObj}
                      value={selectedDurationValue}
                      onChange={(e) =>
                        handleSelectGlobal2(
                          setSelectedDurationValue,
                          e,
                          "duration_unit"
                        )
                      }
                      placeholder="Search and select..."
                      isSearchable
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* ====================== Filter Course ======================= */}
            <div className=" p-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Filter Courses
              </h3>

              <div className="flex items-center gap-24  ">
                {checkboxOptions?.map((option) => (
                  <label
                    key={option.name}
                    className="flex items-center  cursor-pointer text-sm font-medium text-gray-700 mb-1"
                  >
                    <input
                      type="checkbox"
                      name={option.name}
                      checked={formNewData[option.name]}
                      onChange={handleCheckboxChange}
                      className="w-5 h-5 text-blue-600 rounded focus:ring-0 mr-3"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============ Course Include Curriculum Section ============== */}
        <UploadMuliImageInputPage
          curriculums={courseIncludeData}
          handleCurriculum={handleCurriculum}
        />
        {/* ==================== Course Overview Section =================== */}

        <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Course Overview Section</h2>
          <div className="p-6 mb-6 mt-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Overview*
              </label>
              <TextEditorComponent
                content={formNewData?.course_overview}
                onChange={(value) => {
                  handleEditorChange(value, "course_overview");
                }}
              />
            </div>

            <InputComponent
              type="text"
              name="demo_video_url"
              value={formNewData?.demo_video_url}
              onChange={handleChange}
              placeholder="enter video link here...."
              label="Course Video Link*"
              className="mb-6"
            />
          </div>
        </div>

        {/* ==================== Course Content Section =================== */}

        <div className="mt-6 p-6 border rounded-lg shadow-sm bg-white">
          <h2 className="text-xl font-semibold">Course Information Section</h2>
          <div className="w-full mt-4 p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course Content*
            </label>
            <TextEditorComponent
              content={formNewData?.course_content}
              onChange={(value) => {
                handleEditorChange(value, "course_content");
              }}
            />
          </div>
          {/* ======================= course topics ======================== */}
          <RepeatableFieldGroup
            sectionName={"Topic Wise Content Distribution"}
            featuresData={courseTopicArr}
            handleAddFeatures={handleAddCourseTopic}
            handleRemoveSlide={handleRemoveCourseTopic}
            setFeaturesData={setCourseTopicArr}
            handleFeatureChange={handleFeatureChange}
            isInputComponentActive={true}
            isTextEditorComponentActive={true}
            inputFeild1={"label"}
            textEditorInputFeild={"desc"}
            inputLabel={["Course Topic"]}
          />
        </div>

        {/* ====================== Select Dropdown =====================*/}
        <div className="mb-6 mt-6 bg-white p-6 rounded-lg shadow-md w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            name="status"
            value={formNewData?.status}
            onChange={handleStatusChange}
            required
            className="w-full px-2 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
        </div>

        {/* ====================== Submit New Course =====================*/}

        <div className="mb-6 bg-white mt-6 p-4 border rounded-lg shadow-md">
          <button
            type="submit"
            className={`bg-blue-500 text-white py-3 px-10 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCourse;
