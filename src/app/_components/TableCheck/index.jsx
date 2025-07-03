"use client";
import React, { useState } from "react";
import { FaEdit, FaTrash, FaDownload, FaEye } from "react-icons/fa";
import Image from "next/image";

const TableCheck = ({
  heading,
  data,
  columns,
  onEdit,
  onDelete,
  onDownload,
  onView,
  searchPlaceholder = "Search...",
  isButton = false,
  buttonLabel = "",
  onButtonClick,
  isAction = true,
  onSelectionChange,
  handleSelectDelete, // ✅ NEW
}) => {
  const [search, setSearch] = useState("");
  const [sortColumn, setSortColumn] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(columnKey);
      setSortDirection("asc");
    }
  };

  const filteredData = data.filter((row) =>
    columns.some((col) =>
      row[col.key]
        ? row[col.key].toString().toLowerCase().includes(search.toLowerCase())
        : false
    )
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;
    const aValue = a[sortColumn];
    const bValue = b[sortColumn];
    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
      case "Completed":
      case "Success":
      case "Delivered":
        return "bg-green-300 text-black";
      case "Inactive":
      case "Failed":
      case "Cancelled":
        return "bg-red-400 text-gray-800";
      case "Pending":
        return "bg-yellow-200 text-yellow-800";
      case "Processing":
        return "bg-teal-200 text-teal-800";
      case "Ready":
      case "Ready For Pickup":
        return "bg-pink-300 text-black-800";
      default:
        return "bg-transparent text-black";
    }
  };

  const isImage = (url) => {
    return /\.(jpg|jpeg|png|gif|bmp|svg)$/i.test(url);
  };

  const handleSelectAll = () => {
    if (!selectAll) {
      const allSelected = sortedData.map((_, index) => index);
      setSelectedRows(allSelected);
      setSelectAll(true);
      onSelectionChange?.(sortedData);
    } else {
      setSelectedRows([]);
      setSelectAll(false);
      onSelectionChange?.([]);
    }
  };

  const handleRowSelect = (index) => {
    let updatedSelectedRows = [];

    if (selectedRows.includes(index)) {
      updatedSelectedRows = selectedRows.filter((i) => i !== index);
    } else {
      updatedSelectedRows = [...selectedRows, index];
    }

    setSelectedRows(updatedSelectedRows);
    setSelectAll(updatedSelectedRows.length === sortedData.length);

    const selectedData = updatedSelectedRows.map((i) => sortedData[i]);
    onSelectionChange?.(selectedData);
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <h2 className="text-2xl font-semibold">{heading}</h2>
          {isButton && buttonLabel !== "" && onButtonClick && (
            <button
              type="button"
              className="px-4 py-2 bg-blue-500 text-white rounded-md ml-4"
              onClick={onButtonClick}
            >
              {buttonLabel}
            </button>
          )}
        </div>
        <div style={{ width: "100%", maxWidth: 300 }}>
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder={searchPlaceholder}
            className="p-2 border border-gray-300 rounded-md w-full"
          />
        </div>
      </div>

      {/* ✅ Delete Selected Button */}
      {selectedRows.length > 0 && (
        <div className="mb-4 flex justify-end">
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
            onClick={() => {
              const selectedData = selectedRows.map((i) => sortedData[i]);
              handleSelectDelete?.(selectedData);
            }}
          >
            Delete Selected
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto text-center">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-4 border-b text-center">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={handleSelectAll}
                />
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-4 border-b text-center text-sm font-semibold cursor-pointer"
                  onClick={() => handleSort(column.key)}
                >
                  <div className="flex items-center justify-center">
                    {column.label}
                    {sortColumn === column.key && sortDirection === "asc" ? (
                      <span className="ml-2">↑</span>
                    ) : sortColumn === column.key &&
                      sortDirection === "desc" ? (
                      <span className="ml-2">↓</span>
                    ) : null}
                  </div>
                </th>
              ))}
              {isAction && (
                <th className="px-4 py-4 border-b text-center">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {sortedData.length > 0 ? (
              sortedData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b text-center">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(index)}
                      onChange={() => handleRowSelect(index)}
                    />
                  </td>
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-2 border-b text-sm">
                      {column.key === "status" ||
                      column.key === "payment_status" ? (
                        <div
                          className={`inline-block px-3 py-1 rounded-full ${getStatusColor(
                            row[column.key]
                          )}`}
                        >
                          {row[column.key]}
                        </div>
                      ) : isImage(row[column.key]) ? (
                        <Image
                          src={
                            process.env.NEXT_PUBLIC_IMAGE_URL +
                            "/" +
                            row[column.key]
                          }
                          width={100}
                          height={100}
                          alt="image"
                          className="w-25 h-16 object-contain rounded"
                          style={{ margin: "0 auto" }}
                        />
                      ) : typeof row[column.key] === "string" &&
                        row[column.key].length > 100 ? (
                        <span title={row[column.key]}>
                          {row[column.key].substring(0, 100)}...
                        </span>
                      ) : (
                        row[column.key]
                      )}
                    </td>
                  ))}
                  {isAction && (
                    <td className="px-4 py-4 border-b text-center">
                      <div className="flex justify-center space-x-2">
                        {onView && (
                          <button
                            type="button"
                            onClick={() => onView(row)}
                            className="text-blue-500 hover:text-blue-700"
                            title="View Details"
                          >
                            <FaEye size={25} />
                          </button>
                        )}
                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(row)}
                            className="text-yellow-500 hover:text-yellow-700"
                            title="Edit Details"
                          >
                            <FaEdit />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(row)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <FaTrash />
                          </button>
                        )}
                        {onDownload && (
                          <button
                            type="button"
                            onClick={() => onDownload(row)}
                            className="text-green-500 hover:text-green-700"
                            title="Download"
                          >
                            <FaDownload />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (isAction ? 2 : 1)}
                  className="text-center py-4"
                >
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableCheck;
