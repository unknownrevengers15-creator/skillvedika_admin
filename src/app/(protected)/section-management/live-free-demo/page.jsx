"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import dynamic from "next/dynamic";
import LoadingSvg from "../../../_components/LoadingSvg";
const ImageUploadButton = dynamic(
  () => import("../../../_components/ImageUploadButton/ImageUploadButton"),
  { ssr: false }
);

import useFormHandlers from "@/app/hooks/useFormHandlers";

const LiveFreeDemo = () => {
  const liveFreeDemoArr = [1, 2, 3];
  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();
  const [isLoading, setIsLoading] = useState(false);
  const [liveFreeDemoData, setliveFreeDemoData] = useState({
    title: "",
    image: "",
    point1: "",
    point2: "",
    point3: "",
  });

  const handleChange = (e) => {
    handleFormChange(e, setliveFreeDemoData, liveFreeDemoData);
  };

  const fetchDataFromAPI = async () =>
    fetchFormDataFromAPI(
      setIsLoading,
      "/admin/section/live-free-demo/details",
      setliveFreeDemoData
    );

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <LoadingSvg />;
  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-8">Live Free Demo Section</h1>
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
          {/* ==================== Live Free Demo Section =================== */}
          <form
            action="#"
            onSubmit={(e) =>
              handleFormDataSubmit({
                event: e,
                API_PATH: "/admin/section/live-free-demo/details/update",
                FORM_OBJECT: liveFreeDemoData,
                LOADING_MSG: "Updating Live Free Demo...",
                isRefetchRequired: true,
                fetchUpdatedDataFromAPI: fetchDataFromAPI,
              })
            }
          >
            {/* ===================== Live Free Demo Title Section =================== */}

            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl font-semibold">
                Live Free Demo Hero Section
              </h2>
              <div className="mt-4">
                <InputComponent
                  name={`title`}
                  value={liveFreeDemoData?.title}
                  onChange={handleChange}
                  placeholder="Enter Title Heading..."
                  label="Title Heading*"
                  required
                  className="w-full mb-4"
                />

                <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Banner
                  </label>
                  <ImageUploadButton
                    imageFile={liveFreeDemoData?.image}
                    onImageSelect={(url) =>
                      setliveFreeDemoData((prev) => ({
                        ...prev,
                        image: url,
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* ====================== Points  ========================= */}
            <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
              <h2 className="text-xl mb-6 font-semibold">Points</h2>
              {liveFreeDemoArr?.map((_, index) => {
                const boxLebelTitle = `point${index + 1}`;
                return (
                  <div
                    key={`freedemopoints ${index}`}
                    className="accordion-body mt-4 rounded-lg shadow-sm bg-white"
                  >
                    <InputComponent
                      value={liveFreeDemoData[boxLebelTitle]}
                      onChange={handleChange}
                      name={boxLebelTitle}
                      placeholder="Enter Points..."
                      label={`Point ${index + 1}*`}
                      required
                      className="w-full mb-4"
                    />
                  </div>
                );
              })}
            </div>
            {/* ================= Live Free Demo Submit Button ================ */}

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
      </div>
    </>
  );
};

export default LiveFreeDemo;
