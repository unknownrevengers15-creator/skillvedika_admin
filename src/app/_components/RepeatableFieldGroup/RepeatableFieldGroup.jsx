"use client";
import React from "react";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import InputComponent from "../Input/InputComponent";
import ImageUploadButton from "../ImageUploadButton/ImageUploadButton";
import TextEditorComponent from "../Input/TextEditorComponent";
import TextAreaComponent from "../Input/TextAreaComponent";

const RepeatableFieldGroup = ({
  featuresData,
  handleAddFeatures,
  handleRemoveSlide,
  setFeaturesData,
  sectionName,
  handleFeatureChange,
  isInputComponentActive,
  isImageUploadButtonActive,
  isTextEditorComponentActive,
  isTextAreaComponentActive,
  inputFeild1,
  textEditorInputFeild,
  inputImageValue,
  inputLabel,
  textAreaName,
  imageKeyName,
  textEditorInputFeildLabel,
  inputComponentLabel,
}) => {
  return (
    <div className="mt-6 p-6 border rounded-lg shadow-sm bg-white ">
      <h2 className="text-xl font-semibold">{sectionName}</h2>
      <div className="mt-4">
        {featuresData?.map((feature, index) => (
          <div
            key={feature.id + 1}
            className="p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4 "
          >
            <div
              className="accordion-header flex justify-between items-center cursor-pointer "
              onClick={() => {
                setFeaturesData(
                  featuresData?.map((s) => {
                    return s.id === feature.id
                      ? { ...s, isOpen: !s.isOpen }
                      : s;
                  })
                );
              }}
            >
              <span className="font-semibold">
                {inputLabel[0]} {index + 1}{" "}
              </span>
              {featuresData[index].isOpen ? (
                <IoIosArrowUp size={30} />
              ) : (
                <IoIosArrowDown size={30} />
              )}
            </div>

            {feature.isOpen && (
              <div className="accordion-body mt-4">
                {isInputComponentActive && (
                  <InputComponent
                    name={inputFeild1}
                    value={featuresData[index][inputFeild1]}
                    onChange={(e) =>
                      handleFeatureChange(
                        index,
                        e.target.value,
                        inputFeild1,
                        setFeaturesData
                      )
                    }
                    placeholder="enter course feature"
                    label={
                      inputComponentLabel ? inputComponentLabel : inputLabel[0]
                    }
                    required
                    className="w-full mb-4"
                  />
                )}
                {isTextEditorComponentActive && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {textEditorInputFeildLabel
                        ? textEditorInputFeildLabel
                        : "Details*"}
                    </label>
                    <TextEditorComponent
                      content={featuresData[index][textEditorInputFeild]}
                      onChange={(value) =>
                        handleFeatureChange(
                          index,
                          value,
                          textEditorInputFeild,
                          setFeaturesData
                        )
                      }
                    />
                  </div>
                )}

                {isTextAreaComponentActive && (
                  <TextAreaComponent
                    name={`small_desc`}
                    value={featuresData[index][textAreaName]}
                    onChange={(e) =>
                      handleFeatureChange(
                        index,
                        e.target.value,
                        textAreaName,
                        setFeaturesData
                      )
                    }
                    placeholder="enter...."
                    label={inputLabel[1]}
                    required
                    rows={4}
                    className="w-full mb-4"
                  />
                )}
                {isImageUploadButtonActive && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Icon Image
                    </label>
                    <ImageUploadButton
                      imageFile={featuresData[index][imageKeyName]}
                      onImageSelect={(url) =>
                        handleFeatureChange(
                          index,
                          url,
                          inputImageValue,
                          setFeaturesData
                        )
                      }
                    />
                  </div>
                )}
                {featuresData.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSlide(feature.id)}
                    className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                )}
              </div>
            )}
          </div>
        ))}

        <div className="flex justify-start gap-4 p-6 mb-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
          <button
            type="button"
            onClick={handleAddFeatures}
            className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition"
          >
            Add {inputLabel[0]}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RepeatableFieldGroup;
