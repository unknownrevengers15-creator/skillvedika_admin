"use client";

import { useState, useEffect } from "react";
import InputComponent from "../../../../_components/Input/InputComponent";
import { fetchWithAuth } from "../../../../_services/config";
import { useParams } from "next/navigation";
import TextAreaComponent from "../../../../_components/Input/TextAreaComponent";
import dynamic from "next/dynamic";
import LoadingSvg from "../../../../_components/LoadingSvg";
import useFormHandlers from "../../../../hooks/useFormHandlers";
const Select = dynamic(() => import("react-select"), { ssr: false });
const ImageUploadButton = dynamic(
  () => import("../../../../_components/ImageUploadButton/ImageUploadButton"),
  {
    ssr: false,
  }
);
const Tiptap = dynamic(
  () => import("../../../../_components/Input/TextEditorComponent"),
  {
    ssr: false,
  }
);

const EditProduct = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formNewData, setFormNewData] = useState({
    category_id: "",
    title: "",
    image: "",
    short_content: "",
    full_content: "",
    slug: "",
    mete_title: "",
    mete_tag: "",
    meta_description: "",
    meta_keyword: "",
    search_tag: "",
    seo1: "",
    seo2: "",
    seo3: "",
    status: "",
  });

  const params = useParams();
  const blogId = params?.blogID;

  // ================= blog category =================

  const [blogCategoryOption, setBlogCategoryOption] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState("");

  const { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI } =
    useFormHandlers();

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
    if (newData.length > 0) {
      setBlogCategoryOption(newData);
    }
  };

  const handleSelectGlobal = (setter, selectedBlog, formKey) => {
    setter(selectedBlog);
    setFormNewData({
      ...formNewData,
      [formKey]: selectedBlog.id,
    });
  };

  const fetchDataFromAPI = () => {
    fetchFormDataFromAPI(
      setIsLoading,
      `/admin/blog/update/${blogId}`,
      setFormNewData
    );
  };

  useEffect(() => {
    fetchDataFromAPI();
    fetchBlogCategory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const blogSelected = blogCategoryOption.find(
      (blog) => blog.id == formNewData.category_id
    );
    setSelectedBlog(blogSelected);
  }, [formNewData, blogCategoryOption]);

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

  if (isLoading) return <LoadingSvg />;

  return (
    <div className="w-full min-h-screen">
      <h1 className="text-3xl font-semibold mb-8">Edit Blog</h1>

      <form
        onSubmit={(e) =>
          handleFormDataSubmit({
            event: e,
            API_PATH: `/admin/blog/update/${blogId}`,
            FORM_OBJECT: formNewData,
            LOADING_MSG: "Updating Blog...",
            isRouterRequired: true,
            routerPath: "/blog-management/all-blogs",
          })
        }
        // onSubmit={handleSubmit}
        className="space-y-4"
      >
        {/* ==================== Meta Data Section =================== */}

        <div className="mt-6 bg-white p-6 rounded-lg shadow-md w-full">
          <h2 className="text-xl font-semibold">Blog MetaData</h2>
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
              placeholder="Enter description"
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
              value={formNewData?.title}
              onChange={handleChange}
              placeholder="blog title"
              label="Blog Title*"
              className="mb-6"
              required={true}
            />
            <TextAreaComponent
              name={`short_content`}
              placeholder="Blog short content"
              value={formNewData?.short_content}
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
              <Tiptap
                content={formNewData?.full_content}
                onChange={(value) => {
                  handleEditorChange(value);
                }}
              />
            </div>

            <div className="mb-6 px-6 py-5 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Banner Image
              </label>
              <ImageUploadButton
                imageFile={formNewData?.image}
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

        {/* Select Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Option
          </label>
          <select
            name="status"
            value={formNewData?.status === 1 ? "true" : "false"}
            onChange={handleStatusChange}
            required
            className="w-full px-2 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value={"true"}>Active</option>
            <option value={"false"}>InActive</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg"
          disabled={isLoading}
        >
          {isLoading ? "Updating..." : "Update Blog"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
