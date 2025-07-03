"use client";

import { toast } from "react-hot-toast";
import { useState, useEffect, useCallback } from "react";
import Table from "../../../_components/Table";
import { fetchWithAuth } from "../../../_services/config";
import { formatedDate } from "../../../_utils/utils";
import ConfirmationModal from "../../../_components/Modal/ConfirmationModal";
import GlobalAddFieldModal from "../../../_components/Modal/GlobalAddFeildModal";
import Pagination from "../../../_components/Pagination/Pagination";
import LoadingSvg from "../../../_components/LoadingSvg";
import { useRouter, useSearchParams } from "next/navigation";

const PopularTagPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [allTags, setAllTags] = useState([]);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [popularTag, setPopularTag] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPageFromURL = parseInt(searchParams.get("page") || "1");
  const [currentPage, setCurrentPage] = useState(currentPageFromURL);
  const [TOTAL_PAGE, SET_TOTAL_PAGE] = useState(1);

  const fetchPopularTags = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `/admin/popular_tag/listing?page=${currentPage}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.status) {
        setAllTags(response?.data?.data || []);
        SET_TOTAL_PAGE(response?.data?.last_page);
      } else {
        toast.error(response?.message || "Failed to fetch allTags");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchPopularTags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchPopularTags, currentPage]);
  useEffect(() => {
    setCurrentPage(currentPageFromURL);
  }, [currentPageFromURL]);

  const handleEdit = (category) => {
    setPopularTag(category);
    setEditModalOpen(true);
  };

  const handleDelete = (category) => {
    setPopularTag(category);
    setConfirmModalOpen(true);
  };

  const handlePageChange = (page) => {
    router.push(`/master-data/popular-tags?page=${page}`);
  };

  const handlePrevPage = () => {
    const newPage = Math.max(currentPage - 1, 1);
    router.push(`/master-data/popular-tags?page=${newPage}`);
  };

  const handleNextPage = () => {
    const newPage = Math.min(currentPage + 1, TOTAL_PAGE);
    router.push(`/master-data/popular-tags?page=${newPage}`);
  };

  const handleConfirmDelete = async () => {
    if (!popularTag) return;

    const loadingToast = toast.loading("Deleting Popular Tag...");
    try {
      const response = await fetchWithAuth(
        `/admin/popular_tag/delete/${popularTag.id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status) {
        toast.success(response.message, { id: loadingToast });
        fetchPopularTags();
      } else {
        toast.error(response.message || "Failed to delete Popular Tag", {
          id: loadingToast,
        });
      }
    } catch (error) {
      toast.error("Something went wrong", { id: loadingToast });
      console.log(error);
    } finally {
      setConfirmModalOpen(false);
    }
  };

  if (isLoading) return <LoadingSvg />;
  return (
    <div className="w-full min-h-screen bg-gray-100 ">
      <Table
        heading="All Popular Tags"
        columns={[
          { key: "id", label: "Tag ID" },
          { key: "tag", label: "Tag Name" },
          { key: "created_at", label: "Created Date" },
          { key: "updated_at", label: "Last Updated Date" },
        ]}
        data={allTags?.map((cat) => ({
          id: cat?.id,
          tag: cat?.tag || "",
          created_at: formatedDate(cat?.created_at) || "N/A",
          updated_at: formatedDate(cat?.updated_at) || "N/A",
        }))}
        searchPlaceholder="Search Tag..."
        onEdit={handleEdit}
        onDelete={handleDelete}
        isButton
        buttonLabel="Add New Popular Tag"
        onButtonClick={() => setAddModalOpen(true)}
      />

      <Pagination
        totalPages={TOTAL_PAGE}
        currentPage={currentPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onPageChange={handlePageChange}
      />
      {/* Modals */}
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        message="Are you sure you want to delete this Tag?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmModalOpen(false)}
      />

      {(isEditModalOpen || isAddModalOpen) && (
        <GlobalAddFieldModal
          isOpen={isEditModalOpen || isAddModalOpen}
          title={isEditModalOpen ? "Edit Popular Tag" : "Add New Popular Tag"}
          label="Tag Name"
          apiPath={
            isEditModalOpen
              ? `/admin/popular_tag/update/${popularTag?.id}`
              : `/admin/popular_tag/add`
          }
          onCancel={() => {
            setEditModalOpen(false);
            setAddModalOpen(false);
          }}
          fieldName="tag"
          reFetchListingPage={fetchPopularTags}
          isFetchDataActive={isEditModalOpen}
        />
      )}
    </div>
  );
};

export default PopularTagPage;
