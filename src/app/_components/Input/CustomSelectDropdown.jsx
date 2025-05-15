'use client';
import React, { useState, useRef, useEffect } from 'react';

const CustomSelectDropdown = ({
  name,
  options = [],
  value,
  onChange,
  label,
  multiple = false,
  placeholder = "Select an option",
  required = false,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Handle click outside dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle selection of items
  const handleSelect = (selectedOption) => {
    if (multiple) {
      let updatedSelection = value.includes(selectedOption)
        ? value.filter((item) => item !== selectedOption)
        : [...value, selectedOption];

      onChange(updatedSelection);
    } else {
      onChange(selectedOption);
      setIsOpen(false);
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {label && <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      
      {/* Hidden input for form submission */}
      <input
        type="hidden"
        name={name}
        value={multiple ? value.join(",") : value}
        required={required}
      />

      {/* Dropdown */}
      <div
        className={`w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer ${
          required && !value.length ? 'border-red-500' : ''
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {multiple
          ? value.length > 0
            ? value.join(", ")
            : placeholder
          : value || placeholder}
      </div>

      {/* Dropdown List */}
      {isOpen && (
        <ul className="absolute left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto z-50">
          {options.map((option) => (
            <li
              key={option.value}
              className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${
                (multiple ? value.includes(option.value) : value === option.value)
                  ? "bg-blue-200"
                  : ""
              }`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomSelectDropdown;
