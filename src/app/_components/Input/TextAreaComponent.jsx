'use client';
import React from 'react';

const TextAreaComponent = ({
  name,
  value,
  onChange,
  placeholder,
  label,
  required = false,
  className = "",
  rows = 4,
  maxLength,
  ...props
}) => {

  // Validation for required field
  const handleChange = (e) => {
    const { value } = e.target;

    // If required, ensure the value is not empty
    if (required && !value.trim()) {
      e.target.setCustomValidity("This field is required.");
    } else {
      e.target.setCustomValidity("");
    }

    onChange(e); // Call parent handler
  };

  return (
    <div className={`textarea-container ${className}`}>
      {label && <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        maxLength={maxLength}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        {...props}
      />
    </div>
  );
};

export default TextAreaComponent;
