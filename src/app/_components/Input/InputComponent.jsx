"use client";
import React, { memo } from "react";

const InputComponent = ({
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  label,
  required = false,
  className = "",
  readOnly = false,
  ...props
}) => {
  // Validation for email type
  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  // Validation for number type
  const validateNumber = (number) => {
    return !isNaN(number);
  };

  // Handle input change and validate based on type
  const handleChange = (e) => {
    const { name: _name, value } = e.target;

    // Run validation based on the type
    if (type === "email" && required && value && !validateEmail(value)) {
      e.target.setCustomValidity("Please enter a valid email address.");
    } else if (
      type === "number" &&
      required &&
      value &&
      !validateNumber(value)
    ) {
      e.target.setCustomValidity("Please enter a valid number.");
    } else {
      e.target.setCustomValidity(""); // Clear any custom error message
    }

    onChange(e); // Call parent handler
  };

  return (
    <div className={`input-container ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}
      <input
        readOnly={readOnly}
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={handleChange} // Handle change with validation
        placeholder={placeholder}
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        {...props}
      />
    </div>
  );
};

export default memo(InputComponent);
