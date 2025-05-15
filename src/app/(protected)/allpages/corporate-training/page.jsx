"use client";
import React, { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import {
  fetchWithAuth,
  fetchWithAuthFormdata,
} from "../../../_services/config"; // Import the fetch method
import { toast } from "react-hot-toast";
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
const TextEditorComponent = dynamic(() =>
  import("../../../_components/Input/TextEditorComponent")
);
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);

const RepeatableFieldGroup = dynamic(
  () =>
    import("../../../_components/RepeatableFieldGroup/RepeatableFieldGroup"),
  { ssr: false }
);

const CorporateTraining = () => {
  const [formPageContentData, setFormPageContentData] = useState({
    sec1_title: "",
    sec1_desc: "",
    sec1_img: "",
    sec2_title1: "",
    sec2_title2: "",
    sec2_desc: "",
    sec2_img: "",
    sec_portfolio_title: "",
    sec_portfolio_small_desc: "",
    sec_portfolio_option1_lebel: "",
    sec_portfolio_option1_desc: "",
    sec_portfolio_option1_img: "",
    sec_portfolio_option2_lebel: "",
    sec_portfolio_option2_desc: "",
    sec_portfolio_option2_img: "",
    sec_portfolio_option3_lebel: "",
    sec_portfolio_option3_desc: "",
    sec_portfolio_option3_img: "",
    sec_portfolio_option4_lebel: "",
    sec_portfolio_option4_desc: "",
    sec_portfolio_option4_img: "",
    sec_portfolio_option5_lebel: "",
    sec_portfolio_option5_desc: "",
    sec_portfolio_option5_img: "",
    sec_portfolio_option6_lebel: "",
    sec_portfolio_option6_desc: "",
    sec_portfolio_option6_img: "",
    sec_corporate_training_title: "",
    sec_corporate_training_small_desc: "",
    sec_corporate_training_sec1_img: "",
    sec_corporate_training_sec1_content: "",
    sec_corporate_training_sec2_img: "",
    sec_corporate_training_sec2_content: "",
    sec_talent_development_title: "",
    sec_talent_development_small_desc: "",
    sec_talent_development_div1_lebel: "",
    sec_talent_development_div1_desc: "",
    sec_talent_development_div2_lebel: "",
    sec_talent_development_div2_desc: "",
    sec_talent_development_div3_lebel: "",
    sec_talent_development_div3_desc: "",
    sec_talent_development_div4_lebel: "",
    sec_talent_development_div4_desc: "",
    sec_talent_development_div5_lebel: "",
    sec_talent_development_div5_desc: "",
    sec_talent_development_div6_lebel: "",
    sec_talent_development_div6_desc: "",
    sec_ready_to_empower_workforce_title: "",
    sec_ready_to_empower_workforce_desc: "",
    sec_ready_to_empower_workforce_img: "",
    sec_ready_to_empower_workforce_button_text: "",
    hr_professional_faqs_heading: "",
  });

  // ========================== fetching Corporate Training Data ==================

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/page/corporate-training", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setFormPageContentData(response?.data?.page_content);
        const faqDATA = response?.data?.hr_professional_faqs;
        const newFAQDATA = faqDATA?.map((faq, index) => {
          const faqObj = {
            id: Date.now() + index,
            question: faq?.question,
            answer: faq?.answer,
            isOpen: false,
          };
          return faqObj;
        });
        setFAQData(newFAQDATA);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
  }, []);

  const [isLoading, setIsLoading] = useState(false);

  const [FAQData, setFAQData] = useState([
    {
      id: Date.now(),
      question: "",
      answer: "",
      isOpen: true,
    },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormPageContentData({
      ...formPageContentData,
      [name]: value,
    });
  };

  const handleAddFeatures = () => {
    setFAQData([
      ...FAQData,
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
    setFAQData(FAQData.filter((feature) => feature.id !== id));
  };

  const handleEditorChange = (content, label) => {
    setFormPageContentData((prev) => ({
      ...prev,
      [label]: content,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    const { id, updated_at, created_at, ...rest } = formPageContentData;
    Object.entries(rest).forEach(([key, value]) => {
      formData.append(key, value);
    });
    const faqDATA = FAQData.map((faq) => {
      const faqFinalObj = {
        question: faq.question,
        answer: faq.answer,
      };
      return faqFinalObj;
    });

    formData.append("hr_professional_faqs", JSON.stringify(faqDATA));

    const loadingToast = toast.loading(" Corporate Training Data Updated...");
    try {
      const response = await fetchWithAuthFormdata(
        "/admin/page/corporate-training/details/update",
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
        <h1 className="text-3xl font-semibold mb-6">Corporate Training</h1>
        <form onSubmit={handleSubmit}>
          {/* ==================== Corporate Training Hero Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Hero Section</h2>
            <div className="w-full mt-4 ">
              {/* ==========================  Title & Description ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec1_title"
                  value={formPageContentData?.sec1_title}
                  onChange={handleChange}
                  placeholder="Course Name"
                  label="Page Title*"
                  className="mb-6"
                  required={true}
                />
                <TextAreaComponent
                  name={`sec1_desc`}
                  value={formPageContentData?.sec1_desc}
                  onChange={handleChange}
                  placeholder="Enter content"
                  label="Page Description*"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
              </div>
              {/* ========================== HeroSection Banner ======================== */}

              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={formPageContentData[`sec1_img`]}
                  onImageSelect={(url) =>
                    setFormPageContentData((prev) => ({
                      ...prev,
                      [`sec1_img`]: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>
          {/* ==================== Empower Your WorkForce Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">
              Empower Your Workforce Section
            </h2>
            <div className="w-full mt-4 ">
              {/* ==========================  Title & Description ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec2_title1"
                  value={formPageContentData?.sec2_title1}
                  onChange={handleChange}
                  placeholder="empower title"
                  label="Empower Title*"
                  className="mb-6"
                  required={true}
                />
                <InputComponent
                  type="text"
                  name="sec2_title2"
                  value={formPageContentData?.sec2_title2}
                  onChange={handleChange}
                  placeholder="enter subtitle"
                  label="Empower SubTitle*"
                  className="mb-6"
                  required={true}
                />
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Empower Your WorkForce Description*
                  </label>
                  <TextEditorComponent
                    content={formPageContentData?.sec2_desc}
                    onChange={(value) => {
                      handleEditorChange(value, "sec2_desc");
                    }}
                  />
                </div>
              </div>
              {/* ========================== HeroSection Banner ======================== */}
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={formPageContentData?.sec2_img}
                  onImageSelect={(url) =>
                    setFormPageContentData((prev) => ({
                      ...prev,
                      sec2_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>
          {/* ==================== Portfolio Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Portfolio Section</h2>
            <div className="w-full mt-4 ">
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec_portfolio_title"
                  value={formPageContentData?.sec_portfolio_title}
                  onChange={handleChange}
                  placeholder="portfolio title"
                  label="Portfolio Title*"
                  className="mb-6"
                  required={true}
                />

                <TextAreaComponent
                  name={`sec_portfolio_small_desc`}
                  placeholder="enter portfolio small desc..."
                  value={formPageContentData?.sec_portfolio_small_desc}
                  onChange={handleChange}
                  label="Portfolio Description*"
                  required
                  rows={6}
                  className="w-full mb-4"
                />

                {Array.from({ length: 6 }).map((_, index) => {
                  const lebel = `sec_portfolio_option${index + 1}_lebel`;
                  const desc = `sec_portfolio_option${index + 1}_desc`;
                  const img = `sec_portfolio_option${index + 1}_img`;
                  return (
                    <div
                      key={`sec_portfolio_option${index + 1}_div`}
                      className="w-full mt-4 p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4"
                    >
                      <h2 className="text-xl font-semibold">
                        Portfolio Training {index + 1}
                      </h2>
                      <InputComponent
                        type="text"
                        name={`${lebel}`}
                        value={formPageContentData[`${lebel}`]}
                        onChange={handleChange}
                        placeholder="Course Name"
                        label={`Lebel*`}
                        className="mb-6"
                        required={true}
                      />
                      <TextAreaComponent
                        name={`${desc}`}
                        placeholder="enter course content..."
                        value={formPageContentData[`${desc}`]}
                        onChange={handleChange}
                        label={`Description*`}
                        required
                        rows={8}
                        className="w-full mb-4"
                      />
                      <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Select Icon Image
                        </label>
                        <ImageUploadButton
                          imageFile={formPageContentData[`${img}`]}
                          onImageSelect={(url) =>
                            setFormPageContentData((prev) => ({
                              ...prev,
                              [img]: url,
                            }))
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== SkillVedika Advantage Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">
              Advantage Corporate Training Section
            </h2>
            <div className="w-full mt-4 ">
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec_corporate_training_title"
                  value={formPageContentData?.sec_corporate_training_title}
                  onChange={handleChange}
                  placeholder="Corporate training title"
                  label="Title*"
                  className="mb-6"
                  required={true}
                />
                <TextAreaComponent
                  name={`sec_corporate_training_small_desc`}
                  value={formPageContentData?.sec_corporate_training_small_desc}
                  onChange={handleChange}
                  placeholder="Enter corporate training desc"
                  label="Description*"
                  required
                  rows={8}
                  className="w-full mb-4"
                />
                {Array.from({ length: 2 }).map((_, index) => {
                  const content = `sec_corporate_training_sec${
                    index + 1
                  }_content`;
                  const img = `sec_corporate_training_sec${index + 1}_img`;
                  return (
                    <div
                      key={`sec_corporate_training_sec${index + 1}_div`}
                      className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4"
                    >
                      <h2 className="text-xl font-semibold">
                        Advantage Training Section {index + 1}
                      </h2>
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Training Content*
                        </label>
                        <TextEditorComponent
                          content={formPageContentData[`${content}`]}
                          onChange={(value) => {
                            handleEditorChange(value, `${content}`);
                          }}
                        />
                      </div>
                      <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Select Banner Image
                        </label>
                        <ImageUploadButton
                          imageFile={formPageContentData[`${img}`]}
                          onImageSelect={(url) =>
                            setFormPageContentData((prev) => ({
                              ...prev,
                              [img]: url,
                            }))
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== Talent Development Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">
              Talent Development Section
            </h2>
            <div className="w-full mt-4 ">
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <InputComponent
                  type="text"
                  name="sec_talent_development_title"
                  value={formPageContentData?.sec_talent_development_title}
                  onChange={handleChange}
                  placeholder="talent development title"
                  label="Title*"
                  className="mb-6"
                  required={true}
                />

                <TextAreaComponent
                  name={`sec_talent_development_small_desc`}
                  placeholder="enter talent development desc..."
                  value={formPageContentData?.sec_talent_development_small_desc}
                  onChange={handleChange}
                  label="Description*"
                  required
                  rows={6}
                  className="w-full mb-4"
                />

                {Array.from({ length: 6 }).map((_, index) => {
                  const lebel = `sec_talent_development_div${index + 1}_lebel`;
                  const desc = `sec_talent_development_div${index + 1}_desc`;
                  return (
                    <div
                      key={`sec_talent_development_div${index + 1}_div`}
                      className="w-full mt-4 p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4"
                    >
                      <h2 className="text-xl font-semibold">
                        Point{index + 1}
                      </h2>
                      <InputComponent
                        type="text"
                        name={`${lebel}`}
                        value={formPageContentData[`${lebel}`]}
                        onChange={handleChange}
                        placeholder="Course Name"
                        label={`Lebel*`}
                        className="mb-6"
                        required={true}
                      />
                      <TextAreaComponent
                        name={`${desc}`}
                        placeholder="enter course content..."
                        value={formPageContentData[`${desc}`]}
                        onChange={handleChange}
                        label={`Description*`}
                        required
                        rows={8}
                        className="w-full mb-4"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* ================ FAQ Section ============ */}
          <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Frequently Asked Question</h2>
            <div className="p-6 mb-6 mt-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <InputComponent
                type="text"
                name="hr_professional_faqs_heading"
                value={formPageContentData?.hr_professional_faqs_heading}
                onChange={handleChange}
                placeholder="enter faq title here...."
                label="FAQ Title*"
                className="mb-6"
                required={true}
              />
            </div>
            <RepeatableFieldGroup
              sectionName={"Frequently Asked Question Section"}
              featuresData={FAQData}
              handleAddFeatures={handleAddFeatures}
              handleRemoveSlide={handleRemoveSlide}
              setFeaturesData={setFAQData}
              handleFeatureChange={handleFeatureChange}
              isInputComponentActive={true}
              isImageUploadButtonActive={false}
              isTextEditorComponentActive={true}
              textEditorInputFeild={`answer`}
              inputFeild1={"question"}
              inputLabel={["FAQ"]}
            />
          </div>

          {/* ==================== Empower  Section =================== */}

          <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Ready to Empower Section</h2>
            <div className="p-6 mb-6 mt-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <InputComponent
                type="text"
                name="sec_ready_to_empower_workforce_title"
                value={
                  formPageContentData?.sec_ready_to_empower_workforce_title
                }
                onChange={handleChange}
                placeholder="enter empower workforce title here...."
                label="Title*"
                className="mb-6"
                required={true}
              />
              <InputComponent
                type="text"
                name="sec_ready_to_empower_workforce_button_text"
                value={
                  formPageContentData?.sec_ready_to_empower_workforce_button_text
                }
                onChange={handleChange}
                placeholder="enter empower workforce button title here...."
                label="Button Text*"
                className="mb-6"
                required={true}
              />
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description*
                </label>
                <TextEditorComponent
                  content={
                    formPageContentData?.sec_ready_to_empower_workforce_desc
                  }
                  onChange={(value) => {
                    handleEditorChange(
                      value,
                      "sec_ready_to_empower_workforce_desc"
                    );
                  }}
                />
              </div>
              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Banner Image
                </label>
                <ImageUploadButton
                  imageFile={
                    formPageContentData?.sec_ready_to_empower_workforce_img
                  }
                  onImageSelect={(url) =>
                    setFormPageContentData((prev) => ({
                      ...prev,
                      sec_ready_to_empower_workforce_img: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* ====================== Submit Button =====================*/}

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
    </>
  );
};

export default CorporateTraining;
