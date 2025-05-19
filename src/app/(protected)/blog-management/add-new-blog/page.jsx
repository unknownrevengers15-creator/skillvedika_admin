"use client";
import { useEffect, useState } from "react";
import InputComponent from "../../../_components/Input/InputComponent";
import { fetchWithAuth } from "../../../_services/config"; // Import the fetch method
import TextAreaComponent from "../../../_components/Input/TextAreaComponent";
import TextEditorComponent from "../../../_components/Input/TextEditorComponent";
import ImageUploadButton from "../../../_components/ImageUploadButton/ImageUploadButton";
import dynamic from "next/dynamic";
import useFormHandlers from "../../../hooks/useFormHandlers";
const Select = dynamic(
  () => import("react-select").then((mod) => mod.default),
  {
    ssr: false,
  }
);

const NewBlogPage = () => {
  const [formNewData, setFormNewData] = useState({
    title: "",
    image: "",
    short_content: "",
    full_content: "",
    mete_title: "",
    meta_description: "",
    meta_keyword: "",
    category_id: "",
    status: 1,
  });

  // ================= blog category =================

  const [blogCategoryOption, setBlogCategoryOption] = useState([]);

  const { handleFormDataSubmit, handleFormChange } = useFormHandlers();

  const fetchBlogCategory = async () => {
    const res = await fetchWithAuth("/admin/category/listing", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const newData = res?.data?.data?.map((data) => {
      const newObj = {
        id: data?.id,
        value: data?.name,
        label: data?.name,
      };
      return newObj;
    });
    console.log(newData, "newData");
    if (newData.length > 0) {
      setBlogCategoryOption(newData);
    }
  };

  useEffect(() => {
    fetchBlogCategory();
  }, []);

  const [selectedBlog, setSelectedBlog] = useState("");

  const handleSelectGlobal = (setter, selectedBlog, formKey) => {
    setter(selectedBlog);
    setFormNewData({
      ...formNewData,
      [formKey]: selectedBlog.id,
    });
  };

  const handleChange = (e) => {
    handleFormChange(e, setFormNewData, formNewData);
  };

  const handleStatusChange = (e) => {
    const { name, value } = e.target;
    console.log("Input Value:", value);
    setFormNewData({
      ...formNewData,
      [name]: value === "true" ? 1 : value === "false" ? 0 : +value || "",
    });
  };

  const handleEditorChange = (content) => {
    setFormNewData((prev) => ({
      ...prev,
      full_content: content,
    }));
  };

  return (
    <>
      <div className="w-full min-h-screen">
        <h1 className="text-3xl font-semibold mb-6">Add New Blog</h1>
        <form
          action="#"
          onSubmit={(e) =>
            handleFormDataSubmit({
              event: e,
              API_PATH: "/admin/blog/add",
              FORM_OBJECT: formNewData,
              LOADING_MSG: "Adding New Blog...",
              isRouterRequired: true,
              routerPath: "/blog-management/all-blogs",
            })
          }
        >
          {/* ==================== Meta Data Section =================== */}

          <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Blog MetaData</h2>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="mete_title"
                value={formNewData.mete_title}
                onChange={handleChange}
                placeholder="meta title"
                label="Meta Title*"
                className="mb-6"
                required={true}
              />
              <TextAreaComponent
                name={`meta_description`}
                placeholder="Enter description"
                value={formNewData.meta_description}
                onChange={handleChange}
                label="Meta Description*"
                required
                rows={8}
                className="w-full mb-4"
              />

              <InputComponent
                type="text"
                name="meta_keyword"
                value={formNewData.meta_keyword}
                onChange={handleChange}
                placeholder="keyword1 , keyword2 , keyword3"
                label="Meta Keywords*"
                className="mb-6"
                required={true}
              />
            </div>
          </div>

          {/* ====================== Select Course Category =================== */}
          <div className=" mb-6 mt-6  px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
            <div className="mt-2">
              <div className="mb-4">
                <h2 className="block text-sm font-medium text-gray-700 mb-1">
                  Select Blog Category*
                </h2>
                <div className="w-full">
                  <Select
                    options={blogCategoryOption}
                    value={selectedBlog}
                    onChange={(e) =>
                      handleSelectGlobal(setSelectedBlog, e, "category_id")
                    }
                    placeholder="search and select..."
                    isSearchable
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ==================== Blog Details Section =================== */}

          <div className="bg-white mt-6 p-6 rounded-lg shadow-md w-full">
            <h2 className="text-xl font-semibold">Blog Details</h2>
            <div className="w-full mt-4">
              <InputComponent
                type="text"
                name="title"
                value={formNewData.title}
                onChange={handleChange}
                placeholder="blog title"
                label="Blog Title*"
                className="mb-6"
                required={true}
              />
              <TextAreaComponent
                name={`short_content`}
                placeholder="Blog short content"
                value={formNewData.short_content}
                onChange={handleChange}
                label="Blog Short Content*"
                required
                rows={4}
                className="w-full mb-4"
              />

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Full Content*
                </label>
                <TextEditorComponent
                  content={formNewData.full_content}
                  onChange={(value) => {
                    handleEditorChange(value);
                  }}
                />
              </div>

              <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Course Banner Image
                </label>
                <ImageUploadButton
                  onImageSelect={(url) =>
                    setFormNewData((prev) => ({
                      ...prev,
                      image: url,
                    }))
                  }
                />
              </div>
            </div>
          </div>
          {/* ==================== Blog Status Section =================== */}
          <div className="mb-6 mt-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Option
            </label>
            <select
              name="status"
              value={formNewData.status === 1 ? "true" : "false"}
              onChange={handleStatusChange}
              required
              className="w-full px-2 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={"true"}>Active</option>
              <option value={"false"}>InActive</option>
            </select>
          </div>

          {/* ==================== Blog Submit   =================== */}

          <div className="mb-6 bg-white mt-6 p-4 border rounded-lg shadow-md">
            <button
              type="submit"
              className={`bg-blue-500 text-white py-3 px-10 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
            >
              {"Submit"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default NewBlogPage;
