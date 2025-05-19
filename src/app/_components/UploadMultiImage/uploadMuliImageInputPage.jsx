import { memo, useCallback, useEffect, useState } from "react";
import ImageUploadButton from "../ImageUploadButton/ImageUploadButton";
import { fetchWithAuthFormdata } from "../../_services/config";

const UploadMuliImageInputPage = ({ handleCurriculum, curriculums }) => {
  const [savedCurriculums, setSavedCurriculums] = useState([]);
  const [savedImages, setSavedImages] = useState([]);
  const [fields, setFields] = useState([
    {
      id: Date.now(),
      curriculum: "",
      image: null,
      isSubmitButtonActive: true,
      error: "", // To show unsaved warning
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curriculums]);

  const addField = () => {
    // Check for unsaved field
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
      },
    ]);
  };

  const removeField = (index) => {
    // const fieldToRemove = fields[index];

    const updatedFields = [...fields];
    updatedFields.splice(index, 1);
    setFields(updatedFields);

    // Remove from savedCurriculums and savedImages if already saved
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
    newFields[index].error = "";
    setFields(newFields);
  };

  const handleSaveImage = async (id, index) => {
    const field = fields[index];

    if (!field.curriculum) {
      const updatedFields = [...fields];
      updatedFields[index].error = "Curriculum name is required.";
      setFields(updatedFields);
      return;
    }

    try {
      let imageResponse = savedImages[index]; // Default to previous image if not uploading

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
          imageResponse = response.data;
        } else {
          console.log(response.message || "Something went wrong.");
          return;
        }
      }

      const updatedFields = [...fields];
      updatedFields[index].isSubmitButtonActive = false;
      updatedFields[index].error = "";
      setFields(updatedFields);

      // Save/update curriculum and image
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

  // useEffect(() => {
  //   console.log(fields, "fields");
  // }, [fields]);
  useEffect(() => {
    handleCurriculum(savedCurriculums, savedImages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedImages, savedCurriculums]);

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

          <div
            className={`mb-6 mt-6 space-y-4 ${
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
            />
          </div>

          {field.error && (
            <p className="text-red-500 text-sm mt-2">{field.error}</p>
          )}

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
                  }}
                >
                  Edit Curriculum
                </button>

                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                  type="button"
                  onClick={() => removeField(index)}
                  disabled={fields.length <= 1}
                >
                  Remove Curriculum
                </button>
              </div>
            )}
          </div>
        </div>
      ))}

      <div className="mt-6 bg-white p-6 rounded-lg shadow-md flex gap-2 w-full">
        <button
          className={`px-5 py-2 rounded text-white transition ${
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
