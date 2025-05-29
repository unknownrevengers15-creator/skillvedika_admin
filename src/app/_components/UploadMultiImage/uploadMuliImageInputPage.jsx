import { memo, useCallback, useEffect, useState } from "react";
import ImageUploadButton from "../ImageUploadButton/ImageUploadButton";
import { fetchWithAuthFormdata } from "../../_services/config";

const UploadMuliImageInputPage = ({
  handleCurriculum,
  curriculums,
  setCurriculumAdded,
  isCurriculumAdded,
}) => {
  const [savedCurriculums, setSavedCurriculums] = useState([]);
  const [savedImages, setSavedImages] = useState([]);
  const [fields, setFields] = useState([
    {
      id: Date.now(),
      curriculum: "",
      image: null,
      isSubmitButtonActive: true,
      error: "", // curriculum error
      imageError: "", // image validation error
    },
  ]);

  const updateCurriculum = useCallback((curriculums) => {
    const newCurriculums = [];
    const newImages = [];

    const newFields = curriculums.map((obj, index) => {
      newCurriculums.push(obj.curriculum);
      newImages.push(obj.image);

      return {
        id: Date.now() + index,
        curriculum: obj.curriculum,
        image: obj.image,
        isSubmitButtonActive: false,
        error: "",
        imageError: "",
      };
    });

    setSavedCurriculums(newCurriculums);
    setSavedImages(newImages);
    setFields(newFields);
  }, []);

  useEffect(() => {
    if (curriculums) {
      updateCurriculum(curriculums);
    }
  }, [curriculums, updateCurriculum]);

  useEffect(() => {
    if (fields[0]?.curriculum?.length === 0 && setCurriculumAdded !== undefined)
      setCurriculumAdded(false);
  }, [fields]);

  const addField = () => {
    const hasUnsubmitted = fields.some((f) => f.isSubmitButtonActive);
    if (hasUnsubmitted) {
      const updatedFields = fields.map((f) =>
        f.isSubmitButtonActive
          ? { ...f, error: "Please save this curriculum before adding more." }
          : f
      );
      setFields(updatedFields);
      return;
    }

    setFields([
      ...fields,
      {
        id: Date.now(),
        curriculum: "",
        image: null,
        isSubmitButtonActive: true,
        error: "",
        imageError: "",
      },
    ]);
  };

  const removeField = (index) => {
    const updatedFields = [...fields];
    updatedFields.splice(index, 1);
    setFields(updatedFields);
    setSavedCurriculums((prev) =>
      prev.filter((_, i) => i !== index || fields[index].isSubmitButtonActive)
    );
    setSavedImages((prev) =>
      prev.filter((_, i) => i !== index || fields[index].isSubmitButtonActive)
    );
  };

  const handleNameChange = (index, value) => {
    const newFields = [...fields];
    newFields[index].curriculum = value;
    newFields[index].error = "";
    setFields(newFields);
  };

  const handleImageChange = (index, file) => {
    const newFields = [...fields];
    newFields[index].image = file;
    newFields[index].imageError = "";
    setFields(newFields);
  };

  const handleSaveImage = async (id, index) => {
    const field = fields[index];

    let hasError = false;

    if (!field.curriculum) {
      hasError = true;
      const updatedFields = [...fields];
      updatedFields[index].error = "Curriculum name is required.";
      setFields(updatedFields);
    }

    if (
      !field.image ||
      (typeof field.image !== "string" && !(field.image instanceof File))
    ) {
      hasError = true;
      const updatedFields = [...fields];
      updatedFields[index].imageError = "Image is required.";
      setFields(updatedFields);
    }

    if (hasError) return;

    try {
      let imageResponse = savedImages[index];

      if (field.image instanceof File) {
        const formData = new FormData();
        formData.append("image", field.image);

        const response = await fetchWithAuthFormdata(
          `/admin/course/curriculum/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (response.status === true) {
          if (setCurriculumAdded !== undefined) {
            setCurriculumAdded(true);
          }
          imageResponse = response.data;
        } else {
          console.log(response.message || "Something went wrong.");
          return;
        }
      }

      const updatedFields = [...fields];
      updatedFields[index].isSubmitButtonActive = false;
      updatedFields[index].error = "";
      updatedFields[index].imageError = "";
      setFields(updatedFields);

      setSavedCurriculums((prev) => {
        const updated = [...prev];
        updated[index] = field.curriculum;
        return updated;
      });

      setSavedImages((prev) => {
        const updated = [...prev];
        updated[index] = imageResponse;
        return updated;
      });

      console.log("Curriculum saved!");
    } catch (error) {
      console.log("Failed to upload image.");
      console.log(error);
    }
  };

  useEffect(() => {
    handleCurriculum(savedCurriculums, savedImages);
  }, [savedImages, savedCurriculums, handleCurriculum]);

  return (
    <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
      <h2 className="text-xl font-semibold">Course Curriculum</h2>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="mt-6 bg-white px-6 py-4 rounded-lg shadow-md w-full"
        >
          <div className="w-full mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Curriculum {index + 1}
            </label>
            <input
              type="text"
              value={field.curriculum}
              onChange={(e) => handleNameChange(index, e.target.value)}
              disabled={!field.isSubmitButtonActive}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          {field.error && (
            <p className="text-red-500 text-sm mt-1">{field.error}</p>
          )}

          <div
            className={`mb-2 mt-6 space-y-4 ${
              !field.isSubmitButtonActive
                ? "pointer-events-none opacity-50"
                : ""
            }`}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Icon
            </label>
            <ImageUploadButton
              imageFile={field.image}
              onImageSelect={(file) => handleImageChange(index, file)}
              isRequired={field.isSubmitButtonActive}
              error={field.imageError}
            />
          </div>

          <div className="flex gap-5">
            {field.isSubmitButtonActive ? (
              <button
                className="mt-6 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                type="button"
                onClick={() => handleSaveImage(field.id, index)}
              >
                Save Curriculum
              </button>
            ) : (
              <div className="flex gap-4 mt-6">
                <button
                  className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
                  type="button"
                  onClick={() => {
                    const updatedFields = [...fields];
                    updatedFields[index].isSubmitButtonActive = true;
                    setFields(updatedFields);
                    if (setCurriculumAdded !== undefined) {
                      setCurriculumAdded(false);
                    }
                  }}
                >
                  Edit Curriculum
                </button>
                {
                  <button
                    className={`px-4 py-2 rounded text-white transition  bg-red-500 hover:bg-red-600`}
                    type="button"
                    disabled={fields.length <= 1}
                    onClick={() => removeField(index)}
                  >
                    Remove Curriculum
                  </button>
                }
              </div>
            )}
          </div>
        </div>
      ))}

      <div className="mt-6 bg-white p-6 rounded-lg shadow-md flex flex-col gap-2 w-full">
        {!isCurriculumAdded && isCurriculumAdded !== undefined && (
          <p className="text-red-500 text-sm mt-1">
            {`At least one curriculum is required. If you've entered one, please
            save it before submitting.`}
          </p>
        )}
        <button
          className={`px-5 py-2 rounded w-max text-white transition ${
            fields.some((f) => f.isSubmitButtonActive)
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
          type="button"
          onClick={addField}
        >
          Add More
        </button>
      </div>
    </div>
  );
};

export default memo(UploadMuliImageInputPage);
