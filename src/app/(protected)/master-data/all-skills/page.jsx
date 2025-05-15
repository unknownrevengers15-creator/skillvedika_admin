"use client";

import { toast } from "react-hot-toast";
import React, { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import GlobalAddFeildModal from "../../../_components/Modal/GlobalAddFeildModal";

const AllSkill = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [skillIdSelected, setSkillIdSelected] = useState(null);
  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth("/admin/skill/listing", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response?.status) {
        setData(response?.data?.data);
      } else {
        toast.error(response?.message);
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

  const handleEdit = (skill) => {
    setEditModalOpen(true);
    setSkillIdSelected(skill.id);
  };

  const handelDelete = (category) => {
    setConfirmModalOpen(true);
    setItemToDelete(category);
  };

  const handelConfirmDelete = async () => {
    if (!itemToDelete) return;
    const deleteLoadingToast = toast.loading("Deleting Skills...");
    try {
      const response = await fetchWithAuth(
        `/admin/skill/delete/${itemToDelete.id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status === true) {
        toast.success(response.message, { id: deleteLoadingToast });
        fetchDataFromAPI();
        setConfirmModalOpen(false);
        fetchDataFromAPI();
      } else {
        toast.error(response.message, { id: deleteLoadingToast });
      }
    } catch (error) {
      toast.error(error, { id: deleteLoadingToast });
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
    <div className="w-full min-h-screen bg-gray-100">
      <Table
        heading="All Skills "
        columns={[
          { key: "id", label: "Skill ID" },
          { key: "name", label: "Skill Name" },
          { key: "created_at", label: "Created Date" },
          { key: "updated_at", label: "Last Updated Date" },
        ]}
        data={data?.map((item) => ({
          id: item?.id,
          name: item?.name || "",
          created_at: formatedDate(item?.created_at) || "N/A",
          updated_at: formatedDate(item?.updated_at) || "",
        }))}
        searchPlaceholder="search skill..."
        onEdit={handleEdit}
        onDelete={handelDelete}
        isButton={true}
        buttonLabel="Add New Skill"
        onButtonClick={() => setAddModalOpen(true)}
      />

      {isConfirmModalOpen && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          message="Are you sure you want to delete this skill?"
          onConfirm={() => handelConfirmDelete()}
          onCancel={() => setConfirmModalOpen(false)}
        />
      )}

      {isEditModalOpen && (
        <GlobalAddFeildModal
          isOpen={isEditModalOpen}
          title={`Edit Skill`}
          label={`Skill Name`}
          apiPath={`/admin/skill/update/${skillIdSelected}`}
          isFetchDataActive={true}
          onCancel={() => setEditModalOpen(false)}
          fieldName={"name"}
          reFetchListingPage={() => fetchDataFromAPI()}
        />
      )}
      {isAddModalOpen && (
        <GlobalAddFeildModal
          isOpen={isAddModalOpen}
          title={`Add New Skill`}
          label={`Skill Name`}
          apiPath={`/admin/skill/add`}
          onCancel={() => setAddModalOpen(false)}
          fieldName={"name"}
          reFetchListingPage={() => fetchDataFromAPI()}
        />
      )}
    </div>
  );
};
export default AllSkill;
