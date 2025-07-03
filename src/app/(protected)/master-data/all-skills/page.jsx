"use client";

import { toast } from "react-hot-toast";
import { useState, useEffect } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import GlobalAddFeildModal from "../../../_components/Modal/GlobalAddFeildModal";
import LoadingSvg from "../../../_components/LoadingSvg";
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "../../../_components/Pagination/Pagination";

const AllSkill = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [skillIdSelected, setSkillIdSelected] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPageFromURL = parseInt(searchParams.get("page") || "1");
  const [currentPage, setCurrentPage] = useState(currentPageFromURL);
  const [TOTAL_PAGE, SET_TOTAL_PAGE] = useState(1);

  const fetchDataFromAPI = async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/skill/listing?page=${currentPage}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response?.status) {
        setData(response?.data?.data);
        SET_TOTAL_PAGE(response?.data?.last_page);
      } else {
        toast.error(response?.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDataFromAPI();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(currentPageFromURL);
  }, [currentPageFromURL]);

  const handleEdit = (skill) => {
    setEditModalOpen(true);
    setSkillIdSelected(skill.id);
  };

  const handelDelete = (category) => {
    setConfirmModalOpen(true);
    setItemToDelete(category);
  };

  const handlePageChange = (page) => {
    router.push(`/master-data/all-skills?page=${page}`);
  };

  const handlePrevPage = () => {
    const newPage = Math.max(currentPage - 1, 1);
    router.push(`/master-data/all-skills?page=${newPage}`);
  };

  const handleNextPage = () => {
    const newPage = Math.min(currentPage + 1, TOTAL_PAGE);
    router.push(`/master-data/all-skills?page=${newPage}`);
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

  if (isLoading) return <LoadingSvg />;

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

      <Pagination
        totalPages={TOTAL_PAGE}
        currentPage={currentPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onPageChange={handlePageChange}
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
